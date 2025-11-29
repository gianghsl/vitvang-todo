'use client';

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TodoForm } from './todo-form'
import { useTodoStore } from '@/stores/todo-store'
import { Plus, Calendar, Clock, DollarSign } from 'lucide-react'
import type { Todo } from '@/types/todo'
import { formatVND } from '@/lib/currency'
import { useUIStyle } from '@/contexts/ui-style-context'
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragStartEvent,
    type DragEndEvent,
    useDroppable,
} from '@dnd-kit/core'
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface KanbanColumnProps {
    title: string
    todos: Todo[]
    onEditTodo: (todo: Todo) => void
    onAddTodo: (completed: boolean) => void
    uiStyle: 'normal' | 'pixel'
}

function SortableTodoCard({ todo, onEdit, uiStyle }: { todo: Todo; onEdit: (todo: Todo) => void; uiStyle: 'normal' | 'pixel' }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: todo.id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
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
        })
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="mb-3"
        >
            <Card
                className={`cursor-move hover:shadow-lg transition-shadow ${todo.completed ? 'opacity-60' : ''} pixel-shadow-md`}
                uiStyle={uiStyle}
                {...attributes}
                {...listeners}
            >
                <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                        <h3 className={`font-semibold text-sm ${todo.completed ? 'line-through text-muted-foreground' : ''} ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {todo.title}
                        </h3>
                        <Badge className={`text-xs ${getPriorityColor(todo.priority)}`} uiStyle={uiStyle}>
                            {todo.priority.toUpperCase()}
                        </Badge>
                    </div>

                    {todo.description && (
                        <p className={`text-xs text-muted-foreground mb-2 ${todo.completed ? 'line-through' : ''} ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {todo.description}
                        </p>
                    )}

                    <div className="flex items-center justify-between">
                        <div className={`flex items-center space-x-2 text-xs text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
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
                                <div className="flex items-center space-x-1 text-[10px] text-muted-foreground">
                                    <DollarSign className="h-3 w-3" />
                                    <span>{formatVND(todo.cost)}</span>
                                </div>
                            )}
                        </div>

                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit(todo)}
                            className="h-6 w-6 p-0"
                            uiStyle={uiStyle}
                        >
                            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

function KanbanColumn({ title, todos, onEditTodo, onAddTodo, uiStyle, columnId }: KanbanColumnProps & { columnId: string }) {
    const { setNodeRef } = useDroppable({
        id: columnId,
    })

    return (
        <div ref={setNodeRef} className="flex-1 min-h-[600px]">
            <Card className="h-full pixel-shadow-md" uiStyle={uiStyle}>
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <CardTitle className={`text-lg font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`} uiStyle={uiStyle}>
                            {title}
                        </CardTitle>
                        <Badge variant="secondary" className="text-xs" uiStyle={uiStyle}>
                            {todos.length}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="pt-0">
                    <SortableContext items={todos.map(todo => todo.id)} strategy={verticalListSortingStrategy}>
                        <div className="space-y-3">
                            {todos.map((todo) => (
                                <SortableTodoCard
                                    key={todo.id}
                                    todo={todo}
                                    onEdit={onEditTodo}
                                    uiStyle={uiStyle}
                                />
                            ))}
                        </div>
                    </SortableContext>

                    <Button
                        variant="outline"
                        className="w-full mt-4 border-dashed"
                        onClick={() => onAddTodo(columnId === 'completed')}
                        uiStyle={uiStyle}
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Task
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

export function KanbanBoard() {
    const { uiStyle } = useUIStyle()
    const { todos, reorderTodos, updateTodo } = useTodoStore()
    const [editingTodo, setEditingTodo] = useState<Todo | undefined>()
    const [showForm, setShowForm] = useState(false)
    const [defaultCompleted, setDefaultCompleted] = useState(false)
    const [activeId, setActiveId] = useState<string | null>(null)

    const pendingTodos = todos.filter(todo => !todo.completed).sort((a, b) => a.position - b.position)
    const completedTodos = todos.filter(todo => todo.completed).sort((a, b) => a.position - b.position)

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string)
    }

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event
        if (!over) {
            setActiveId(null)
            return
        }

        const activeTodo = todos.find(todo => todo.id === active.id)
        if (!activeTodo) {
            setActiveId(null)
            return
        }

        // Determine if we're over a column
        const overId = over.id as string
        const isOverColumn = overId === 'pending' || overId === 'completed'

        if (isOverColumn) {
            const newCompleted = overId === 'completed'

            // Persist status change if changed
            if (activeTodo.completed !== newCompleted) {
                updateTodo(activeTodo.id, { completed: newCompleted })
            }

            // Create a new array with updated todos
            let updatedTodos = [...todos]

            // Update the completed status of the dragged todo
            updatedTodos = updatedTodos.map(todo =>
                todo.id === active.id
                    ? { ...todo, completed: newCompleted, updatedAt: new Date().toISOString() }
                    : todo
            )

            // Get todos in the target column
            const targetColumnTodos = updatedTodos
                .filter(todo => todo.completed === newCompleted)
                .sort((a, b) => a.position - b.position)

            // Find the position where the dragged todo should be inserted
            const draggedIndex = targetColumnTodos.findIndex(todo => todo.id === active.id)
            const draggedTodo = targetColumnTodos[draggedIndex]

            // Remove the dragged todo from its current position
            targetColumnTodos.splice(draggedIndex, 1)

            // Add it to the end of the column
            targetColumnTodos.push(draggedTodo)

            // Update positions for all todos in the target column
            targetColumnTodos.forEach((todo, index) => {
                const position = index * 1000 // Use multiples of 1000 to leave room for insertions
                const todoIndex = updatedTodos.findIndex(t => t.id === todo.id)
                if (todoIndex !== -1) {
                    updatedTodos[todoIndex] = { ...updatedTodos[todoIndex], position }
                }
            })

            // Update the store with the new order
            reorderTodos(updatedTodos)
        } else {
            // Handle reordering within the same column
            const activeIndex = todos.findIndex(todo => todo.id === active.id)
            const overIndex = todos.findIndex(todo => todo.id === over.id)

            if (activeIndex !== -1 && overIndex !== -1) {
                const activeTodo = todos[activeIndex]
                const overTodo = todos[overIndex]

                // Only reorder if both todos are in the same column
                if (activeTodo.completed === overTodo.completed) {
                    const updatedTodos = [...todos]

                    // Remove the active todo from its current position
                    updatedTodos.splice(activeIndex, 1)

                    // Insert it at the new position
                    const insertIndex = activeIndex < overIndex ? overIndex - 1 : overIndex
                    updatedTodos.splice(insertIndex, 0, activeTodo)

                    // Update positions for all todos in the affected column
                    const columnTodos = updatedTodos.filter(todo => todo.completed === activeTodo.completed)
                    columnTodos.forEach((todo, index) => {
                        const position = index * 1000
                        const todoIndex = updatedTodos.findIndex(t => t.id === todo.id)
                        if (todoIndex !== -1) {
                            updatedTodos[todoIndex] = { ...updatedTodos[todoIndex], position }
                        }
                    })

                    // Update the store with the new order
                    reorderTodos(updatedTodos)
                }
            }
        }

        setActiveId(null)
    }

    const handleEditTodo = (todo: Todo) => {
        setEditingTodo(todo)
    }

    const handleAddTodo = (completed: boolean) => {
        setDefaultCompleted(completed)
        setShowForm(true)
    }

    const handleCloseForm = () => {
        setEditingTodo(undefined)
        setShowForm(false)
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className={`text-3xl font-bold tracking-tight ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        KANBAN BOARD
                    </h1>
                    <p className={`text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        Drag and drop tasks to organize your work
                    </p>
                </div>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className="flex gap-6 overflow-x-auto pb-4">
                    <KanbanColumn
                        title="TO DO"
                        todos={pendingTodos}
                        onEditTodo={handleEditTodo}
                        onAddTodo={handleAddTodo}
                        uiStyle={uiStyle}
                        columnId="pending"
                    />
                    <KanbanColumn
                        title="DONE"
                        todos={completedTodos}
                        onEditTodo={handleEditTodo}
                        onAddTodo={handleAddTodo}
                        uiStyle={uiStyle}
                        columnId="completed"
                    />
                </div>

                <DragOverlay>
                    {activeId ? (
                        <Card className="cursor-move opacity-90 pixel-shadow-md" uiStyle={uiStyle}>
                            <CardContent className="p-4">
                                <h3 className={`font-semibold text-sm ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                    {todos.find(todo => todo.id === activeId)?.title}
                                </h3>
                            </CardContent>
                        </Card>
                    ) : null}
                </DragOverlay>
            </DndContext>

            {editingTodo && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <TodoForm
                        todo={editingTodo}
                        onClose={handleCloseForm}
                    />
                </div>
            )}

            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <TodoForm
                        onClose={handleCloseForm}
                        defaultCompleted={defaultCompleted}
                    />
                </div>
            )}
        </div>
    )
}