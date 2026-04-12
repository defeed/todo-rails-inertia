import React from "react"
import { vi } from "vitest"

export const mockRouter = {
  patch: vi.fn(),
  delete: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  get: vi.fn(),
  visit: vi.fn(),
  on: vi.fn(),
}

export function createMockUseFormReturn(initialData: Record<string, unknown> = {}) {
  const data = { ...initialData }
  return {
    data,
    setData: vi.fn((key: string, value: unknown) => {
      (data as Record<string, unknown>)[key] = value
    }),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
    processing: false,
    errors: {} as Record<string, string>,
    clearErrors: vi.fn(),
    setDefaults: vi.fn(),
    reset: vi.fn(),
  }
}

export const mockUseFormReturn = createMockUseFormReturn()

vi.mock("@inertiajs/react", () => ({
  router: mockRouter,
  Link: ({ href, children, className, onClick }: {
    href: string
    children: React.ReactNode
    className?: string
    onClick?: () => void
  }) => (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  ),
  Form: ({ children, method, action, className }: {
    children: React.ReactNode | ((props: { processing: boolean; errors: Record<string, string> }) => React.ReactNode)
    method?: string
    action?: string
    className?: string
  }) => {
    const content = typeof children === "function"
      ? children({ processing: false, errors: {} })
      : children
    return (
      <form data-method={method} data-action={action} className={className}>
        {content}
      </form>
    )
  },
  useForm: () => mockUseFormReturn,
  usePage: () => ({ props: { sidebar: { counts: { inbox: 0, today: 0, upcoming: 0, overdue: 0, archive: 0 }, projects: [], tags: [] } } }),
  Head: () => null,
}))
