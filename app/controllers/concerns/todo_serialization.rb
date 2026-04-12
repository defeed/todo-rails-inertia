module TodoSerialization
  extend ActiveSupport::Concern

  private

  def serialize_todos(scope)
    scope.ordered.includes(:tags, :project).map { |t| serialize_todo(t) }
  end

  def serialize_todo(todo)
    {
      id: todo.id,
      title: todo.title,
      description: todo.description,
      completed: todo.completed,
      priority: todo.priority,
      deadline: todo.deadline&.iso8601,
      position: todo.position,
      archived: todo.archived,
      project_id: todo.project_id,
      project: todo.project ? { id: todo.project.id, name: todo.project.name, color: todo.project.color } : nil,
      tags: todo.tags.map { |t| { id: t.id, name: t.name } },
      created_at: todo.created_at.iso8601
    }
  end

  def all_tags_props
    { all_tags: Tag.ordered.pluck(:id, :name).map { |id, name| { id:, name: } } }
  end
end
