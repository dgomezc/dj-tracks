import os
import signal
import subprocess
import sys
import time


def main():
    stopping = False

    def request_stop(signum, frame):
        nonlocal stopping
        stopping = True

    signal.signal(signal.SIGTERM, request_stop)
    signal.signal(signal.SIGINT, request_stop)

    common = os.environ.copy()
    common.pop("ASPNETCORE_HTTP_PORTS", None)
    common.pop("ASPNETCORE_HTTPS_PORTS", None)
    common["ASPNETCORE_ENVIRONMENT"] = "Production"
    common["DOTNET_ENVIRONMENT"] = "Production"
    common["ApiBaseUrl"] = "http://127.0.0.1:8082/"
    ui = {
        "StreamingProxy__Enabled": "true",
        "ReverseProxy__Routes__streaming__ClusterId": "api",
        "ReverseProxy__Routes__streaming__Match__Path": "/api/streaming/{**path}",
        "ReverseProxy__Routes__streaming__Match__Methods__0": "GET",
        "ReverseProxy__Routes__subsonic__ClusterId": "api",
        "ReverseProxy__Routes__subsonic__Match__Path": "/rest/{**path}",
        "ReverseProxy__Routes__subsonic__Match__Methods__0": "GET",
        "ReverseProxy__Clusters__api__Destinations__api__Address": common["ApiBaseUrl"],
    }
    definitions = [
        ("api", "/app/api", "DjTracks.Api.dll", "http://127.0.0.1:8082", {}),
        ("blazor", "/app/ui", "DjTracks.UI.dll", "http://0.0.0.0:8080", ui),
        ("react", "/app/react", "DjTracks.React.dll", "http://0.0.0.0:8081", {}),
    ]
    processes = []
    exit_code = 0
    try:
        for name, directory, assembly, address, extra in definitions:
            if stopping:
                break
            env = common | extra | {"ASPNETCORE_URLS": address}
            process = subprocess.Popen(["dotnet", assembly], cwd=directory, env=env)
            processes.append((name, process))
            print(f"Supervisor: iniciado {name} (PID {process.pid}).", flush=True)

        while not stopping:
            for name, process in processes:
                status = process.poll()
                if status is not None:
                    print(f"Supervisor: {name} terminó inesperadamente ({status}).", file=sys.stderr, flush=True)
                    exit_code = 1
                    stopping = True
                    break
            if not stopping:
                time.sleep(0.2)
    except Exception as error:
        print(f"Supervisor: error al iniciar o supervisar: {error}", file=sys.stderr, flush=True)
        exit_code = 1
    finally:
        for _, process in processes:
            if process.poll() is None:
                try:
                    process.terminate()
                except ProcessLookupError:
                    pass
        deadline = time.monotonic() + 7
        for name, process in processes:
            try:
                process.wait(timeout=max(0, deadline - time.monotonic()))
            except subprocess.TimeoutExpired:
                print(f"Supervisor: forzando parada de {name}.", file=sys.stderr, flush=True)
                try:
                    process.kill()
                except ProcessLookupError:
                    pass
                process.wait()
    return exit_code


if __name__ == "__main__":
    sys.exit(main())
