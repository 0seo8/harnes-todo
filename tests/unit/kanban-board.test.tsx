import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { KanbanBoard } from "@/components/todo/kanban-board"

const STORAGE_KEY = "harness.todo.kanban.v1"

type StoredTicket = {
  key: string
  title: string
  description: string
  assignee: string
  label: string
  priority: string
  status: string
  dueDate: string
  storyPoints: number
}

function readStoredTickets() {
  const raw = window.localStorage.getItem(STORAGE_KEY)

  if (!raw) {
    throw new Error("Kanban board was not persisted")
  }

  return JSON.parse(raw).tickets as StoredTicket[]
}

function fillTicketForm({
  title,
  description = "Covers the important path",
  assignee = "Ada",
  label = "Feature",
  points = "5",
}: {
  title: string
  description?: string
  assignee?: string
  label?: string
  points?: string
}) {
  fireEvent.change(screen.getByLabelText("Title"), {
    target: { value: title },
  })
  fireEvent.change(screen.getByLabelText("Description"), {
    target: { value: description },
  })
  fireEvent.change(screen.getByLabelText("Assignee"), {
    target: { value: assignee },
  })
  fireEvent.change(screen.getByLabelText("Label"), {
    target: { value: label },
  })
  fireEvent.change(screen.getByLabelText("Points"), {
    target: { value: points },
  })
}

function seedStoredBoard(ticket: Partial<StoredTicket>) {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      version: 1,
      tickets: [
        {
          id: "stored-1",
          key: "TODO-210",
          title: "Stored local task",
          description: "Loaded from localStorage",
          assignee: "Grace",
          label: "Storage",
          priority: "high",
          status: "review",
          dueDate: "2026-05-02",
          storyPoints: 8,
          createdAt: "2026-04-26T10:00:00.000Z",
          updatedAt: "2026-04-26T10:00:00.000Z",
          ...ticket,
        },
      ],
    })
  )
}

afterEach(() => {
  cleanup()
  window.localStorage.clear()
})

describe("칸반보드 localStorage CRUD", () => {
  it("티켓을 생성하면 localStorage에 새 티켓을 저장한다", async () => {
    render(<KanbanBoard />)

    fillTicketForm({ title: "Ship invoice export" })
    fireEvent.click(screen.getByLabelText("Create ticket"))

    expect(await screen.findByText("Ship invoice export")).toBeTruthy()

    await waitFor(() => {
      const created = readStoredTickets().find(
        (ticket) => ticket.title === "Ship invoice export"
      )

      expect(created).toMatchObject({
        key: "TODO-104",
        description: "Covers the important path",
        assignee: "Ada",
        label: "Feature",
        priority: "medium",
        status: "backlog",
        storyPoints: 5,
      })
    })
  })

  it("기존 티켓을 수정하면 localStorage에 변경된 필드를 저장한다", async () => {
    seedStoredBoard({ title: "Draft customer note", key: "TODO-210" })
    render(<KanbanBoard />)

    fireEvent.click(screen.getByLabelText("TODO-210 edit"))
    fireEvent.change(screen.getByLabelText("Title"), {
      target: { value: "Publish customer note" },
    })
    fireEvent.change(screen.getByLabelText("Assignee"), {
      target: { value: "Lin" },
    })
    fireEvent.click(screen.getByLabelText("Save ticket"))

    expect(await screen.findByText("Publish customer note")).toBeTruthy()

    await waitFor(() => {
      const [updated] = readStoredTickets()

      expect(updated).toMatchObject({
        key: "TODO-210",
        title: "Publish customer note",
        assignee: "Lin",
        status: "review",
      })
    })
  })

  it("티켓을 다음 컬럼으로 이동하면 localStorage에 새 상태를 저장한다", async () => {
    seedStoredBoard({
      key: "TODO-220",
      title: "Move through workflow",
      status: "backlog",
    })
    render(<KanbanBoard />)

    fireEvent.click(screen.getByLabelText("TODO-220 move right"))

    await waitFor(() => {
      const [moved] = readStoredTickets()

      expect(moved).toMatchObject({
        key: "TODO-220",
        status: "selected",
      })
    })
  })

  it("티켓을 삭제하면 화면과 localStorage에서 해당 티켓을 제거한다", async () => {
    seedStoredBoard({ key: "TODO-230", title: "Remove stale card" })
    render(<KanbanBoard />)

    expect(screen.getByText("Remove stale card")).toBeTruthy()

    fireEvent.click(screen.getByLabelText("TODO-230 delete"))

    await waitFor(() => {
      expect(screen.queryByText("Remove stale card")).toBeNull()
      expect(readStoredTickets()).toHaveLength(0)
    })
  })

  it("보드를 렌더링하면 localStorage에 저장된 티켓을 복원한다", () => {
    seedStoredBoard({
      key: "TODO-240",
      title: "Restore browser board",
      status: "done",
    })

    render(<KanbanBoard />)

    expect(screen.getByText("Restore browser board")).toBeTruthy()
    expect(screen.getByText("TODO-240")).toBeTruthy()
    expect(screen.getByText("Grace")).toBeTruthy()
  })
})
