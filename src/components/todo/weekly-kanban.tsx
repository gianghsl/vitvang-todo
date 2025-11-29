'use client';

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TodoForm } from './todo-form'
import { useTodoStore } from '@/stores/todo-store'
import { Plus, ChevronLeft, ChevronRight, Clock, DollarSign } from 'lucide-react'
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
    type DragOverEvent,
} from '@dnd-kit/core'
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
    useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { format, startOfWeek, endOfWeek, eachDayOfInterval, addWeeks, subWeeks, isSameDay, isToday, parseISO } from 'date-fns'

interface WeeklyColumnProps {
    date: Date
    todos: Todo[]
    onEditTodo: (todo: Todo) => void
    onAddTodo: (date: Date) => void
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

    const formatTime = (dateString?: string) => {
        if (!dateString) return ''
        try {
            const date = parseISO(dateString)
            return format(date, 'h:mm a')
        } catch {
            return ''
        }
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="mb-2"
        >
            <Card
                className={`cursor-move hover:shadow-md transition-shadow ${todo.completed ? 'opacity-60' : ''} pixel-shadow-sm`}
                uiStyle={uiStyle}
                {...attributes}
                {...listeners}
            >
                <CardContent className="p-3">
                    <div className="flex items-start justify-between mb-1">
                        <h3 className={`font-medium text-xs ${todo.completed ? 'line-through text-muted-foreground' : ''} ${uiStyle === 'pixel' ? 'pixel-font' : ''} line-clamp-2`}>
                            {todo.title}
                        </h3>
                        <Badge className={`text-xs ${getPriorityColor(todo.priority)} ml-1 flex-shrink-0`} uiStyle={uiStyle}>
                            {todo.priority.charAt(0).toUpperCase()}
                        </Badge>
                    </div>

                    {todo.description && (
                        <p className={`text-xs text-muted-foreground mb-1 ${todo.completed ? 'line-through' : ''} ${uiStyle === 'pixel' ? 'pixel-font' : ''} line-clamp-2`}>
                            {todo.description}
                        </p>
                    )}

                    <div className="flex items-center justify-between">
                        <div className={`flex items-center space-x-1 text-xs text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {todo.dueDate && (
                                <div className="flex items-center space-x-1">
                                    <Clock className="h-3 w-3" />
                                    <span>{formatTime(todo.dueDate)}</span>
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
                            className="h-6 w-6 p-0 flex-shrink-0"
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

function WeeklyColumn({ date, todos, onEditTodo, onAddTodo, uiStyle }: WeeklyColumnProps) {
    const dayTodos = todos
        .filter(todo => {
            if (!todo.dueDate) return false
            return isSameDay(parseISO(todo.dueDate), date)
        })
        .sort((a, b) => a.position - b.position)

    const isTodayColumn = isToday(date)
    const dayName = format(date, 'EEE')
    const dayNumber = format(date, 'd')

    return (
        <Card className={`flex-1 min-h-[500px] max-h-[600px] flex flex-col pixel-shadow-md ${isTodayColumn ? 'ring-2 ring-primary/20' : ''}`} uiStyle={uiStyle}>
            <CardHeader className="pb-3 flex-shrink-0">
                <div className="flex items-center justify-between">
                    <div className="text-center flex-1">
                        <div className={`text-lg font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''} ${isTodayColumn ? 'text-primary' : ''}`}>
                            {dayName}
                        </div>
                        <div className={`text-2xl font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''} ${isTodayColumn ? 'text-primary' : ''}`}>
                            {dayNumber}
                        </div>
                    </div>
                    <Badge variant="secondary" className="text-xs" uiStyle={uiStyle}>
                        {dayTodos.length}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="pt-0 flex-1 overflow-hidden flex flex-col">
                <div className="flex-1 overflow-y-auto">
                    <SortableContext items={dayTodos.map(todo => todo.id)} strategy={verticalListSortingStrategy}>
                        <div className="space-y-2">
                            {dayTodos.map((todo) => (
                                <SortableTodoCard
                                    key={todo.id}
                                    todo={todo}
                                    onEdit={onEditTodo}
                                    uiStyle={uiStyle}
                                />
                            ))}
                        </div>
                    </SortableContext>
                </div>

                <Button
                    variant="outline"
                    className="w-full mt-3 border-dashed flex-shrink-0"
                    onClick={() => onAddTodo(date)}
                    uiStyle={uiStyle}
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add
                </Button>
            </CardContent>
        </Card>
    )
}

export function WeeklyKanban() {
    const { uiStyle } = useUIStyle()
    const { todos, updateTodo } = useTodoStore()
    const [currentWeek, setCurrentWeek] = useState(new Date())
    const [editingTodo, setEditingTodo] = useState<Todo | undefined>()
    const [showForm, setShowForm] = useState(false)
    const [selectedDate, setSelectedDate] = useState<Date | null>(null)
    const [activeId, setActiveId] = useState<string | null>(null)

    const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 }) // Start week on Monday
    const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 1 })
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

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

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event
        if (!over) return

        const activeTodo = todos.find(todo => todo.id === active.id)
        if (!activeTodo) return

        // Check if we're over a date column
        const overId = over.id as string
        const dateColumn = weekDays.find(day => format(day, 'yyyy-MM-dd') === overId)

        if (dateColumn) {
            const newDueDate = format(dateColumn, 'yyyy-MM-dd')
            if (activeTodo.dueDate !== newDueDate) {
                updateTodo(activeTodo.id, { dueDate: newDueDate })
            }
        }
    }

    const handleDragEnd = () => {
        setActiveId(null)
    }

    const handlePreviousWeek = () => {
        setCurrentWeek(subWeeks(currentWeek, 1))
    }

    const handleNextWeek = () => {
        setCurrentWeek(addWeeks(currentWeek, 1))
    }

    const handleEditTodo = (todo: Todo) => {
        setEditingTodo(todo)
    }

    const handleAddTodo = (date: Date) => {
        setSelectedDate(date)
        setShowForm(true)
    }

    const handleCloseForm = () => {
        setEditingTodo(undefined)
        setShowForm(false)
        setSelectedDate(null)
    }

    const weekRange = `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d, yyyy')}`

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className={`text-3xl font-bold tracking-tight ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        WEEKLY KANBAN
                    </h1>
                    <p className={`text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        Drag and drop tasks to organize your week
                    </p>
                </div>
                <div className="flex items-center space-x-2 self-start sm:self-auto">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePreviousWeek}
                        uiStyle={uiStyle}
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className={`px-4 py-2 border border-border rounded-md ${uiStyle === 'pixel' ? 'pixel-corners pixel-font' : ''}`}>
                        {weekRange}
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleNextWeek}
                        uiStyle={uiStyle}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                <div className="flex gap-4 overflow-x-auto pb-4">
                    {weekDays.map((date) => (
                        <div
                            key={date.toISOString()}
                            id={format(date, 'yyyy-MM-dd')}
                            className="flex-1 min-w-[200px] max-w-[250px]"
                        >
                            <WeeklyColumn
                                date={date}
                                todos={todos}
                                onEditTodo={handleEditTodo}
                                onAddTodo={handleAddTodo}
                                uiStyle={uiStyle}
                            />
                        </div>
                    ))}
                </div>

                <DragOverlay>
                    {activeId ? (
                        <Card className="cursor-move opacity-90 pixel-shadow-md" uiStyle={uiStyle}>
                            <CardContent className="p-3">
                                <h3 className={`font-medium text-xs ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                    {todos.find(todo => todo.id === activeId)?.title}
                                </h3>
                            </CardContent>
                        </Card>
                    ) : null}
                </DragOverlay>
            </DndContext>

            {/* Week Summary */}
            <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                <CardHeader>
                    <CardTitle className={`text-lg font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`} uiStyle={uiStyle}>
                        Week Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                            <div className={`text-2xl font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {todos.filter(todo => {
                                    if (!todo.dueDate) return false
                                    const todoDate = parseISO(todo.dueDate)
                                    return todoDate >= weekStart && todoDate <= weekEnd
                                }).length}
                            </div>
                            <div className={`text-sm text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                Total Tasks
                            </div>
                        </div>
                        <div className="text-center">
                            <div className={`text-2xl font-bold text-green-600 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {todos.filter(todo => {
                                    if (!todo.dueDate || !todo.completed) return false
                                    const todoDate = parseISO(todo.dueDate)
                                    return todoDate >= weekStart && todoDate <= weekEnd
                                }).length}
                            </div>
                            <div className={`text-sm text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                Completed
                            </div>
                        </div>
                        <div className="text-center">
                            <div className={`text-2xl font-bold text-red-600 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {todos.filter(todo => {
                                    if (!todo.dueDate || todo.completed) return false
                                    const todoDate = parseISO(todo.dueDate)
                                    return todoDate >= weekStart && todoDate <= weekEnd && todo.priority === 'high'
                                }).length}
                            </div>
                            <div className={`text-sm text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                High Priority
                            </div>
                        </div>
                        <div className="text-center">
                            <div className={`text-2xl font-bold text-yellow-600 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {todos.filter(todo => {
                                    if (!todo.dueDate || todo.completed) return false
                                    const todoDate = parseISO(todo.dueDate)
                                    return todoDate >= weekStart && todoDate <= weekEnd
                                }).length}
                            </div>
                            <div className={`text-sm text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                Pending
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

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
                        todo={undefined}
                        onClose={handleCloseForm}
                        defaultDueDate={selectedDate ? format(selectedDate, 'yyyy-MM-dd') : undefined}
                    />
                </div>
            )}
        </div>
    )
}