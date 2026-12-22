import * as React from "react"
import { cn } from "cn"
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react"

/**
 * Carbon inline notification: a 3 px rule in the support colour, a light fill, a
 * filled icon, a semibold title and the message. Errors are announced (`role="alert"`), the rest
 * politely (`role="status"`). `Alert` keeps the props the screens already use (`tone`, `title`).
 */
type Kind = "error" | "warning" | "success" | "info"

const styles: Record<Kind, { rule: string; fill: string; icon: string; Icon: typeof Info }> = {
  error: { rule: "border-l-[var(--cds-support-error)]", fill: "bg-[var(--cds-notification-background-error)]", icon: "text-[var(--cds-support-error)]", Icon: CircleAlert },
  warning: { rule: "border-l-[var(--cds-support-warning)]", fill: "bg-[var(--cds-notification-background-warning)]", icon: "text-[var(--cds-color-yellow-80)]", Icon: TriangleAlert },
  success: { rule: "border-l-[var(--cds-support-success)]", fill: "bg-[var(--cds-notification-background-success)]", icon: "text-[var(--cds-support-success)]", Icon: CircleCheck },
  info: { rule: "border-l-[var(--cds-support-info)]", fill: "bg-[var(--cds-notification-background-info)]", icon: "text-[var(--cds-support-info)]", Icon: Info },
}

type NotificationProps = {
  kind?: Kind
  title?: React.ReactNode
  children?: React.ReactNode
  className?: string
  /** Shows a close button; the caller hides the notification. */
  onClose?: () => void
}

function InlineNotification({ kind = "info", title, children, className, onClose }: NotificationProps) {
  const { rule, fill, icon, Icon } = styles[kind]
  return (
    <div
      data-slot="carbon-notification"
      data-kind={kind}
      role={kind === "error" ? "alert" : "status"}
      className={cn("flex min-h-12 items-start gap-3 border-l-[3px] py-[0.9375rem] pr-2 pl-[0.8125rem] text-[length:var(--cds-body-compact-01-font-size)] leading-[var(--cds-body-compact-01-line-height)] text-[var(--cds-text-primary)]", rule, fill, className)}
    >
      <Icon aria-hidden="true" className={cn("mt-px size-5 shrink-0", icon)} />
      <div className="min-w-0 flex-1 space-y-0.5">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div>{children}</div>}
      </div>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Fechar" className="-my-2 flex size-8 shrink-0 items-center justify-center text-[var(--cds-icon-primary)] outline-none hover:bg-[var(--cds-background-hover)] focus-visible:shadow-[inset_0_0_0_2px_var(--cds-focus)]">
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  )
}

/** The props the screens already use: `tone` is the notification kind. */
function Alert({ tone = "info", ...props }: Omit<NotificationProps, "kind"> & { tone?: Kind | null }) {
  return <InlineNotification kind={tone ?? "info"} {...props} />
}

export { Alert, InlineNotification }
export type { NotificationProps }
