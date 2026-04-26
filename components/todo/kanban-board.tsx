"use client"

import { useEffect, useMemo, useState, type FormEvent } from "react"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  Flag,
  Layers3,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type Status = "backlog" | "selected" | "inProgress" | "review" | "done"
type Priority = "low" | "medium" | "high" | "urgent"

type Ticket = {
  id: string
  key: string
  title: string
  description: string
  assignee: string
  label: string
  priority: Priority
  status: Status
  dueDate: string
  storyPoints: number
  createdAt: string
  updatedAt: string
}

type TicketForm = {
  title: string
  description: string
  assignee: string
  label: string
  priority: Priority
  dueDate: string
  storyPoints: number
}

type StoredBoard = {
  version: 1
  tickets: Ticket[]
}

const STORAGE_KEY = "harness.todo.kanban.v1"

const columns: Array<{
  id: Status
  title: string
  hint: string
  icon: typeof Circle
}> = [
  { id: "backlog", title: "Backlog", hint: "Ideas waiting", icon: Layers3 },
  { id: "selected", title: "Selected", hint: "Ready to start", icon: Circle },
  { id: "inProgress", title: "In Progress", hint: "Being worked", icon: Clock3 },
  { id: "review", title: "Review", hint: "Needs feedback", icon: Sparkles },
  { id: "done", title: "Done", hint: "Completed", icon: CheckCircle2 },
]

const priorities: Priority[] = ["low", "medium", "high", "urgent"]

const priorityMeta: Record<
  Priority,
  { label: string; badge: "accent" | "warning" | "danger" | "outline" }
> = {
  low: { label: "Low", badge: "outline" },
  medium: { label: "Medium", badge: "accent" },
  high: { label: "High", badge: "warning" },
  urgent: { label: "Urgent", badge: "danger" },
}

const seedTickets: Ticket[] = [
  {
    id: "seed-1",
    key: "TODO-101",
    title: "Define sprint goals",
    description: "Capture the outcomes, constraints, and success criteria for this week.",
    assignee: "Hana",
    label: "Planning",
    priority: "high",
    status: "selected",
    dueDate: "2026-04-28",
    storyPoints: 3,
    createdAt: "2026-04-26T09:00:00.000Z",
    updatedAt: "2026-04-26T09:00:00.000Z",
  },
  {
    id: "seed-2",
    key: "TODO-102",
    title: "Create deployment checklist",
    description: "List the checks and commands needed before shipping a code change.",
    assignee: "Min",
    label: "Docs",
    priority: "medium",
    status: "backlog",
    dueDate: "2026-05-01",
    storyPoints: 2,
    createdAt: "2026-04-26T09:15:00.000Z",
    updatedAt: "2026-04-26T09:15:00.000Z",
  },
  {
    id: "seed-3",
    key: "TODO-103",
    title: "Improve board movement UX",
    description: "Confirm drag and keyboard-friendly move buttons both feel natural.",
    assignee: "Joon",
    label: "UX",
    priority: "urgent",
    status: "inProgress",
    dueDate: "2026-04-29",
    storyPoints: 5,
    createdAt: "2026-04-26T09:30:00.000Z",
    updatedAt: "2026-04-26T09:30:00.000Z",
  },
]

const initialForm: TicketForm = {
  title: "",
  description: "",
  assignee: "",
  label: "",
  priority: "medium",
  dueDate: "",
  storyPoints: 1,
}

function createTicketKey(tickets: Ticket[]) {
  const max = tickets.reduce((largest, ticket) => {
    const number = Number(ticket.key.replace("TODO-", ""))
    return Number.isFinite(number) ? Math.max(largest, number) : largest
  }, 100)

  return `TODO-${max + 1}`
}

function createTicketId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID()
  }

  return `ticket-${Date.now()}`
}

function statusIndex(status: Status) {
  return columns.findIndex((column) => column.id === status)
}

function moveStatus(status: Status, direction: -1 | 1) {
  const nextIndex = Math.min(
    Math.max(statusIndex(status) + direction, 0),
    columns.length - 1
  )

  return columns[nextIndex].id
}

function getColumnTickets(tickets: Ticket[], status: Status) {
  return tickets
    .filter((ticket) => ticket.status === status)
    .sort((a, b) => {
      const priorityOrder: Record<Priority, number> = {
        urgent: 0,
        high: 1,
        medium: 2,
        low: 3,
      }

      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })
}

function normalizeStoryPoints(value: number) {
  if (!Number.isFinite(value)) {
    return 1
  }

  return Math.min(Math.max(Math.round(value), 1), 13)
}

function isStatus(value: unknown): value is Status {
  return columns.some((column) => column.id === value)
}

