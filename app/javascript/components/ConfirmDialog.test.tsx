import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ConfirmDialog } from "./ConfirmDialog"

describe("ConfirmDialog", () => {
  const defaultProps = {
    open: true,
    onOpenChange: vi.fn(),
    title: "Delete item?",
    description: "This cannot be undone.",
    onConfirm: vi.fn(),
  }

  it("renders title and description when open", () => {
    render(<ConfirmDialog {...defaultProps} />)
    expect(screen.getByText("Delete item?")).toBeInTheDocument()
    expect(screen.getByText("This cannot be undone.")).toBeInTheDocument()
  })

  it("does not render content when closed", () => {
    render(<ConfirmDialog {...defaultProps} open={false} />)
    expect(screen.queryByText("Delete item?")).not.toBeInTheDocument()
  })

  it("calls onConfirm when Continue is clicked", async () => {
    const user = userEvent.setup()
    render(<ConfirmDialog {...defaultProps} />)
    await user.click(screen.getByRole("button", { name: "Continue" }))
    expect(defaultProps.onConfirm).toHaveBeenCalledOnce()
  })

  it("calls onOpenChange when Cancel is clicked", async () => {
    const user = userEvent.setup()
    render(<ConfirmDialog {...defaultProps} />)
    await user.click(screen.getByRole("button", { name: "Cancel" }))
    expect(defaultProps.onOpenChange).toHaveBeenCalledWith(false)
  })
})
