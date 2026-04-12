import { type ReactNode } from "react"
import { usePage } from "@inertiajs/react"
import { Toaster } from "@/components/ui/sonner"
import { Sidebar } from "@/components/Sidebar"
import { useFlash } from "@/hooks/use-flash"
import type { SidebarData } from "@/types"

type LayoutProps = {
  sidebar: SidebarData
  filter?: string
  project_id?: number | null
  tag_id?: number | null
}

export default function AppLayout({ children }: { children: ReactNode }) {
  useFlash()

  const { props } = usePage<LayoutProps>()
  const { sidebar } = props
  const filter = props.filter || "inbox"
  const projectId = props.project_id ?? null
  const tagId = props.tag_id ?? null

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar
        data={sidebar}
        currentFilter={filter}
        currentProjectId={projectId}
        currentTagId={tagId}
      />
      <main className="flex-1 overflow-y-auto pt-12 md:pt-0">
        <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6 sm:py-6">
          {children}
        </div>
      </main>
      <Toaster richColors />
    </div>
  )
}
