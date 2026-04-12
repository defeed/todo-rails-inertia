require "test_helper"

class TodoTest < ActiveSupport::TestCase
  # Validations

  test "requires title" do
    todo = Todo.new(title: "")
    assert_not todo.valid?
    assert_includes todo.errors[:title], "can't be blank"
  end

  test "valid with just a title" do
    todo = Todo.new(title: "Test")
    assert todo.valid?
  end

  # Enum

  test "priority enum values" do
    assert_equal({ "none" => 0, "low" => 1, "medium" => 2, "high" => 3 }, Todo.priorities)
  end

  test "priority prefix methods" do
    todo = Todo.new(title: "Test", priority: :high)
    assert todo.priority_high?
    assert_not todo.priority_low?
  end

  # Associations

  test "belongs to project optionally" do
    todo = todos(:inbox_todo)
    assert_nil todo.project

    todo = todos(:work_todo)
    assert_equal projects(:work), todo.project
  end

  test "has and belongs to many tags" do
    todo = todos(:work_todo)
    assert_includes todo.tags, tags(:feature)
    assert_includes todo.tags, tags(:urgent)
  end

  # Scopes

  test "active scope excludes archived" do
    active = Todo.active
    assert_includes active, todos(:inbox_todo)
    assert_not_includes active, todos(:archived_todo)
  end

  test "archived_todos scope returns only archived" do
    archived = Todo.archived_todos
    assert_includes archived, todos(:archived_todo)
    assert_not_includes archived, todos(:inbox_todo)
  end

  test "ordered scope orders by position" do
    positions = Todo.ordered.pluck(:position)
    assert_equal positions, positions.sort
  end

  test "inbox scope returns active todos without project" do
    inbox = Todo.inbox
    inbox.each do |todo|
      assert_nil todo.project_id
      assert_not todo.archived
    end
  end

  test "due_today scope returns active todos due today" do
    today_todos = Todo.due_today
    assert_includes today_todos, todos(:today_todo)
    assert_not_includes today_todos, todos(:upcoming_todo)
  end

  test "upcoming scope returns active todos due within next 7 days" do
    upcoming = Todo.upcoming
    assert_includes upcoming, todos(:upcoming_todo)
    assert_not_includes upcoming, todos(:today_todo)
  end

  test "overdue scope returns incomplete active todos past deadline" do
    overdue = Todo.overdue
    assert_includes overdue, todos(:overdue_todo)
    assert_not_includes overdue, todos(:completed_todo)
  end

  # Callback

  test "set_position assigns next position on create" do
    max = Todo.maximum(:position) || 0
    todo = Todo.create!(title: "New todo")
    assert_equal max + 1, todo.position
  end

  test "set_position does not override non-zero position" do
    todo = Todo.create!(title: "Positioned", position: 99)
    assert_equal 99, todo.position
  end
end
