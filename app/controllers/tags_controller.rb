class TagsController < ApplicationController
  include TodoSerialization

  def show
    tag = Tag.find(params[:id])

    render inertia: "Todos/Index", props: {
      todos: serialize_todos(tag.todos.active),
      filter: "tag",
      tag_id: tag.id,
      **all_tags_props
    }
  end

  def destroy
    Tag.find(params[:id]).destroy
    redirect_back_or_to root_path
  end
end
