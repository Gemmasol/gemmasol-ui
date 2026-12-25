"use client"

import * as React from "react"
import { cn } from "cn"
import { Bell, CircleCheck, Info, TriangleAlert, X } from "lucide-react"

/**
 * Carbon toast notification: a floating message after an action, in the top-right corner below the
 * header. Same anatomy as the inline notification (3 px rule, light fill, icon, semibold title) plus a
 * shadow and an optional caption. `default` is neutral; `info`, `warning` and `success` use the support
 * colours. All are announced politely (`role="status"`); an error belongs inline, where it happened.
 */
type ToastKind = "default" | "info" | "warning" | "success"

const styles: Record<ToastKind, { rule: string; fill: string; icon: string; Icon: typeof Info }> = {
  default: { rule: "border-l-[var(--gds-border-inverse)]", fill: "bg-[var(--gds-layer-01)]", icon: "text-[var(--gds-icon-primary)]", Icon: Bell },
  info: { rule: "border-l-[var(--gds-support-info)]", fill: "bg-[var(--gds-notification-background-info)]", icon: "text-[var(--gds-support-info)]", Icon: Info },
  warning: { rule: "border-l-[var(--gds-support-warning)]", fill: "bg-[var(--gds-notification-background-warning)]", icon: "text-[var(--gds-color-yellow-80)]", Icon: TriangleAlert },
  success: { rule: "border-l-[var(--gds-support-success)]", fill: "bg-[var(--gds-notification-background-success)]", icon: "text-[var(--gds-color-green-60)]", Icon: CircleCheck },
}

type ToastProps = {
  kind?: ToastKind
  title: React.ReactNode
  children?: React.ReactNode
  /** Small secondary line under the message, e.g. the time. */
  caption?: React.ReactNode
  className?: string
  /** Shows a close button; the caller hides the toast. */
  onClose?: () => void
}

function ToastNotification({ kind = "default", title, children, caption, className, onClose }: ToastProps) {
  const { rule, fill, icon, Icon } = styles[kind]
  return (
    <div
      data-slot="carbon-toast"
      data-kind={kind}
      role="status"
      className={cn("flex w-full max-w-[18rem] items-start gap-3 border-l-[3px] py-[0.9375rem] pr-2 pl-[0.8125rem] text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)] text-[var(--gds-text-primary)] shadow-[0_2px_6px_var(--gds-shadow)]", rule, fill, className)}
    >
      <Icon aria-hidden="true" className={cn("mt-px size-5 shrink-0", icon)} />
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="font-semibold">{title}</p>
        {children && <div>{children}</div>}
        {caption && <p className="pt-3 text-xs text-[var(--gds-text-secondary)]">{caption}</p>}
      </div>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Fechar" className="-my-2 flex size-8 shrink-0 items-center justify-center text-[var(--gds-icon-primary)] outline-none hover:bg-[var(--gds-background-hover)] focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)]">
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  )
}

type ToastOptions = Omit<ToastProps, "onClose" | "className"> & {
  /** Milliseconds before it closes by itself; 0 keeps it until closed. Paused on hover and focus. */
  timeout?: number
}

type ToastEntry = ToastOptions & { id: number }

const ToastContext = React.createContext<{ toast: (options: ToastOptions) => number; dismiss: (id: number) => void } | null>(null)

/** Shows toasts raised with `useToast()` anywhere below it. Place once, near the root of the layout. */
function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastEntry[]>([])
  const nextId = React.useRef(0)
  const dismiss = React.useCallback((id: number) => setToasts((current) => current.filter((entry) => entry.id !== id)), [])
  const toast = React.useCallback((options: ToastOptions) => {
    const id = ++nextId.current
    setToasts((current) => [...current, { ...options, id }])
    return id
  }, [])
  const value = React.useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <section aria-label="Notificações" className="pointer-events-none fixed top-14 right-4 z-50 flex w-[calc(100%-2rem)] max-w-[18rem] flex-col gap-2">
        {toasts.map((entry) => <TimedToast key={entry.id} entry={entry} dismiss={dismiss} />)}
      </section>
    </ToastContext.Provider>
  )
}

function TimedToast({ entry: { id, timeout = 5000, ...props }, dismiss }: { entry: ToastEntry; dismiss: (id: number) => void }) {
  const [paused, setPaused] = React.useState(false)
  const remaining = React.useRef(timeout)

  React.useEffect(() => {
    if (timeout <= 0 || paused) return
    const started = Date.now()
    const timer = setTimeout(() => dismiss(id), remaining.current)
    return () => {
      clearTimeout(timer)
      remaining.current -= Date.now() - started
    }
  }, [timeout, paused, dismiss, id])

  return (
    <div className="pointer-events-auto motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-4 motion-safe:duration-[var(--gds-duration-moderate-02)]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <ToastNotification {...props} onClose={() => dismiss(id)} />
    </div>
  )
}

/** `toast({ kind, title, children, caption, timeout })` shows a toast and returns its id for `dismiss`. */
function useToast() {
  const context = React.useContext(ToastContext)
  if (!context) throw new Error("useToast must be used inside <ToastProvider>")
  return context
}

export { ToastNotification, ToastProvider, useToast }
export type { ToastKind, ToastOptions, ToastProps }
