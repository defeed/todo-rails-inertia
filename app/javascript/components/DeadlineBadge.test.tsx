import { render, screen } from "@testing-library/react"
import { format, addDays } from "date-fns"
import { DeadlineBadge } from "./DeadlineBadge"

describe("DeadlineBadge", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date("2026-04-12T12:00:00"))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("shows 'Overdue' for a past date", () => {
    render(<DeadlineBadge deadline="2026-04-10" />)
    expect(screen.getByText("Overdue")).toBeInTheDocument()
  })

  it("shows 'Today' for today's date", () => {
    render(<DeadlineBadge deadline="2026-04-12" />)
    expect(screen.getByText("Today")).toBeInTheDocument()
  })

  it("shows formatted date for an upcoming date within 7 days", () => {
    const upcoming = addDays(new Date("2026-04-12"), 3)
    render(<DeadlineBadge deadline={format(upcoming, "yyyy-MM-dd")} />)
    expect(screen.getByText("Apr 15")).toBeInTheDocument()
  })

  it("shows formatted date for a far-future date", () => {
    const future = addDays(new Date("2026-04-12"), 30)
    render(<DeadlineBadge deadline={format(future, "yyyy-MM-dd")} />)
    expect(screen.getByText("May 12")).toBeInTheDocument()
  })
})
