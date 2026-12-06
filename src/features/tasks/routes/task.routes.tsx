import type { RouteObject } from 'react-router'
import { TaskPage } from '@/features/tasks/routes/TaskPage'
export const taskRoutes: RouteObject[] = [
  {
    path: '/tasks',
    element: <TaskPage />,
  },
]
