import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { router } from "@inertiajs/react"
import { GripVertical, Archive, ArchiveRestore } from "lucide-react"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PriorityBadge } from "./PriorityBadge"
import { DeadlineBadge } from "./DeadlineBadge"
import type { Todo } from "@/types"

type TodoItemProps = {
  todo: Todo
  onEdit: (todo: Todo) => void
}

export function TodoItem({ todo, onEdit }: TodoItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  function toggleComplete() {
    router.patch(`/todos/${todo.id}/toggle_complete`, {}, { preserveScroll: true })
  }

  function toggleArchive(e: React.MouseEvent) {
    e.stopPropagation()
    router.patch(`/todos/${todo.id}/toggle_archive`, {}, { preserveScroll: true })
  }

  const hasMeta = todo.tags.length > 0 || todo.deadline || todo.project

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group rounded-lg border bg-card px-3 py-2.5 transition-colors hover:bg-accent/50",
        isDragging && "z-50 opacity-50 shadow-lg"
      )}
    >
      <div className="flex items-center gap-2.5">
        <button
          {...attributes}
          {...listeners}
          className="hidden cursor-grab touch-none text-muted-foreground sm:block sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <Checkbox
          checked={todo.completed}
          onCheckedChange={toggleComplete}
          className="h-5 w-5 shrink-0 sm:h-4 sm:w-4"
        />

        <PriorityBadge priority={todo.priority} />

        <button
          onClick={() => onEdit(todo)}
          className={cn(
            "min-w-0 flex-1 text-left text-sm",
            todo.completed && "text-muted-foreground line-through"
          )}
        >
          {todo.title}
        </button>

        {/* Desktop-only inline meta */}
        <div className="hidden items-center gap-1.5 sm:flex">
          {todo.tags.map((tag) => (
            <Badge key={tag.id} variant="outline" className="text-xs font-normal">
              {tag.name}
            </Badge>
          ))}
          {todo.deadline && <DeadlineBadge deadline={todo.deadline} />}
          {todo.project && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: todo.project.color }}
              />
              <span>{todo.project.name}</span>
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 sm:h-7 sm:w-7 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100"
          onClick={toggleArchive}
        >
          {todo.archived ? (
            <ArchiveRestore className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          ) : (
            <Archive className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          )}
        </Button>
      </div>

      {/* Mobile-only meta row */}
      {hasMeta && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 pl-8 sm:hidden">
          {todo.deadline && <DeadlineBadge deadline={todo.deadline} />}
          {todo.project && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: todo.project.color }}
              />
              <span>{todo.project.name}</span>
            </div>
          )}
          {todo.tags.map((tag) => (
            <Badge key={tag.id} variant="outline" className="text-xs font-normal">
              {tag.name}
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