function isPriority(value: unknown): value is Priority {
  return priorities.includes(value as Priority)
}

function normalizeTicket(ticket: Partial<Ticket>, index: number): Ticket | null {
  if (!ticket.title || typeof ticket.title !== "string") {
    return null
  }

  const createdAt =
    typeof ticket.createdAt === "string"
      ? ticket.createdAt
      : new Date().toISOString()

  return {
    id: typeof ticket.id === "string" ? ticket.id : `ticket-${index}`,
    key: typeof ticket.key === "string" ? ticket.key : `TODO-${101 + index}`,
    title: ticket.title,
    description:
      typeof ticket.description === "string" ? ticket.description : "",
    assignee: typeof ticket.assignee === "string" ? ticket.assignee : "Unassigned",
    label: typeof ticket.label === "string" ? ticket.label : "General",
    priority: isPriority(ticket.priority) ? ticket.priority : "medium",
    status: isStatus(ticket.status) ? ticket.status : "backlog",
    dueDate: typeof ticket.dueDate === "string" ? ticket.dueDate : "",
    storyPoints: normalizeStoryPoints(Number(ticket.storyPoints)),
    createdAt,
    updatedAt: typeof ticket.updatedAt === "string" ? ticket.updatedAt : createdAt,
  }
}

function parseStoredTickets(raw: string | null) {
  if (!raw) {
    return seedTickets
  }

  try {
    const parsed = JSON.parse(raw) as StoredBoard | Ticket[]
    const tickets = Array.isArray(parsed) ? parsed : parsed.tickets

    if (!Array.isArray(tickets)) {
      return seedTickets
    }

    const normalized = tickets
      .map((ticket, index) => normalizeTicket(ticket, index))
      .filter((ticket): ticket is Ticket => ticket !== null)

    return normalized.length > 0 ? normalized : seedTickets
  } catch {
    window.localStorage.removeItem(STORAGE_KEY)
    return seedTickets
  }
}

function getInitialTickets() {
  if (typeof window === "undefined") {
    return seedTickets
  }

  return parseStoredTickets(window.localStorage.getItem(STORAGE_KEY))
}

function ticketToForm(ticket: Ticket): TicketForm {
  return {
    title: ticket.title,
    description: ticket.description,
    assignee: ticket.assignee === "Unassigned" ? "" : ticket.assignee,
    label: ticket.label === "General" ? "" : ticket.label,
    priority: ticket.priority,
    dueDate: ticket.dueDate,
    storyPoints: ticket.storyPoints,
  }
}

