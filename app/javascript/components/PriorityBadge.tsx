import { cn } from "@/lib/utils"

const PRIORITY_CONFIG = {
  none: null,
  low: "bg-blue-500",
  medium: "bg-orange-500",
  high: "bg-red-500",
} as const

interface PriorityBadgeProps {
  priority: string
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const color = PRIORITY_CONFIG[priority as keyof typeof PRIORITY_CONFIG]
  if (!color) return null
  return <span className={cn("h-2 w-2 shrink-0 rounded-full", color)} />
}
