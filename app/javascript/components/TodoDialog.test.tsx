import "@/test/helpers/inertia"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { mockUseFormReturn } from "@/test/helpers/inertia"
import { buildTodo, buildProject, buildTag } from "@/test/helpers/factories"
import { TodoDialog } from "./TodoDialog"

describe("TodoDialog", () => {
  const defaultProps = {
    open: true,
    onOpenChange: vi.fn(),
    todo: null,
    allTags: [buildTag({ name: "urgent" }), buildTag({ name: "feature" })],
    projects: [buildProject({ name: "Work" }), buildProject({ name: "Personal" })],
    defaultProjectId: null as number | null,
  }

  beforeEach(() => {
    vi.clearAllMocks()
    mockUseFormReturn.data = {
      title: "",
      description: "",
      priority: "none",
      deadline: "",
      project_id: "",
      tag_names: [],
    }
    mockUseFormReturn.errors = {}
    mockUseFormReturn.processing = false
  })

  it("shows 'New Todo' title when creating", () => {
    render(<TodoDialog {...defaultProps} />)
    expect(screen.getByText("New Todo")).toBeInTheDocument()
  })

  it("shows 'Edit Todo' title when editing", () => {
    const todo = buildTodo({ title: "Existing" })
    render(<TodoDialog {...defaultProps} todo={todo} />)
    expect(screen.getByText("Edit Todo")).toBeInTheDocument()
  })

  it("shows 'Create' button for new todo", () => {
    render(<TodoDialog {...defaultProps} />)
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument()
  })

  it("shows 'Save' button for editing todo", () => {
    const todo = buildTodo()
    render(<TodoDialog {...defaultProps} todo={todo} />)
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument()
  })

  it("shows Delete button only in edit mode", () => {
    const { rerender } = render(<TodoDialog {...defaultProps} />)
    expect(screen.queryByRole("button", { name: "Delete" })).not.toBeInTheDocument()

    rerender(<TodoDialog {...defaultProps} todo={buildTodo()} />)
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument()
  })

  it("shows Cancel button", () => {
    render(<TodoDialog {...defaultProps} />)
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument()
  })

  it("calls onOpenChange(false) when Cancel is clicked", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<TodoDialog {...defaultProps} onOpenChange={onOpenChange} />)

    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("renders form fields", () => {
    render(<TodoDialog {...defaultProps} />)
    expect(screen.getByLabelText("Title")).toBeInTheDocument()
    expect(screen.getByLabelText("Description")).toBeInTheDocument()
    expect(screen.getByText("Priority")).toBeInTheDocument()
    expect(screen.getByText("Deadline")).toBeInTheDocument()
    expect(screen.getByText("Project")).toBeInTheDocument()
    expect(screen.getByText("Tags")).toBeInTheDocument()
  })

  it("calls post on submit when creating", async () => {
    render(<TodoDialog {...defaultProps} />)

    const form = screen.getByRole("button", { name: "Create" }).closest("form")!
    form.dispatchEvent(new Event("submit", { bubbles: true }))

    expect(mockUseFormReturn.post).toHaveBeenCalledWith(
      "/todos",
      expect.objectContaining({ preserveScroll: true })
    )
  })

  it("calls put on submit when editing", async () => {
    const todo = buildTodo({ id: 42 })
    render(<TodoDialog {...defaultProps} todo={todo} />)

    const form = screen.getByRole("button", { name: "Save" }).closest("form")!
    form.dispatchEvent(new Event("submit", { bubbles: true }))

    expect(mockUseFormReturn.put).toHaveBeenCalledWith(
      "/todos/42",
      expect.objectContaining({ preserveScroll: true })
    )
  })

  it("does not render when closed", () => {
    render(<TodoDialog {...defaultProps} open={false} />)
    expect(screen.queryByText("New Todo")).not.toBeInTheDocument()
  })
})
