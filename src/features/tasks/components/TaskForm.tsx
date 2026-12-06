import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { taskFormSchema, type TaskFormValues } from '@/features/tasks/model/task.schema'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'

type TaskFormProps = {
  onSubmit: (values: TaskFormValues) => void
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: { title: '', status: 'todo' },
    mode: 'onTouched',
  })

  function submit(values: TaskFormValues) {
    onSubmit(values)
    reset()
  }

  return (
    <form
      className="mt-4 grid gap-3 sm:grid-cols-[1fr_10rem_auto]"
      noValidate
      onSubmit={handleSubmit(submit)}
    >
      <div className="grid gap-1.5">
        <Label htmlFor="task-title">Title</Label>
        <Input
          id="task-title"
          placeholder="What needs doing?"
          aria-invalid={errors.title ? true : undefined}
          {...register('title')}
        />
        {errors.title ? (
          <p role="alert" className="text-sm text-red-600">
            {errors.title.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="task-status">Status</Label>
        <select
          id="task-status"
          className="h-9 rounded-md border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
          {...register('status')}
        >
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="flex items-end">
        <Button type="submit" disabled={isSubmitting}>
          Add
        </Button>
      </div>
    </form>
  )
}