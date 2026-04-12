require "test_helper"

class ProjectTest < ActiveSupport::TestCase
  # Validations

  test "requires name" do
    project = Project.new(name: "", color: "#000")
    assert_not project.valid?
    assert_includes project.errors[:name], "can't be blank"
  end

  test "requires color" do
    project = Project.new(name: "Test", color: "")
    assert_not project.valid?
    assert_includes project.errors[:color], "can't be blank"
  end

  test "valid with name and color" do
    project = Project.new(name: "Test", color: "#fff")
    assert project.valid?
  end

  # Associations

  test "has many todos" do
    project = projects(:work)
    assert_includes project.todos, todos(:work_todo)
  end

  test "nullifies todos on destroy" do
    project = projects(:work)
    todo = todos(:work_todo)
    project.destroy
    assert_nil todo.reload.project_id
  end

  # Scopes

  test "ordered scope orders by position" do
    positions = Project.ordered.pluck(:position)
    assert_equal positions, positions.sort
  end

  test "with_active_todos_count includes count" do
    project = Project.with_active_todos_count.find(projects(:work).id)
    expected = projects(:work).todos.where(archived: false).count
    assert_equal expected, project.active_todos_count
  end

  # Callback

  test "set_position assigns next position on create" do
    max = Project.maximum(:position) || 0
    project = Project.create!(name: "New", color: "#abc")
    assert_equal max + 1, project.position
  end

  test "set_position does not override non-zero position" do
    project = Project.create!(name: "Pos", color: "#abc", position: 50)
    assert_equal 50, project.position
  end
end
