import { useState } from "react"
import { Link, router } from "@inertiajs/react"
import {
  Inbox,
  CalendarDays,
  CalendarClock,
  AlertTriangle,
  Archive,
  Plus,
  MoreHorizontal,
  Hash,
  Pencil,
  Trash2,
  Menu,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "./ThemeToggle"
import { ProjectForm } from "./ProjectForm"
import { ConfirmDialog } from "./ConfirmDialog"
import type { SidebarData, Project } from "@/types"

type SidebarProps = {
  data: SidebarData
  currentFilter: string
  currentProjectId: number | null
  currentTagId: number | null
}

const smartViews = [
  { key: "inbox", label: "Inbox", href: "/inbox", icon: Inbox, countKey: "inbox" as const },
  { key: "today", label: "Today", href: "/today", icon: CalendarDays, countKey: "today" as const },
  { key: "upcoming", label: "Upcoming", href: "/upcoming", icon: CalendarClock, countKey: "upcoming" as const },
  { key: "overdue", label: "Overdue", href: "/overdue", icon: AlertTriangle, countKey: "overdue" as const },
  { key: "archive", label: "Archive", href: "/archive", icon: Archive, countKey: "archive" as const },
]

function SidebarContent({
  data,
  currentFilter,
  currentProjectId,
  currentTagId,
  onNavigate,
}: SidebarProps & { onNavigate?: () => void }) {
  const [showNewProject, setShowNewProject] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [deletingProjectId, setDeletingProjectId] = useState<number | null>(null)

  function deleteProject(id: number) {
    router.delete(`/projects/${id}`, { preserveScroll: true })
    setDeletingProjectId(null)
  }

  return (
    <>
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-0.5">
          {smartViews.map((view) => {
            const isActive = currentFilter === view.key
            const count = data.counts[view.countKey]
            return (
              <Link
                key={view.key}
                href={view.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <view.icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{view.label}</span>
                {count > 0 && (
                  <Badge variant="secondary" className="h-5 min-w-5 justify-center px-1.5 text-xs font-normal">
                    {count}
                  </Badge>
                )}
              </Link>
            )
          })}
        </div>

        <Separator className="my-3" />

        <div>
          <div className="mb-1 flex items-center justify-between px-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Projects
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-5 w-5"
              onClick={() => setShowNewProject(true)}
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="space-y-0.5">
            {data.projects.map((project) => {
              const isActive = currentFilter === "project" && currentProjectId === project.id

              if (editingProject?.id === project.id) {
                return (
                  <ProjectForm
                    key={project.id}
                    project={project}
                    onCancel={() => setEditingProject(null)}
                  />
                )
              }

              return (
                <div key={project.id} className="group relative flex items-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-8 z-10 h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-36">
                      <DropdownMenuItem onClick={() => setEditingProject(project)}>
                        <Pencil className="mr-2 h-3.5 w-3.5" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => setDeletingProjectId(project.id)}
                      >
                        <Trash2 className="mr-2 h-3.5 w-3.5" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Link
                    href={`/projects/${project.id}`}
                    onClick={onNavigate}
                    className={cn(
                      "flex flex-1 items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.color }}
                    />
                    <span className="flex-1 truncate">{project.name}</span>
                    {project.todos_count > 0 && (
                      <Badge variant="secondary" className="h-5 min-w-5 justify-center px-1.5 text-xs font-normal">
                        {project.todos_count}
                      </Badge>
                    )}
                  </Link>
                </div>
              )
            })}

            {showNewProject && (
              <ProjectForm onCancel={() => setShowNewProject(false)} />
            )}
          </div>
        </div>

        <Separator className="my-3" />

        <div>
          <div className="mb-1 px-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Tags
            </span>
          </div>
          <div className="space-y-0.5">
            {data.tags.map((tag) => {
              const isActive = currentFilter === "tag" && currentTagId === tag.id
              return (
                <Link
                  key={tag.id}
                  href={`/tags/${tag.id}`}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <Hash className="h-3.5 w-3.5 shrink-0" />
                  <span className="flex-1 truncate">{tag.name}</span>
                  {tag.todos_count > 0 && (
                    <Badge variant="secondary" className="h-5 min-w-5 justify-center px-1.5 text-xs font-normal">
                      {tag.todos_count}
                    </Badge>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </ScrollArea>

      <Separator />
      <div className="flex items-center justify-between px-4 py-2">
        <span className="text-xs text-muted-foreground">Theme</span>
        <ThemeToggle />
      </div>

      <ConfirmDialog
        open={deletingProjectId !== null}
        onOpenChange={(open) => { if (!open) setDeletingProjectId(null) }}
        title="Delete this project?"
        description="Todos in this project will be moved to Inbox."
        onConfirm={() => deletingProjectId && deleteProject(deletingProjectId)}
        destructive
      />
    </>
  )
}

export function Sidebar(props: SidebarProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile: hamburger + sheet */}
      <div className="fixed top-0 left-0 right-0 z-40 flex h-12 items-center gap-2 border-b bg-background px-3 md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0 flex flex-col">
            <SheetTitle className="px-4 pt-4 pb-2 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                T
              </div>
              <span className="text-lg font-semibold">Todos</span>
            </SheetTitle>
            <SidebarContent {...props} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
          T
        </div>
        <span className="font-semibold">Todos</span>
      </div>

      {/* Desktop: fixed sidebar */}
      <aside className="hidden md:flex h-screen w-64 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground">
        <div className="flex items-center gap-2 px-4 py-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
            T
          </div>
          <span className="text-lg font-semibold">Todos</span>
        </div>
        <SidebarContent {...props} />
      </aside>
    </>
  )
}
