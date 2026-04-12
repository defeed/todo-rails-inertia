class ProjectsController < ApplicationController
  include TodoSerialization

  def show
    project = Project.find(params[:id])

    render inertia: "Todos/Index", props: {
      todos: serialize_todos(project.todos.active),
      filter: "project",
      project_id: project.id,
      **all_tags_props
    }
  end

  def create
    project = Project.new(project_params)

    if project.save
      redirect_back_or_to root_path, notice: "Project created"
    else
      redirect_back_or_to root_path, inertia: { errors: project.errors.to_hash(true) }
    end
  end

  def update
    project = Project.find(params[:id])
    if project.update(project_params)
      redirect_back_or_to root_path, notice: "Project updated"
    else
      redirect_back_or_to root_path, inertia: { errors: project.errors.to_hash(true) }
    end
  end

  def destroy
    Project.find(params[:id]).destroy
    redirect_back_or_to root_path, notice: "Project deleted"
  end

  def reorder
    ids = Array(params[:ids]).map(&:to_i)
    return head :bad_request if ids.empty?

    ids.each_with_index do |id, index|
      Project.where(id: id).update_all(position: index + 1)
    end
    head :ok
  end

  private

  def project_params
    params.require(:project).permit(:name, :color)
  end
end
