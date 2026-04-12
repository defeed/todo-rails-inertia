import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { TagInput } from "./TagInput"

describe("TagInput", () => {
  const allTags = [
    { id: 1, name: "urgent" },
    { id: 2, name: "feature" },
    { id: 3, name: "bug" },
  ]

  it("renders selected tags as badges", () => {
    render(<TagInput selectedTags={["urgent", "bug"]} onChange={vi.fn()} allTags={allTags} />)
    expect(screen.getByText("urgent")).toBeInTheDocument()
    expect(screen.getByText("bug")).toBeInTheDocument()
  })

  it("adds a new tag on Enter", async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<TagInput selectedTags={[]} onChange={onChange} allTags={allTags} />)

    const input = screen.getByPlaceholderText("Type a tag and press Enter...")
    await user.type(input, "newtag{Enter}")
    expect(onChange).toHaveBeenCalledWith(["newtag"])
  })

  it("normalizes tag to lowercase", async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<TagInput selectedTags={[]} onChange={onChange} allTags={allTags} />)

    const input = screen.getByPlaceholderText("Type a tag and press Enter...")
    await user.type(input, "MyTag{Enter}")
    expect(onChange).toHaveBeenCalledWith(["mytag"])
  })

  it("does not add duplicate tags", async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<TagInput selectedTags={["urgent"]} onChange={onChange} allTags={allTags} />)

    const input = screen.getByPlaceholderText("Type a tag and press Enter...")
    await user.type(input, "urgent{Enter}")
    expect(onChange).not.toHaveBeenCalled()
  })

  it("removes a tag when clicking its badge", async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<TagInput selectedTags={["urgent", "bug"]} onChange={onChange} allTags={allTags} />)

    // Click the "urgent" badge (first one)
    const badges = screen.getAllByText("urgent")
    await user.click(badges[0].closest("[class*='cursor-pointer']")!)
    expect(onChange).toHaveBeenCalledWith(["bug"])
  })

  it("removes last tag on Backspace with empty input", async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<TagInput selectedTags={["urgent", "bug"]} onChange={onChange} allTags={allTags} />)

    const input = screen.getByPlaceholderText("Type a tag and press Enter...")
    await user.click(input)
    await user.keyboard("{Backspace}")
    expect(onChange).toHaveBeenCalledWith(["urgent"])
  })
})
