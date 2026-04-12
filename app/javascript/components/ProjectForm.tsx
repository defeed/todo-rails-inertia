import { useRef } from "react"
import { Form } from "@inertiajs/react"
import type { FormComponentRef } from "@inertiajs/core"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"
import type { Project } from "@/types"

type ProjectFormProps = {
  project?: Project
  onCancel: () => void
}

export function ProjectForm({ project, onCancel }: ProjectFormProps) {
  const formRef = useRef<FormComponentRef>(null)

  return (
    <Form
      ref={formRef}
      method={project ? "put" : "post"}
      action={project ? `/projects/${project.id}` : "/projects"}
      options={{ preserveScroll: true }}
      onSuccess={onCancel}
      className="flex items-center gap-1.5 px-2 py-1"
    >
      {({ processing }) => (
        <>
          <input
            type="color"
            name="color"
            defaultValue={project?.color || "#6366f1"}
            className="h-5 w-5 cursor-pointer rounded border-0 p-0"
          />
          <Input
            name="name"
            defaultValue={project?.name || ""}
            placeholder="Project name"
            className="h-7 text-sm"
            autoFocus
          />
          <Button type="submit" variant="ghost" size="icon" className="h-6 w-6 shrink-0" disabled={processing}>
            <Check className="h-3.5 w-3.5" />
          </Button>
          <Button type="button" variant="ghost" size="icon" className="h-6 w-6 shrink-0" onClick={onCancel}>
            <X className="h-3.5 w-3.5" />
          </Button>
        </>
      )}
    </Form>
  )
}
