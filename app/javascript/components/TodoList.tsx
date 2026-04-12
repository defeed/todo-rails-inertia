import { useState } from "react"
import { router } from "@inertiajs/react"
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable"
import { TodoItem } from "./TodoItem"
import type { Todo } from "@/types"

type TodoListProps = {
  todos: Todo[]
  onEdit: (todo: Todo) => void
}

export function TodoList({ todos, onEdit }: TodoListProps) {
  const [optimisticOrder, setOptimisticOrder] = useState<number[] | null>(null)

  const items = optimisticOrder
    ? optimisticOrder.map((id) => todos.find((t) => t.id === id)).filter(Boolean) as Todo[]
    : todos

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const currentItems = optimisticOrder ?? todos.map((t) => t.id)
    const oldIndex = currentItems.indexOf(active.id as number)
    const newIndex = currentItems.indexOf(over.id as number)
    const newOrder = arrayMove(currentItems, oldIndex, newIndex)
    setOptimisticOrder(newOrder)

    router.patch("/todos/reorder", { ids: newOrder }, {
      preserveState: true,
      preserveScroll: true,
      onFinish: () => setOptimisticOrder(null),
    })
  }

  if (items.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        <p className="text-sm">No todos here yet.</p>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-1">
          {items.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
