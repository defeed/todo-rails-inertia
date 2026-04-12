import { useState } from "react"
import { Head, usePage } from "@inertiajs/react"
import { QuickAdd } from "@/components/QuickAdd"
import { TodoList } from "@/components/TodoList"
import { TodoDialog } from "@/components/TodoDialog"
import type { TodosIndexProps, Todo, SidebarData } from "@/types"

function getTitle(
  filter: string,
  sidebar: SidebarData,
  projectId: number | null,
  tagId: number | null
): string {
  switch (filter) {
    case "today":
      return "Today"
    case "upcoming":
      return "Upcoming"
    case "overdue":
      return "Overdue"
    case "archive":
      return "Archive"
    case "project": {
      const project = sidebar.projects.find((p) => p.id === projectId)
      return project?.name || "Project"
    }
    case "tag": {
      const tag = sidebar.tags.find((t) => t.id === tagId)
      return tag ? `#${tag.name}` : "Tag"
    }
    default:
      return "Inbox"
  }
}

export default function Index({ todos, filter, project_id, tag_id, all_tags }: TodosIndexProps) {
  const { sidebar } = usePage().props

  const projectId = project_id ?? null
  const tagId = tag_id ?? null

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  const title = getTitle(filter, sidebar, projectId, tagId)

  function handleEdit(todo: Todo) {
    setEditingTodo(todo)
    setDialogOpen(true)
  }

  function handleOpenChange(open: boolean) {
    setDialogOpen(open)
    if (!open) setEditingTodo(null)
  }

  return (
    <>
      <Head title={title} />
      <h1 className="mb-6 text-2xl font-bold">{title}</h1>

      {filter !== "archive" && (
        <QuickAdd
          filter={filter}
          projectId={projectId}
          onOpenFull={() => {
            setEditingTodo(null)
            setDialogOpen(true)
          }}
        />
      )}

      <TodoList todos={todos} onEdit={handleEdit} />

      <TodoDialog
        open={dialogOpen}
        onOpenChange={handleOpenChange}
        todo={editingTodo}
        allTags={all_tags}
        projects={sidebar.projects}
        defaultProjectId={filter === "project" ? projectId : null}
      />
    </>
  )
}
