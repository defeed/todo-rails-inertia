import { useEffect, useState } from "react"
import { useForm } from "@inertiajs/react"
import { format, parseISO } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { TagInput } from "./TagInput"
import { ConfirmDialog } from "./ConfirmDialog"
import type { Todo, Tag, Project } from "@/types"

type TodoDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  todo: Todo | null
  allTags: Tag[]
  projects: Project[]
  defaultProjectId: number | null
}

export function TodoDialog({
  open,
  onOpenChange,
  todo,
  allTags,
  projects,
  defaultProjectId,
}: TodoDialogProps) {
  const isEditing = !!todo
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const form = useForm({
    title: "",
    description: "",
    priority: "none",
    deadline: "",
    project_id: "",
    tag_names: [] as string[],
  })

  const { data, setData, post, put, delete: destroy, processing, errors } = form

  useEffect(() => {
    if (!open) return

    form.clearErrors()
    if (todo) {
      form.setDefaults({
        title: todo.title,
        description: todo.description || "",
        priority: todo.priority,
        deadline: todo.deadline || "",
        project_id: todo.project_id?.toString() || "",
        tag_names: todo.tags.map((t) => t.name),
      })
    } else {
      form.setDefaults({
        title: "",
        description: "",
        priority: "none",
        deadline: "",
        project_id: defaultProjectId?.toString() || "",
        tag_names: [],
      })
    }
    form.reset()
  }, [open, todo?.id])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const options = {
      preserveScroll: true,
      onSuccess: () => onOpenChange(false),
    }
    if (isEditing) {
      put(`/todos/${todo.id}`, options)
    } else {
      post("/todos", options)
    }
  }

  function handleDelete() {
    destroy(`/todos/${todo!.id}`, {
      preserveScroll: true,
      onSuccess: () => onOpenChange(false),
    })
  }

  function handleDateSelect(date: Date | undefined) {
    setData("deadline", date ? format(date, "yyyy-MM-dd") : "")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Todo" : "New Todo"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              value={data.title}
              onChange={(e) => setData("title", e.target.value)}
              placeholder="What needs to be done?"
              required
              autoFocus
            />
            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={data.description}
              onChange={(e) => setData("description", e.target.value)}
              placeholder="Add some details..."
              rows={3}
            />
            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Select
                name="priority"
                value={data.priority}
                onValueChange={(v) => setData("priority", v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-gray-300" />
                      None
                    </span>
                  </SelectItem>
                  <SelectItem value="low">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                      Low
                    </span>
                  </SelectItem>
                  <SelectItem value="medium">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-orange-500" />
                      Medium
                    </span>
                  </SelectItem>
                  <SelectItem value="high">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-red-500" />
                      High
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.priority && <p className="text-sm text-destructive">{errors.priority}</p>}
            </div>

            <div className="space-y-1.5">
              <Label>Deadline</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !data.deadline && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {data.deadline
                      ? format(parseISO(data.deadline), "MMM d, yyyy")
                      : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={data.deadline ? parseISO(data.deadline) : undefined}
                    onSelect={handleDateSelect}
                  />
                </PopoverContent>
              </Popover>
              {data.deadline && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 text-xs"
                  onClick={() => setData("deadline", "")}
                >
                  Clear date
                </Button>
              )}
              {errors.deadline && <p className="text-sm text-destructive">{errors.deadline}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Project</Label>
            <Select
              name="project_id"
              value={data.project_id || "__none__"}
              onValueChange={(v) => setData("project_id", v === "__none__" ? "" : v)}
            >
              <SelectTrigger>
                <SelectValue placeholder="No project (Inbox)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__none__">No project (Inbox)</SelectItem>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id.toString()}>
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: p.color }}
                      />
                      {p.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.project_id && <p className="text-sm text-destructive">{errors.project_id}</p>}
          </div>

          <div className="space-y-1.5">
            <Label>Tags</Label>
            <TagInput
              selectedTags={data.tag_names}
              onChange={(tags) => setData("tag_names", tags)}
              allTags={allTags}
            />
            {errors.tag_names && <p className="text-sm text-destructive">{errors.tag_names}</p>}
          </div>

          <DialogFooter className="flex-row justify-between gap-2 sm:justify-between">
            {isEditing && (
              <>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => setShowDeleteConfirm(true)}
                  disabled={processing}
                >
                  Delete
                </Button>
                <ConfirmDialog
                  open={showDeleteConfirm}
                  onOpenChange={setShowDeleteConfirm}
                  title="Delete this todo?"
                  description="This action cannot be undone. This will permanently delete the todo."
                  onConfirm={handleDelete}
                  destructive
                />
              </>
            )}
            <div className="flex gap-2 ml-auto">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={processing}>
                {isEditing ? "Save" : "Create"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
