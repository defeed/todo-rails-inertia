import type { Todo, Tag, TagWithCount, Project, SidebarData } from "@/types"

let nextId = 1

export function buildTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: nextId++,
    title: "Test todo",
    description: null,
    completed: false,
    priority: "none",
    deadline: null,
    position: 1,
    archived: false,
    project_id: null,
    project: null,
    tags: [],
    created_at: "2026-01-01T00:00:00Z",
    ...overrides,
  }
}

export function buildTag(overrides: Partial<Tag> = {}): Tag {
  return { id: nextId++, name: "test-tag", ...overrides }
}

export function buildTagWithCount(overrides: Partial<TagWithCount> = {}): TagWithCount {
  return { id: nextId++, name: "test-tag", todos_count: 0, ...overrides }
}

export function buildProject(overrides: Partial<Project> = {}): Project {
  return {
    id: nextId++,
    name: "Test Project",
    color: "#3b82f6",
    position: 1,
    todos_count: 0,
    ...overrides,
  }
}

export function buildSidebarData(overrides: Partial<SidebarData> = {}): SidebarData {
  return {
    counts: { inbox: 0, today: 0, upcoming: 0, overdue: 0, archive: 0 },
    projects: [],
    tags: [],
    ...overrides,
  }
}
