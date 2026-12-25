"use client"

import * as React from "react"
import { cn } from "cn"
import { CircleCheck, Info, OctagonAlert, Search, TriangleAlert, X } from "lucide-react"
import { Dialog as DialogPrimitive, Tabs as TabsPrimitive } from "radix-ui"

import { Button } from "./button.js"

/**
 * Carbon modal, line tabs and data table. The shadcn names the screens use
 * (`Dialog*`, `Table*`, `EmptyState`) are kept, so a screen moves by its import; `Modal` adds Carbon's
 * three kinds with their footer, and a `status` that says how the moment feels.
 */

const heading03 = "text-[length:var(--gds-heading-03-font-size)] leading-[var(--gds-heading-03-line-height)] font-normal"
const bodyCompact = "text-[length:var(--gds-body-compact-01-font-size)] leading-[var(--gds-body-compact-01-line-height)]"

// --- Modal ---------------------------------------------------------------------------------------

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogClose = DialogPrimitive.Close

const modalWidths = { xs: "sm:max-w-[30rem]", sm: "sm:max-w-[36rem]", md: "sm:max-w-[48rem]", lg: "sm:max-w-[64rem]" } as const

/**
 * How the moment feels, apart from the modal's structure (`kind`). Any status but `neutral` draws a rule
 * and an icon on the panel and is read before the title; `success`, `warning` and `danger` also light the
 * backdrop from the top. The colours are `--gds-status-*` in theme.css.
 */
type ModalStatus = "neutral" | "info" | "success" | "warning" | "danger"

const statuses = {
  info: { text: "Informação", Icon: Info },
  success: { text: "Sucesso", Icon: CircleCheck },
  warning: { text: "Aviso", Icon: TriangleAlert },
  danger: { text: "Perigo", Icon: OctagonAlert },
} as const

const DialogStatus = React.createContext<ModalStatus>("neutral")

function DialogContent({ className, children, showCloseButton = true, size = "sm", status = "neutral", ...props }: React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean; size?: keyof typeof modalWidths; status?: ModalStatus }) {
  const Icon = status === "neutral" ? null : statuses[status].Icon
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay data-slot="carbon-modal-overlay" data-status={status} className="fixed inset-0 z-50 bg-[var(--gds-overlay)] data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
      <DialogPrimitive.Content
        data-slot="carbon-modal"
        data-status={status}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 overflow-y-auto scroll-pt-24 scroll-pb-20 bg-[var(--gds-layer-01)] p-4 pr-12 text-[var(--gds-text-primary)] shadow-[0_2px_6px_var(--gds-shadow)] outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
          Icon && "border-t-4 border-t-[var(--gds-status-accent)] motion-safe:data-open:zoom-in-95 motion-safe:data-open:slide-in-from-top-4 motion-safe:data-open:duration-[var(--gds-duration-moderate-02)]",
          modalWidths[size],
          bodyCompact,
          className,
        )}
        {...props}
      >
        {Icon && (
          // A row as tall as the close button, so the icon and the × share a centre line.
          <div className="-mt-4 -mb-2 flex h-12 shrink-0 items-center">
            <Icon aria-hidden="true" data-slot="carbon-modal-status-icon" className="size-6 text-[var(--gds-status-icon)]" />
          </div>
        )}
        <DialogStatus.Provider value={status}>{children}</DialogStatus.Provider>
        {showCloseButton && (
          // Last in the DOM, so the first field still gets the focus; `order-first` puts it at the top.
          <div className="sticky -top-4 z-20 order-first -mx-4 -mt-4 -mr-12 h-0">
            <DialogPrimitive.Close asChild>
              <Button variant="ghost" size="icon-lg" aria-label="Fechar" className="absolute top-0 right-0 text-[var(--gds-icon-primary)]">
                <X aria-hidden="true" className="size-5" />
              </Button>
            </DialogPrimitive.Close>
          </div>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="carbon-modal-header" className={cn("sticky -top-4 z-10 -mx-4 -mt-4 -mr-12 -mb-2 flex shrink-0 flex-col gap-1 bg-[var(--gds-layer-01)] px-4 pt-4 pr-12 pb-2", className)} {...props} />
}

function DialogTitle({ className, children, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  const status = React.useContext(DialogStatus)
  return (
    <DialogPrimitive.Title className={cn(heading03, "text-[var(--gds-text-primary)]", className)} {...props}>
      {status !== "neutral" && <><span className="sr-only">{statuses[status].text}:</span>{" "}</>}
      {children}
    </DialogPrimitive.Title>
  )
}

function DialogDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn(bodyCompact, "text-[var(--gds-text-secondary)]", className)} {...props} />
}

