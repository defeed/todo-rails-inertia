class TodosController < ApplicationController
  include TodoSerialization

  def inbox
    render inertia: "Todos/Index", props: {
      todos: serialize_todos(Todo.inbox),
      filter: "inbox",
      **all_tags_props
    }
  end

  def today
    render inertia: "Todos/Index", props: {
      todos: serialize_todos(Todo.due_today),
      filter: "today",
      **all_tags_props
    }
  end

  def upcoming
    render inertia: "Todos/Index", props: {
      todos: serialize_todos(Todo.upcoming),
      filter: "upcoming",
      **all_tags_props
    }
  end

  def overdue
    render inertia: "Todos/Index", props: {
      todos: serialize_todos(Todo.overdue),
      filter: "overdue",
      **all_tags_props
    }
  end

  def archive
    render inertia: "Todos/Index", props: {
      todos: serialize_todos(Todo.archived_todos),
      filter: "archive",
      **all_tags_props
    }
  end

  def create
    todo = Todo.new(todo_params)
    handle_tags(todo)

    if todo.save
      redirect_back_or_to root_path, notice: "Todo created"
    else
      redirect_back_or_to root_path, inertia: { errors: todo.errors.to_hash(true) }
    end
  end

  def update
    todo = Todo.find(params[:id])
    handle_tags(todo)

    if todo.update(todo_params)
      redirect_back_or_to root_path, notice: "Todo updated"
    else
      redirect_back_or_to root_path, inertia: { errors: todo.errors.to_hash(true) }
    end
  end

  def destroy
    Todo.find(params[:id]).destroy
    redirect_back_or_to root_path, notice: "Todo deleted"
  end

  def toggle_complete
    todo = Todo.find(params[:id])
    todo.update!(completed: !todo.completed)
    redirect_back_or_to root_path
  end

  def toggle_archive
    todo = Todo.find(params[:id])
    todo.update!(archived: !todo.archived)
    redirect_back_or_to root_path
  end

  def reorder
    ids = Array(params[:ids]).map(&:to_i)
    return head :bad_request if ids.empty?

    ids.each_with_index do |id, index|
      Todo.where(id: id).update_all(position: index + 1)
    end
    head :ok
  end

  private

  def todo_params
    params.require(:todo).permit(:title, :description, :priority, :deadline, :project_id)
  end

  def handle_tags(todo)
    return unless params[:todo].key?(:tag_names)

    tag_names = Array(params[:todo][:tag_names]).reject(&:blank?)
    tags = tag_names.map { |name| Tag.find_or_create_by!(name: name.strip.downcase) }
    todo.tags = tags
  end
end
