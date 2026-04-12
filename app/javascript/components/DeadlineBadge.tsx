import { isToday, isPast, isWithinInterval, addDays, format, parseISO } from "date-fns"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { CalendarDays } from "lucide-react"

interface DeadlineBadgeProps {
  deadline: string
}

export function DeadlineBadge({ deadline }: DeadlineBadgeProps) {
  const date = parseISO(deadline)
  const today = isToday(date)
  const overdue = isPast(date) && !today
  const upcoming = !overdue && !today && isWithinInterval(date, {
    start: new Date(),
    end: addDays(new Date(), 7),
  })

  const colorClass = overdue
    ? "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400"
    : today
      ? "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-800 dark:bg-orange-950 dark:text-orange-400"
      : upcoming
        ? "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-400"
        : "border-border bg-muted text-muted-foreground"

  const label = overdue
    ? "Overdue"
    : today
      ? "Today"
      : format(date, "MMM d")

  return (
    <Badge variant="outline" className={cn("gap-1 text-xs font-normal", colorClass)}>
      <CalendarDays className="h-3 w-3" />
      {label}
    </Badge>
  )
}