/**
 * Carbon's footer: buttons side by side, filling the width: `Button` with `size="xl"` and `className="w-full"`.
 * It stays at the foot of a tall modal. Carbon takes three buttons at most.
 */
function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="carbon-modal-footer" className={cn("sticky -bottom-4 z-10 -mx-4 -mb-4 -mr-12 mt-4 grid shrink-0 auto-cols-fr grid-flow-col bg-[var(--gds-layer-01)]", className)} {...props} />
}

type ModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Small text above the title (Carbon "label"), e.g. the record or the patient. */
  label?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  /**
   * passive: information only, no footer; transactional: a choice to confirm; danger: a destructive
   * confirmation (red primary button).
   */
  kind?: "passive" | "transactional" | "danger"
  primaryText?: string
  secondaryText?: string
  onPrimary?: () => void
  /** A third action, such as going back a step: a ghost button at the other end of the footer. */
  tertiaryText?: string
  onTertiary?: () => void
  primaryDisabled?: boolean
  size?: keyof typeof modalWidths
  status?: ModalStatus
}

function Modal({ open, onOpenChange, label, title, description, children, kind = "transactional", primaryText = "Confirmar", secondaryText = "Cancelar", onPrimary, tertiaryText, onTertiary, primaryDisabled, size = "sm", status }: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size={size} status={status} data-kind={kind}>
        <DialogHeader>
          {label && <p className="text-[length:var(--gds-label-01-font-size)] text-[var(--gds-text-secondary)]">{label}</p>}
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
        {kind !== "passive" && (
          // With three, Carbon gives each a quarter: the ghost one alone on the left (thirds on phones).
          <DialogFooter className={tertiaryText ? "sm:grid-flow-row sm:grid-cols-4" : undefined}>
            {tertiaryText && <Button variant="ghost" size="xl" onClick={onTertiary} className="w-full">{tertiaryText}</Button>}
            <DialogClose asChild>
              <Button variant="secondary" size="xl" className={cn("w-full", tertiaryText && "sm:col-start-3")}>{secondaryText}</Button>
            </DialogClose>
            <Button variant={kind === "danger" ? "danger" : "primary"} size="xl" disabled={primaryDisabled} onClick={onPrimary} className="w-full">{primaryText}</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}

// --- Tabs (line) -----------------------------------------------------------------------------------

const Tabs = TabsPrimitive.Root

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List data-slot="carbon-tabs" className={cn("flex overflow-x-auto", className)} {...props} />
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "h-10 shrink-0 border-b-2 border-[var(--gds-border-subtle-01)] px-4 whitespace-nowrap text-[var(--gds-text-secondary)] outline-none hover:border-[var(--gds-border-strong-01)] hover:text-[var(--gds-text-primary)] focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)] disabled:cursor-not-allowed disabled:text-[var(--gds-text-disabled)] data-[state=active]:border-[var(--gds-interactive)] data-[state=active]:font-semibold data-[state=active]:text-[var(--gds-text-primary)]",
        bodyCompact,
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("pt-4 outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--gds-focus)]", className)} {...props} />
}

// --- Data table ------------------------------------------------------------------------------------

const rowHeights = { xs: "[&_td]:h-6 [&_th]:h-6", sm: "[&_td]:h-8 [&_th]:h-8", md: "[&_td]:h-10 [&_th]:h-10", lg: "[&_td]:h-12 [&_th]:h-12" } as const

