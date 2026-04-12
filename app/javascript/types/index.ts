export type Tag = {
  id: number
  name: string
}

export type TagWithCount = Tag & {
  todos_count: number
}

export type Project = {
  id: number
  name: string
  color: string
  position: number
  todos_count: number
}

export type Todo = {
  id: number
  title: string
  description: string | null
  completed: boolean
  priority: "none" | "low" | "medium" | "high"
  deadline: string | null
  position: number
  archived: boolean
  project_id: number | null
  project: { id: number; name: string; color: string } | null
  tags: Tag[]
  created_at: string
}

export type SidebarData = {
  counts: {
    inbox: number
    today: number
    upcoming: number
    overdue: number
    archive: number
  }
  projects: Project[]
  tags: TagWithCount[]
}

export type SharedProps = {
  sidebar: SidebarData
}

export type FlashData = {
  notice?: string
  alert?: string
}

export type TodosIndexProps = {
  todos: Todo[]
  filter: string
  project_id?: number | null
  tag_id?: number | null
  all_tags: Tag[]
}
