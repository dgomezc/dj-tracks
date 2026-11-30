import type { ComponentProps } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Button } from './ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'

export function IconButton({ label, icon: Icon, ...props }:
  ComponentProps<typeof Button> & { label: string; icon: LucideIcon }) {
  return <Tooltip><TooltipTrigger asChild>
    <Button type="button" variant="ghost" size="icon" aria-label={label} {...props}>
      <Icon aria-hidden className="size-4" />
    </Button>
  </TooltipTrigger><TooltipContent>{label}</TooltipContent></Tooltip>
}