/**
 * From `sm` up, a Carbon data table: a grey header, rules between rows, a hover tint. On phones each row
 * becomes a card and each cell shows its column name (`label`), as before.
 */
function Table({ className, size = "md", stickyHeader = false, ...props }: React.ComponentProps<"table"> & { size?: keyof typeof rowHeights; stickyHeader?: boolean }) {
  return (
    <div data-slot="carbon-table" className={cn("bg-[var(--gds-layer-01)]", stickyHeader ? "max-h-[70vh] overflow-auto" : "overflow-x-auto")}>
      <table className={cn("w-full border-collapse text-left text-[var(--gds-text-primary)] max-sm:block", bodyCompact, rowHeights[size], stickyHeader && "[&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10", className)} {...props} />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead className={cn("bg-[var(--gds-layer-accent-01)] max-sm:sr-only", className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody className={cn("max-sm:block", className)} {...props} />
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return <tr className={cn("border-b border-[var(--gds-border-subtle-01)] transition-colors duration-[var(--gds-duration-fast-01)] hover:bg-[var(--gds-layer-hover-01)] max-sm:block max-sm:px-4 max-sm:py-3", className)} {...props} />
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return <th scope="col" className={cn("px-4 text-left align-middle font-semibold text-[var(--gds-text-primary)]", className)} {...props} />
}

function TableCell({ className, label, ...props }: React.ComponentProps<"td"> & { label?: string }) {
  return (
    <td
      data-label={label}
      className={cn(
        "px-4 align-middle text-[var(--gds-text-secondary)] max-sm:flex max-sm:h-auto max-sm:justify-between max-sm:gap-4 max-sm:px-0 max-sm:py-1 max-sm:text-right",
        label && "max-sm:before:text-left max-sm:before:font-semibold max-sm:before:text-[var(--gds-text-primary)] max-sm:before:content-[attr(data-label)]",
        className,
      )}
      {...props}
    />
  )
}

/** Carbon table toolbar: an expandable search on the left, the table's actions on the right. */
function TableToolbar({ searchLabel = "Pesquisar", onSearch, defaultSearch, children, className }: { searchLabel?: string; onSearch?: (query: string) => void; defaultSearch?: string; children?: React.ReactNode; className?: string }) {
  return (
    <div data-slot="carbon-table-toolbar" className={cn("flex min-h-12 items-stretch bg-[var(--gds-layer-01)]", className)}>
      {onSearch && (
        <label className="relative flex flex-1 items-center">
          <span className="sr-only">{searchLabel}</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 size-4 text-[var(--gds-icon-secondary)]" />
          <input
            type="search"
            defaultValue={defaultSearch}
            placeholder={searchLabel}
            onChange={(event) => onSearch(event.target.value)}
            className={cn("h-12 w-full border-0 bg-transparent pr-4 pl-12 text-[var(--gds-text-primary)] outline-2 outline-offset-[-2px] outline-transparent placeholder:text-[var(--gds-text-placeholder)] hover:bg-[var(--gds-layer-hover-01)] focus-visible:outline-[var(--gds-focus)]", bodyCompact)}
          />
        </label>
      )}
      {children && <div className="ml-auto flex items-stretch [&>*]:h-12">{children}</div>}
    </div>
  )
}

/** Nothing to show yet, with what to do next: Carbon's empty state, on a white layer. */
function EmptyState({ icon, title, children, action, className }: { icon?: React.ReactNode; title: React.ReactNode; children?: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div data-slot="carbon-empty-state" className={cn("flex flex-col items-start bg-[var(--gds-layer-01)] px-4 py-12 sm:px-8", className)}>
      {icon && <span aria-hidden="true" className="text-[var(--gds-icon-secondary)] [&_svg]:size-10">{icon}</span>}
      <h2 className={cn("mt-4 text-[var(--gds-text-primary)]", heading03)}>{title}</h2>
      {children && <div className={cn("mt-2 max-w-lg text-[var(--gds-text-secondary)]", bodyCompact)}>{children}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  EmptyState,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableToolbar,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
}
export type { ModalStatus }
