import type {RouteObject} from 'react-router'
import TaskPage from './TaskPage'
export const taskRoutes: RouteObject[] =[
    {
        path: '/tasks',element: <TaskPage />
    }
]