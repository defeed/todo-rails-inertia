import { Form } from "@inertiajs/react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, ListPlus } from "lucide-react"
import type { FormComponentRef } from "@inertiajs/core"
import { useRef } from "react"

type QuickAddProps = {
  filter: string
  projectId: number | null
  onOpenFull: () => void
}

export function QuickAdd({ filter, projectId, onOpenFull }: QuickAddProps) {
  const formRef = useRef<FormComponentRef>(null)

  return (
    <Form
      ref={formRef}
      method="post"
      action="/todos"
      onSuccess={() => formRef.current?.reset()}
      className="mb-4 flex items-center gap-2"
    >
      {({ processing, errors }) => (
        <>
          <Plus className="h-4 w-4 shrink-0 text-muted-foreground" />
          <div className="flex-1 space-y-1">
            <Input
              name="title"
              placeholder="Add a todo..."
              className="h-9"
              disabled={processing}
            />
            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
          </div>
          {filter === "project" && projectId && (
            <input type="hidden" name="project_id" value={projectId} />
          )}
          <button type="submit" className="sr-only">Add todo</button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-9 w-9 shrink-0 sm:w-auto sm:px-3 sm:gap-1.5"
            onClick={onOpenFull}
          >
            <ListPlus className="h-4 w-4" />
            <span className="hidden sm:inline text-sm">Details</span>
          </Button>
        </>
      )}
    </Form>
  )
}
