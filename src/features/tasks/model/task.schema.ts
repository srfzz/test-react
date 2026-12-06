import { z } from 'zod'
export const TASK_TITLE_MIN = 3
export const TASK_TITLE_MAX = 100
export const taskStatusSchema = z.enum(['todo', 'in-progress', 'done'])
export type TaskStatus = z.infer<typeof taskStatusSchema>
export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(TASK_TITLE_MIN, `Task title must be at least ${TASK_TITLE_MIN} characters long`)
    .max(TASK_TITLE_MAX, `Task title must be at most ${TASK_TITLE_MAX} characters long`),
  status: taskStatusSchema,
})
export type TaskFormValues = z.infer<typeof taskFormSchema>
