require "test_helper"

class TagsControllerTest < ActionDispatch::IntegrationTest
  # Show

  test "show renders Todos/Index with tag filter" do
    tag = tags(:urgent)
    get tag_path(tag)

    assert_inertia_response
    assert_inertia_component "Todos/Index"
    assert_inertia_props filter: "tag", tag_id: tag.id
  end

  test "show only includes active todos for the tag" do
    tag = tags(:urgent)
    get tag_path(tag)

    assert_inertia_props do |props|
      props[:todos].all? { |t| !t[:archived] }
    end
  end

  test "show includes all_tags prop" do
    tag = tags(:urgent)
    get tag_path(tag)

    assert_inertia_props do |props|
      props[:all_tags].is_a?(Array)
    end
  end

  # Destroy

  test "destroy removes tag and redirects" do
    tag = tags(:feature)

    assert_difference "Tag.count", -1 do
      delete tag_path(tag)
    end

    assert_redirected_to root_path
  end

  test "destroy does not delete associated todos" do
    tag = tags(:urgent)
    todo_ids = tag.todo_ids

    assert_no_difference "Todo.count" do
      delete tag_path(tag)
    end

    todo_ids.each { |id| assert Todo.exists?(id) }
  end
end
