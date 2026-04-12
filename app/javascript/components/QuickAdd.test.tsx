import "@/test/helpers/inertia"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { QuickAdd } from "./QuickAdd"

describe("QuickAdd", () => {
  it("renders the input with placeholder", () => {
    render(<QuickAdd filter="inbox" projectId={null} onOpenFull={vi.fn()} />)
    expect(screen.getByPlaceholderText("Add a todo...")).toBeInTheDocument()
  })

  it("renders the Details button", () => {
    render(<QuickAdd filter="inbox" projectId={null} onOpenFull={vi.fn()} />)
    expect(screen.getByText("Details")).toBeInTheDocument()
  })

  it("calls onOpenFull when Details button is clicked", async () => {
    const user = userEvent.setup()
    const onOpenFull = vi.fn()
    render(<QuickAdd filter="inbox" projectId={null} onOpenFull={onOpenFull} />)

    await user.click(screen.getByText("Details"))
    expect(onOpenFull).toHaveBeenCalledOnce()
  })

  it("renders hidden project_id input when filter is project", () => {
    const { container } = render(
      <QuickAdd filter="project" projectId={5} onOpenFull={vi.fn()} />
    )
    const hidden = container.querySelector("input[name='project_id']") as HTMLInputElement
    expect(hidden).toBeInTheDocument()
    expect(hidden.value).toBe("5")
  })

  it("does not render project_id input for inbox filter", () => {
    const { container } = render(
      <QuickAdd filter="inbox" projectId={null} onOpenFull={vi.fn()} />
    )
    expect(container.querySelector("input[name='project_id']")).not.toBeInTheDocument()
  })
})
