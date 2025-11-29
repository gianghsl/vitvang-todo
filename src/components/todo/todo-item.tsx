'use client';

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { useTodoStore } from '@/stores/todo-store'
import { Trash2, Edit, Calendar, Clock, DollarSign } from 'lucide-react'
import type { Todo } from '@/types/todo'
import { useUIStyle } from '@/contexts/ui-style-context'
import { formatVND } from '@/lib/currency'

interface TodoItemProps {
    todo: Todo
    onEdit?: (todo: Todo) => void
}

export function TodoItem({ todo, onEdit }: TodoItemProps) {
    const { toggleTodo, deleteTodo } = useTodoStore()
    const { uiStyle } = useUIStyle()

    const handleToggle = () => {
        toggleTodo(todo.id)
    }

    const handleDelete = () => {
        deleteTodo(todo.id)
    }

    const handleEdit = () => {
        if (onEdit) {
            onEdit(todo)
        }
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high':
                return 'bg-red-500 text-white'
            case 'medium':
                return 'bg-yellow-500 text-white'
            case 'low':
                return 'bg-green-500 text-white'
            default:
                return 'bg-gray-500 text-white'
        }
    }

    const formatDate = (dateString?: string) => {
        if (!dateString) return null
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        })
    }

    return (
        <Card className={`pixel-shadow-md mb-3 ${todo.completed ? 'opacity-60' : ''}`} uiStyle={uiStyle}>
            <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                    <Checkbox
                        checked={todo.completed}
                        onCheckedChange={handleToggle}
                        className="mt-1"
                        uiStyle={uiStyle}
                    />

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className={`font-semibold truncate ${todo.completed ? 'line-through text-muted-foreground' : ''} ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {todo.title}
                            </h3>
                            <div className="flex items-center space-x-2 ml-2">
                                <Badge className={`text-xs ${getPriorityColor(todo.priority)}`} uiStyle={uiStyle}>
                                    {todo.priority.toUpperCase()}
                                </Badge>
                            </div>
                        </div>

                        {todo.description && (
                            <p className={`text-sm text-muted-foreground mb-2 ${todo.completed ? 'line-through' : ''} ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {todo.description}
                            </p>
                        )}

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {todo.dueDate && (
                                    <div className="flex items-center space-x-1">
                                        <Calendar className="h-3 w-3" />
                                        <span>{formatDate(todo.dueDate)}</span>
                                    </div>
                                )}
                                {todo.time && (
                                    <div className="flex items-center space-x-1">
                                        <Clock className="h-3 w-3" />
                                        <span>{todo.time}</span>
                                    </div>
                                )}
                                {todo.cost !== undefined && (
                                    <div className="flex items-center space-x-1">
                                        <DollarSign className="h-3 w-3" />
                                        <span>{formatVND(todo.cost)}</span>
                                    </div>
                                )}
                                <div className="hidden sm:block">
                                    Created: {formatDate(todo.createdAt)}
                                </div>
                            </div>

                            <div className="flex items-center space-x-1 self-end sm:self-auto">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleEdit}
                                    className="h-8 w-8 p-0"
                                    uiStyle={uiStyle}
                                >
                                    <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleDelete}
                                    className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                                    uiStyle={uiStyle}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}