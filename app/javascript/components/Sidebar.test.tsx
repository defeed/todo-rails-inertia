import "@/test/helpers/inertia"
import { render, screen } from "@testing-library/react"
import { buildSidebarData, buildProject, buildTagWithCount } from "@/test/helpers/factories"
import { Sidebar } from "./Sidebar"

describe("Sidebar", () => {
  const defaultProps = {
    data: buildSidebarData(),
    currentFilter: "inbox",
    currentProjectId: null as number | null,
    currentTagId: null as number | null,
  }

  it("renders all smart view links", () => {
    render(<Sidebar {...defaultProps} />)
    expect(screen.getByText("Inbox")).toBeInTheDocument()
    expect(screen.getByText("Today")).toBeInTheDocument()
    expect(screen.getByText("Upcoming")).toBeInTheDocument()
    expect(screen.getByText("Overdue")).toBeInTheDocument()
    expect(screen.getByText("Archive")).toBeInTheDocument()
  })

  it("renders smart view links with correct hrefs", () => {
    render(<Sidebar {...defaultProps} />)
    expect(screen.getByText("Inbox").closest("a")).toHaveAttribute("href", "/inbox")
    expect(screen.getByText("Today").closest("a")).toHaveAttribute("href", "/today")
    expect(screen.getByText("Archive").closest("a")).toHaveAttribute("href", "/archive")
  })

  it("shows badge counts when greater than zero", () => {
    const data = buildSidebarData({
      counts: { inbox: 3, today: 1, upcoming: 2, overdue: 0, archive: 0 },
    })
    render(<Sidebar {...defaultProps} data={data} />)
    expect(screen.getByText("3")).toBeInTheDocument()
    expect(screen.getByText("1")).toBeInTheDocument()
    expect(screen.getByText("2")).toBeInTheDocument()
  })

  it("renders projects in sidebar", () => {
    const data = buildSidebarData({
      projects: [
        buildProject({ name: "Work", color: "#6366f1" }),
        buildProject({ name: "Personal", color: "#10b981" }),
      ],
    })
    render(<Sidebar {...defaultProps} data={data} />)
    expect(screen.getByText("Work")).toBeInTheDocument()
    expect(screen.getByText("Personal")).toBeInTheDocument()
  })

  it("renders tags in sidebar", () => {
    const data = buildSidebarData({
      tags: [
        buildTagWithCount({ name: "urgent", todos_count: 2 }),
        buildTagWithCount({ name: "feature", todos_count: 1 }),
      ],
    })
    render(<Sidebar {...defaultProps} data={data} />)
    expect(screen.getByText("urgent")).toBeInTheDocument()
    expect(screen.getByText("feature")).toBeInTheDocument()
  })

  it("renders project links with correct hrefs", () => {
    const project = buildProject({ id: 7, name: "Work" })
    const data = buildSidebarData({ projects: [project] })
    render(<Sidebar {...defaultProps} data={data} />)
    expect(screen.getByText("Work").closest("a")).toHaveAttribute("href", "/projects/7")
  })

  it("renders tag links with correct hrefs", () => {
    const tag = buildTagWithCount({ id: 3, name: "urgent" })
    const data = buildSidebarData({ tags: [tag] })
    render(<Sidebar {...defaultProps} data={data} />)
    expect(screen.getByText("urgent").closest("a")).toHaveAttribute("href", "/tags/3")
  })
})
