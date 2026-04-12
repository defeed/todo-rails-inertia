import "@/test/helpers/inertia"
import "@/test/helpers/dnd-kit"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { mockRouter } from "@/test/helpers/inertia"
import { buildTodo } from "@/test/helpers/factories"
import { TodoItem } from "./TodoItem"

describe("TodoItem", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders the todo title", () => {
    const todo = buildTodo({ title: "Buy groceries" })
    render(<TodoItem todo={todo} onEdit={vi.fn()} />)
    expect(screen.getByText("Buy groceries")).toBeInTheDocument()
  })

  it("shows line-through when completed", () => {
    const todo = buildTodo({ title: "Done task", completed: true })
    render(<TodoItem todo={todo} onEdit={vi.fn()} />)
    const titleButton = screen.getByText("Done task")
    expect(titleButton).toHaveClass("line-through")
  })

  it("does not show line-through when not completed", () => {
    const todo = buildTodo({ title: "Open task", completed: false })
    render(<TodoItem todo={todo} onEdit={vi.fn()} />)
    const titleButton = screen.getByText("Open task")
    expect(titleButton).not.toHaveClass("line-through")
  })

  it("shows tag badges", () => {
    const todo = buildTodo({
      tags: [
        { id: 1, name: "urgent" },
        { id: 2, name: "feature" },
      ],
    })
    render(<TodoItem todo={todo} onEdit={vi.fn()} />)
    expect(screen.getAllByText("urgent").length).toBeGreaterThan(0)
    expect(screen.getAllByText("feature").length).toBeGreaterThan(0)
  })

  it("shows project name when project is set", () => {
    const todo = buildTodo({
      project_id: 1,
      project: { id: 1, name: "Work", color: "#6366f1" },
    })
    render(<TodoItem todo={todo} onEdit={vi.fn()} />)
    expect(screen.getAllByText("Work").length).toBeGreaterThan(0)
  })

  it("calls router.patch for toggle_complete on checkbox click", async () => {
    const user = userEvent.setup()
    const todo = buildTodo({ id: 42, completed: false })
    render(<TodoItem todo={todo} onEdit={vi.fn()} />)

    const checkbox = screen.getByRole("checkbox")
    await user.click(checkbox)
    expect(mockRouter.patch).toHaveBeenCalledWith(
      "/todos/42/toggle_complete",
      {},
      expect.objectContaining({ preserveScroll: true })
    )
  })

  it("calls onEdit when title is clicked", async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const todo = buildTodo({ title: "Click me" })
    render(<TodoItem todo={todo} onEdit={onEdit} />)

    await user.click(screen.getByText("Click me"))
    expect(onEdit).toHaveBeenCalledWith(todo)
  })
})
