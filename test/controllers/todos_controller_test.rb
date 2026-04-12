require "test_helper"

class TodosControllerTest < ActionDispatch::IntegrationTest
  # View actions

  test "inbox renders Todos/Index with inbox filter" do
    get inbox_path

    assert_inertia_response
    assert_inertia_component "Todos/Index"
    assert_inertia_props filter: "inbox"
    assert_inertia_props do |props|
      props[:todos].all? { |t| t[:project_id].nil? && !t[:archived] }
    end
  end

  test "today renders Todos/Index with today filter" do
    get today_path

    assert_inertia_response
    assert_inertia_component "Todos/Index"
    assert_inertia_props filter: "today"
    assert_inertia_props do |props|
      props[:todos].all? { |t| t[:deadline] == Date.current.iso8601 }
    end
  end

  test "upcoming renders Todos/Index with upcoming filter" do
    get upcoming_path

    assert_inertia_response
    assert_inertia_component "Todos/Index"
    assert_inertia_props filter: "upcoming"
  end

  test "overdue renders Todos/Index with overdue filter" do
    get overdue_path

    assert_inertia_response
    assert_inertia_component "Todos/Index"
    assert_inertia_props filter: "overdue"
  end

  test "archive renders Todos/Index with archive filter" do
    get archive_path

    assert_inertia_response
    assert_inertia_component "Todos/Index"
    assert_inertia_props filter: "archive"
    assert_inertia_props do |props|
      props[:todos].all? { |t| t[:archived] }
    end
  end

  test "view actions include all_tags prop" do
    get inbox_path

    assert_inertia_props do |props|
      props[:all_tags].is_a?(Array) &&
        props[:all_tags].all? { |t| t.key?(:id) && t.key?(:name) }
    end
  end

  test "view actions include shared sidebar data" do
    get inbox_path

    assert_inertia_props do |props|
      sidebar = props[:sidebar]
      sidebar.is_a?(Hash) &&
        sidebar[:counts].is_a?(Hash) &&
        sidebar[:counts].key?(:inbox) &&
        sidebar[:counts].key?(:today) &&
        sidebar[:counts].key?(:upcoming) &&
        sidebar[:counts].key?(:overdue) &&
        sidebar[:counts].key?(:archive) &&
        sidebar[:projects].is_a?(Array) &&
        sidebar[:tags].is_a?(Array)
    end
  end

  # Create

  test "create with valid params redirects with notice" do
    assert_difference "Todo.count", 1 do
      post todos_path, params: { todo: { title: "New todo" } }
    end

    follow_redirect!
    assert_inertia_flash notice: "Todo created"
  end

  test "create with tags finds or creates tags" do
    post todos_path, params: { todo: { title: "Tagged", tag_names: %w[urgent newtag] } }

    todo = Todo.find_by(title: "Tagged")
    assert_equal 2, todo.tags.count
    assert Tag.exists?(name: "newtag")
  end

  test "create with blank title redirects with errors" do
    assert_no_difference "Todo.count" do
      post todos_path, params: { todo: { title: "" } }
    end

    follow_redirect!
    assert_inertia_props do |props|
      props[:errors].key?(:title)
    end
  end

  # Update

  test "update with valid params redirects with notice" do
    todo = todos(:inbox_todo)
    patch todo_path(todo), params: { todo: { title: "Updated title" } }

    follow_redirect!
    assert_inertia_flash notice: "Todo updated"
    assert_equal "Updated title", todo.reload.title
  end

  test "update with blank title redirects with errors" do
    todo = todos(:inbox_todo)
    patch todo_path(todo), params: { todo: { title: "" } }

    follow_redirect!
    assert_inertia_props do |props|
      props[:errors].key?(:title)
    end
  end

  test "update replaces tags" do
    todo = todos(:work_todo)
    patch todo_path(todo), params: { todo: { title: todo.title, tag_names: %w[feature] } }

    assert_equal 1, todo.reload.tags.count
    assert_equal "feature", todo.tags.first.name
  end

  # Destroy

  test "destroy removes todo and redirects with notice" do
    todo = todos(:inbox_todo)

    assert_difference "Todo.count", -1 do
      delete todo_path(todo)
    end

    follow_redirect!
    assert_inertia_flash notice: "Todo deleted"
  end

  # Toggle complete

  test "toggle_complete flips completed flag" do
    todo = todos(:inbox_todo)
    assert_not todo.completed

    patch toggle_complete_todo_path(todo)
    assert todo.reload.completed

    patch toggle_complete_todo_path(todo)
    assert_not todo.reload.completed
  end

  # Toggle archive

  test "toggle_archive flips archived flag" do
    todo = todos(:inbox_todo)
    assert_not todo.archived

    patch toggle_archive_todo_path(todo)
    assert todo.reload.archived

    patch toggle_archive_todo_path(todo)
    assert_not todo.reload.archived
  end

  # Reorder

  test "reorder updates positions" do
    t1 = todos(:inbox_todo)
    t2 = todos(:work_todo)

    patch reorder_todos_path, params: { ids: [ t2.id, t1.id ] }

    assert_response :ok
    assert_equal 1, t2.reload.position
    assert_equal 2, t1.reload.position
  end

  test "reorder with no ids returns bad request" do
    patch reorder_todos_path
    assert_response :bad_request
  end
end
