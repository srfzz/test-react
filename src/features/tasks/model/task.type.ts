import type { TaskStatus } from './task.schema'
export type { TaskStatus }
export type Task = {
  id: string
  title: string
  status: TaskStatus
  createdAt: string
}
