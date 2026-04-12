import { useState, useRef } from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import type { Tag } from "@/types"

type TagInputProps = {
  selectedTags: string[]
  onChange: (tags: string[]) => void
  allTags: Tag[]
}

export function TagInput({ selectedTags, onChange, allTags }: TagInputProps) {
  const [inputValue, setInputValue] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const suggestions = allTags
    .filter((t) => !selectedTags.includes(t.name))
    .filter((t) => t.name.toLowerCase().includes(inputValue.toLowerCase()))

  function addTag(name: string) {
    const normalized = name.trim().toLowerCase()
    if (normalized && !selectedTags.includes(normalized)) {
      onChange([...selectedTags, normalized])
    }
    setInputValue("")
    setShowSuggestions(false)
    inputRef.current?.focus()
  }

  function removeTag(name: string) {
    onChange(selectedTags.filter((t) => t !== name))
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault()
      if (inputValue.trim()) {
        addTag(inputValue)
      }
    }
    if (e.key === "Backspace" && !inputValue && selectedTags.length > 0) {
      removeTag(selectedTags[selectedTags.length - 1])
    }
  }

  return (
    <div className="relative">
      <div className="flex flex-wrap gap-1 mb-1.5">
        {selectedTags.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="cursor-pointer gap-1 pr-1"
            onClick={() => removeTag(tag)}
          >
            {tag}
            <X className="h-3 w-3" />
          </Badge>
        ))}
      </div>
      <Input
        ref={inputRef}
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value)
          setShowSuggestions(true)
        }}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        onKeyDown={handleKeyDown}
        placeholder="Type a tag and press Enter..."
        className="h-8 text-sm"
      />
      {showSuggestions && inputValue && suggestions.length > 0 && (
        <div className="absolute top-full z-50 mt-1 w-full rounded-md border bg-popover p-1 shadow-md">
          {suggestions.slice(0, 6).map((tag) => (
            <button
              key={tag.id}
              type="button"
              className={cn(
                "flex w-full items-center rounded-sm px-2 py-1.5 text-sm",
                "hover:bg-accent hover:text-accent-foreground"
              )}
              onMouseDown={(e) => {
                e.preventDefault()
                addTag(tag.name)
              }}
            >
              {tag.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
