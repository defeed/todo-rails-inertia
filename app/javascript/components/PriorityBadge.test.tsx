import { render } from "@testing-library/react"
import { PriorityBadge } from "./PriorityBadge"

describe("PriorityBadge", () => {
  it("renders nothing for 'none' priority", () => {
    const { container } = render(<PriorityBadge priority="none" />)
    expect(container.firstChild).toBeNull()
  })

  it("renders a blue dot for 'low' priority", () => {
    const { container } = render(<PriorityBadge priority="low" />)
    const dot = container.firstChild as HTMLElement
    expect(dot).toBeInTheDocument()
    expect(dot).toHaveClass("bg-blue-500")
  })

  it("renders an orange dot for 'medium' priority", () => {
    const { container } = render(<PriorityBadge priority="medium" />)
    const dot = container.firstChild as HTMLElement
    expect(dot).toHaveClass("bg-orange-500")
  })

  it("renders a red dot for 'high' priority", () => {
    const { container } = render(<PriorityBadge priority="high" />)
    const dot = container.firstChild as HTMLElement
    expect(dot).toHaveClass("bg-red-500")
  })

  it("renders nothing for unknown priority", () => {
    const { container } = render(<PriorityBadge priority="unknown" />)
    expect(container.firstChild).toBeNull()
  })
})
