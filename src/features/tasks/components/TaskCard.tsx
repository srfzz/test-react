import { Badge } from '@/shared/components/ui/badge'
import type { Task } from '../model/task.type'
import { Card, CardContent } from '@/shared/components/ui/card'

type TaskCardProps = {
  task: Task
  onDelete: (id: Task['id']) => void
}
export  function TaskCard({ task, onDelete }: TaskCardProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4 py-3">
        <div>
          <h3 className="text-lg font-semibold">{task.title}</h3>
          <Badge variant="secondary">{task.status}</Badge>
        </div>
        <Badge variant="destructive" onClick={() => onDelete(task.id)}>
          Delete
        </Badge>
      </CardContent>
    </Card>
  )
}
