import "@/test/helpers/inertia"
import "@/test/helpers/dnd-kit"
import { render, screen } from "@testing-library/react"
import { buildTodo } from "@/test/helpers/factories"
import { TodoList } from "./TodoList"

describe("TodoList", () => {
  it("shows empty message when no todos", () => {
    render(<TodoList todos={[]} onEdit={vi.fn()} />)
    expect(screen.getByText("No todos here yet.")).toBeInTheDocument()
  })

  it("renders a todo item for each todo", () => {
    const todos = [
      buildTodo({ title: "First todo" }),
      buildTodo({ title: "Second todo" }),
      buildTodo({ title: "Third todo" }),
    ]
    render(<TodoList todos={todos} onEdit={vi.fn()} />)
    expect(screen.getByText("First todo")).toBeInTheDocument()
    expect(screen.getByText("Second todo")).toBeInTheDocument()
    expect(screen.getByText("Third todo")).toBeInTheDocument()
  })
})
