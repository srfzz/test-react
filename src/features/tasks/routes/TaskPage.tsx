import { useState } from 'react'
import { TaskCard } from '@/features/tasks/components/TaskCard'
import { TaskForm } from '@/features/tasks/components/TaskForm'
import type { TaskFormValues } from '@/features/tasks/model/task.schema'
import type { Task } from '@/features/tasks/model/task.type'
import { generateId } from '@/shared/lib/id'

const initialTasks: Task[] = [
  { id: '1', title: 'Learn React fundamentals', status: 'done', createdAt: '2026-12-01T09:00:00.000Z' },
  {
    id: '2',
    title: 'Build the tasks feature',
    status: 'in-progress',
    createdAt: '2026-12-02T09:00:00.000Z',
  },
]

export function TaskPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  function handleCreate(values: TaskFormValues) {
    const newTask: Task = {
      id: generateId(),
      title: values.title,
      status: values.status,
      createdAt: new Date().toISOString(),
    }

    setTasks((currentTasks) => [newTask, ...currentTasks])
  }

  function handleDelete(id: Task['id']) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  return (
    <section className="mx-auto w-full max-w-2xl">
      <h1 className="text-2xl font-bold">Tasks</h1>

      <TaskForm onSubmit={handleCreate} />

      {tasks.length === 0 ? (
        <p className="mt-6 text-muted-foreground">No tasks yet. Add your first one.</p>
      ) : (
        <ul className="mt-6 grid gap-2">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={handleDelete} />
          ))}
        </ul>
      )}
    </section>
  )
}