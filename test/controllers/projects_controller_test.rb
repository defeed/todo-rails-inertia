require "test_helper"

class ProjectsControllerTest < ActionDispatch::IntegrationTest
  # Show

  test "show renders Todos/Index with project filter" do
    project = projects(:work)
    get project_path(project)

    assert_inertia_response
    assert_inertia_component "Todos/Index"
    assert_inertia_props filter: "project", project_id: project.id
  end

  test "show only includes active todos for the project" do
    project = projects(:work)
    get project_path(project)

    assert_inertia_props do |props|
      props[:todos].all? { |t| !t[:archived] }
    end
  end

  # Create

  test "create with valid params redirects with notice" do
    assert_difference "Project.count", 1 do
      post projects_path, params: { project: { name: "New project", color: "#ff0000" } }
    end

    follow_redirect!
    assert_inertia_flash notice: "Project created"
  end

  test "create with blank name redirects with errors" do
    assert_no_difference "Project.count" do
      post projects_path, params: { project: { name: "", color: "#ff0000" } }
    end

    follow_redirect!
    assert_inertia_props do |props|
      props[:errors].key?(:name)
    end
  end

  # Update

  test "update with valid params redirects with notice" do
    project = projects(:work)
    patch project_path(project), params: { project: { name: "Renamed" } }

    follow_redirect!
    assert_inertia_flash notice: "Project updated"
    assert_equal "Renamed", project.reload.name
  end

  test "update with blank name redirects with errors" do
    project = projects(:work)
    patch project_path(project), params: { project: { name: "" } }

    follow_redirect!
    assert_inertia_props do |props|
      props[:errors].key?(:name)
    end
  end

  # Destroy

  test "destroy removes project and redirects with notice" do
    project = projects(:work)
    todo = todos(:work_todo)

    assert_difference "Project.count", -1 do
      delete project_path(project)
    end

    follow_redirect!
    assert_inertia_flash notice: "Project deleted"
    assert_nil todo.reload.project_id
  end

  # Reorder

  test "reorder updates positions" do
    p1 = projects(:work)
    p2 = projects(:personal)

    patch reorder_projects_path, params: { ids: [ p2.id, p1.id ] }

    assert_response :ok
    assert_equal 1, p2.reload.position
    assert_equal 2, p1.reload.position
  end

  test "reorder with no ids returns bad request" do
    patch reorder_projects_path
    assert_response :bad_request
  end
end
