class ApplicationController < ActionController::Base
  allow_browser versions: :modern

  inertia_share do
    {
      sidebar: {
        counts: {
          inbox: Todo.inbox.count,
          today: Todo.due_today.count,
          upcoming: Todo.upcoming.count,
          overdue: Todo.overdue.count,
          archive: Todo.archived_todos.count
        },
        projects: Project.ordered.with_active_todos_count.map { |p|
          { id: p.id, name: p.name, color: p.color, position: p.position, todos_count: p.active_todos_count }
        },
        tags: Tag.ordered.with_active_todos_count.map { |t|
          { id: t.id, name: t.name, todos_count: t.active_todos_count }
        }
      }
    }
  end
end
