require "test_helper"

class TagTest < ActiveSupport::TestCase
  # Validations

  test "requires name" do
    tag = Tag.new(name: "")
    assert_not tag.valid?
    assert_includes tag.errors[:name], "can't be blank"
  end

  test "enforces case-insensitive uniqueness" do
    Tag.create!(name: "duplicate")
    tag = Tag.new(name: "Duplicate")
    assert_not tag.valid?
    assert_includes tag.errors[:name], "has already been taken"
  end

  test "valid with unique name" do
    tag = Tag.new(name: "newtag")
    assert tag.valid?
  end

  # Associations

  test "has and belongs to many todos" do
    tag = tags(:urgent)
    assert_includes tag.todos, todos(:inbox_todo)
    assert_includes tag.todos, todos(:work_todo)
  end

  # Scopes

  test "ordered scope orders by name" do
    names = Tag.ordered.pluck(:name)
    assert_equal names, names.sort
  end

  test "with_active_todos_count includes count" do
    tag = Tag.with_active_todos_count.find(tags(:urgent).id)
    expected = tags(:urgent).todos.where(archived: false).count
    assert_equal expected, tag.active_todos_count
  end
end