export function KanbanBoard() {
  const [tickets, setTickets] = useState<Ticket[]>(getInitialTickets)
  const [query, setQuery] = useState("")
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all")
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<TicketForm>(initialForm)

  useEffect(() => {
    const payload: StoredBoard = { version: 1, tickets }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [tickets])

  const filteredTickets = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return tickets.filter((ticket) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [
          ticket.key,
          ticket.title,
          ticket.description,
          ticket.assignee,
          ticket.label,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)

      const matchesPriority =
        priorityFilter === "all" || ticket.priority === priorityFilter

      return matchesQuery && matchesPriority
    })
  }, [priorityFilter, query, tickets])

  const editingTicket = tickets.find((ticket) => ticket.id === editingId)
  const doneCount = tickets.filter((ticket) => ticket.status === "done").length
  const totalPoints = tickets.reduce(
    (total, ticket) => total + ticket.storyPoints,
    0
  )
  const activePoints = tickets.reduce(
    (total, ticket) =>
      ticket.status === "done" ? total : total + ticket.storyPoints,
    0
  )

  function resetForm() {
    setForm(initialForm)
    setEditingId(null)
  }

  function updateTicketStatus(ticketId: string, status: Status) {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status, updatedAt: new Date().toISOString() }
          : ticket
      )
    )
  }

  function startEditing(ticket: Ticket) {
    setEditingId(ticket.id)
    setForm(ticketToForm(ticket))
  }

  function submitTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const title = form.title.trim()

    if (!title) {
      return
    }

    const now = new Date().toISOString()
    const payload = {
      title,
      description: form.description.trim(),
      assignee: form.assignee.trim() || "Unassigned",
      label: form.label.trim() || "General",
      priority: form.priority,
      dueDate: form.dueDate,
      storyPoints: normalizeStoryPoints(form.storyPoints),
      updatedAt: now,
    }

    if (editingId) {
      setTickets((current) =>
        current.map((ticket) =>
          ticket.id === editingId ? { ...ticket, ...payload } : ticket
        )
      )
    } else {
      setTickets((current) => [
        {
          id: createTicketId(),
          key: createTicketKey(current),
          status: "backlog",
          createdAt: now,
          ...payload,
        },
        ...current,
      ])
    }

    resetForm()
  }

  function deleteTicket(ticketId: string) {
    setTickets((current) => current.filter((ticket) => ticket.id !== ticketId))

    if (editingId === ticketId) {
      resetForm()
    }
  }

  return (
    <main className="min-h-dvh overflow-hidden bg-[#f5f2e9] text-[#1e2522]">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1800px] flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="grid gap-4 border-b border-[#d8d0bd] pb-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#1e2522] bg-[#f7c948] px-2 py-1 text-xs font-bold uppercase tracking-[0.18em]">
              <Flag className="size-3.5" />
              Project Board
            </div>
            <h1 className="text-4xl font-black leading-none tracking-normal text-[#17201c] sm:text-6xl">
              Harness TODO Kanban
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#59615b] sm:text-base">
              Create, edit, move, and delete work items. Your board is saved in
              this browser with localStorage.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 lg:min-w-[420px]">
            <Metric label="Tickets" value={tickets.length.toString()} />
            <Metric label="Done" value={doneCount.toString()} />
            <Metric label="Active SP" value={`${activePoints}/${totalPoints}`} />
          </div>
        </header>

        <section className="grid min-h-0 flex-1 gap-4 py-4 xl:grid-cols-[360px_1fr]">
          <aside className="border-b border-[#d8d0bd] pb-4 xl:border-r xl:border-b-0 xl:pr-4">
            <form
              onSubmit={submitTicket}
              className="grid gap-3 rounded-lg border border-[#252b28] bg-[#fffdf7] p-4 shadow-[6px_6px_0_#1e2522]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black">
                    {editingTicket ? `Edit ${editingTicket.key}` : "New ticket"}
                  </h2>
                  <p className="text-xs text-[#6f756d]">
                    {editingTicket
                      ? "Save changes to update the existing card."
                      : "New tickets start in Backlog."}
                  </p>
                </div>
                <div className="flex gap-1">
                  {editingTicket ? (
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={resetForm}
                      aria-label="Cancel editing"
                    >
                      <RotateCcw />
                    </Button>
                  ) : null}
                  <Button
                    type="submit"
                    size="icon"
                    aria-label={editingTicket ? "Save ticket" : "Create ticket"}
                  >
                    {editingTicket ? <Save /> : <Plus />}
                  </Button>
                </div>
              </div>

              <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                Title
                <Input
                  required
                  value={form.title}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      title: event.target.value,
                    }))
                  }
                  placeholder="Add checkout approval"
                />
              </label>

              <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                Description
                <Textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Acceptance criteria, notes, or links"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                  Assignee
                  <Input
                    value={form.assignee}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        assignee: event.target.value,
                      }))
                    }
                    placeholder="Owner"
                  />
                </label>
                <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                  Label
                  <Input
                    value={form.label}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        label: event.target.value,
                      }))
                    }
                    placeholder="Feature"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                  Priority
                  <select
                    value={form.priority}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        priority: event.target.value as Priority,
                      }))
                    }
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                  >
                    {priorities.map((priority) => (
                      <option key={priority} value={priority}>
                        {priorityMeta[priority].label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                  Points
                  <Input
                    type="number"
                    min={1}
                    max={13}
                    value={form.storyPoints}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        storyPoints: Number(event.target.value),
                      }))
                    }
                  />
                </label>
              </div>

              <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                Due date
                <Input
                  type="date"
                  value={form.dueDate}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      dueDate: event.target.value,
                    }))
                  }
                />
              </label>
            </form>

            <div className="mt-5 grid gap-3">
              <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                Search
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#7a8077]" />
                  <Input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="pl-9"
                    placeholder="Search title, assignee, label"
                  />
                </div>
              </label>

              <label className="grid gap-1 text-xs font-bold uppercase tracking-[0.12em] text-[#5f655f]">
                Priority filter
                <select
                  value={priorityFilter}
                  onChange={(event) =>
                    setPriorityFilter(event.target.value as Priority | "all")
                  }
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                >
                  <option value="all">All priorities</option>
                  {priorities.map((priority) => (
                    <option key={priority} value={priority}>
                      {priorityMeta[priority].label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </aside>

          <div className="min-w-0 overflow-x-auto pb-2">
            <div className="grid min-w-[1180px] grid-cols-5 gap-3">
              {columns.map((column) => {
                const ColumnIcon = column.icon
                const columnTickets = getColumnTickets(
                  filteredTickets,
                  column.id
                )

                return (
                  <section
                    key={column.id}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => {
                      if (draggingId) {
                        updateTicketStatus(draggingId, column.id)
                        setDraggingId(null)
                      }
                    }}
                    className="flex h-[calc(100dvh-220px)] min-h-[560px] flex-col rounded-lg border border-[#d8d0bd] bg-[#ebe4d3]/70"
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-[#d8d0bd] px-3 py-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <ColumnIcon className="size-4 text-[#29312d]" />
                          <h2 className="truncate text-sm font-black">
                            {column.title}
                          </h2>
                        </div>
                        <p className="mt-0.5 text-xs text-[#73796f]">
                          {column.hint}
                        </p>
                      </div>
                      <Badge variant="outline">{columnTickets.length}</Badge>
                    </div>

                    <div className="grid flex-1 content-start gap-3 overflow-y-auto p-3">
                      {columnTickets.map((ticket) => (
                        <TicketCard
                          key={ticket.id}
                          ticket={ticket}
                          isEditing={ticket.id === editingId}
                          canMoveLeft={statusIndex(ticket.status) > 0}
                          canMoveRight={
                            statusIndex(ticket.status) < columns.length - 1
                          }
                          onMove={(direction) =>
                            updateTicketStatus(
                              ticket.id,
                              moveStatus(ticket.status, direction)
                            )
                          }
                          onEdit={() => startEditing(ticket)}
                          onDelete={() => deleteTicket(ticket.id)}
                          onDragStart={() => setDraggingId(ticket.id)}
                          onDragEnd={() => setDraggingId(null)}
                        />
                      ))}

                      {columnTickets.length === 0 ? (
                        <div className="grid min-h-36 place-items-center rounded-lg border border-dashed border-[#c8bea8] bg-[#fffdf7]/45 px-3 text-center text-xs font-medium leading-5 text-[#7a8077]">
                          Drop or create a ticket here.
                        </div>
                      ) : null}
                    </div>
                  </section>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#d8d0bd] bg-[#fffdf7] px-3 py-2">
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#73796f]">
        {label}
      </p>
      <p className="mt-1 text-2xl font-black tabular-nums text-[#17201c]">
        {value}
      </p>
    </div>
  )
}

function TicketCard({
  ticket,
  isEditing,
  canMoveLeft,
  canMoveRight,
  onMove,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
}: {
  ticket: Ticket
  isEditing: boolean
  canMoveLeft: boolean
  canMoveRight: boolean
  onMove: (direction: -1 | 1) => void
  onEdit: () => void
  onDelete: () => void
  onDragStart: () => void
  onDragEnd: () => void
}) {
  const priority = priorityMeta[ticket.priority]

  return (
    <article
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={cn(
        "group rounded-lg border border-[#252b28] bg-[#fffdf7] p-3 shadow-[3px_3px_0_#252b28] transition-transform hover:-translate-y-0.5",
        isEditing && "ring-3 ring-[#f7c948]"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#4b5650]">
            {ticket.key}
          </p>
          <h3 className="mt-1 text-sm font-black leading-5">{ticket.title}</h3>
        </div>
        <Badge variant={priority.badge}>{priority.label}</Badge>
      </div>

      {ticket.description ? (
        <p className="mt-2 line-clamp-3 text-xs leading-5 text-[#626a63]">
          {ticket.description}
        </p>
      ) : null}

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge variant="secondary">{ticket.label}</Badge>
        <Badge variant="outline">{ticket.storyPoints} SP</Badge>
      </div>

      <div className="mt-3 grid gap-1.5 text-xs text-[#626a63]">
        <div className="flex items-center gap-1.5">
          <UserRound className="size-3.5" />
          <span className="truncate">{ticket.assignee}</span>
        </div>
        {ticket.dueDate ? (
          <div className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" />
            <span>{ticket.dueDate}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#e2dbc9] pt-3">
        <div className="flex gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon-xs"
            disabled={!canMoveLeft}
            onClick={() => onMove(-1)}
            aria-label={`${ticket.key} move left`}
          >
            <ArrowLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-xs"
            disabled={!canMoveRight}
            onClick={() => onMove(1)}
            aria-label={`${ticket.key} move right`}
          >
            <ArrowRight />
          </Button>
        </div>
        <div className="flex gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={onEdit}
            className="opacity-70 hover:bg-[#e7efe4] focus-visible:opacity-100 group-hover:opacity-100"
            aria-label={`${ticket.key} edit`}
          >
            <Pencil />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={onDelete}
            className={cn(
              "text-[#8c3a35] opacity-70 hover:bg-[#f1d9d5] hover:text-[#8c3a35]",
              "focus-visible:opacity-100 group-hover:opacity-100"
            )}
            aria-label={`${ticket.key} delete`}
          >
            <Trash2 />
          </Button>
        </div>
      </div>
    </article>
  )
}
