'use client';

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TodoForm } from './todo-form'
import { useTodoStore } from '@/stores/todo-store'
import { useUIStyle } from '@/contexts/ui-style-context'
import { useIsMobile } from '@/hooks/use-mobile'
import {
    Plus,
    ChevronLeft,
    ChevronRight,
    Calendar,
    Clock,
    CheckCircle,
    AlertCircle,
    Filter,
    BarChart3,
    Target,
    TrendingUp,
    CalendarDays,
    CalendarRange,
    Calendar as CalendarIcon,
    DollarSign
} from 'lucide-react'
import type { Todo } from '@/types/todo'
import { formatVND } from '@/lib/currency'
import {
    format,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths,
    startOfWeek,
    endOfWeek,
    addWeeks,
    subWeeks,
    startOfDay,
    addDays,
    subDays,
    isToday,
    isPast,
    isFuture,
    setHours,
    isWithinInterval
} from 'date-fns'

// Type definitions for the enhanced calendar
type CalendarView = 'month' | 'week' | 'day'
type TaskFilter = 'all' | 'today' | 'upcoming' | 'overdue' | 'completed'

interface CalendarSidebarProps {
    todos: Todo[]
    activeFilter: TaskFilter
    onFilterChange: (filter: TaskFilter) => void
    uiStyle: 'normal' | 'pixel'
    onAddTask: () => void
}

interface CalendarStatsProps {
    todos: Todo[]
    uiStyle: 'normal' | 'pixel'
}

interface TaskCardProps {
    todo: Todo
    onClick: (e: React.MouseEvent) => void
    onDragStart?: (e: React.DragEvent) => void
    uiStyle: 'normal' | 'pixel'
    compact?: boolean
}

interface CalendarDayProps {
    date: Date
    currentMonth: Date
    todos: Todo[]
    onEditTodo: (todo: Todo) => void
    onAddTodo: (date: Date) => void
    onDrop?: (e: React.DragEvent, date: Date) => void
    onDragOver?: (e: React.DragEvent) => void
    uiStyle: 'normal' | 'pixel'
    viewMode: CalendarView
    isMobile?: boolean
    isSelected?: boolean
    onSelectDate?: (date: Date) => void
}

interface WeekViewProps {
    currentDate: Date
    todos: Todo[]
    onEditTodo: (todo: Todo) => void
    onAddTodo: (date: Date) => void
    onDrop?: (e: React.DragEvent, date: Date) => void
    onDragOver?: (e: React.DragEvent) => void
    uiStyle: 'normal' | 'pixel'
}

interface DayViewProps {
    currentDate: Date
    todos: Todo[]
    onEditTodo: (todo: Todo) => void
    onAddTodo: (date: Date) => void
    onDrop?: (e: React.DragEvent, date: Date) => void
    onDragOver?: (e: React.DragEvent) => void
    uiStyle: 'normal' | 'pixel'
}

// Helper functions
const getPriorityColor = (priority: string, completed: boolean) => {
    if (completed) return 'bg-gray-400 text-white'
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

const getPriorityBorderColor = (priority: string) => {
    switch (priority) {
        case 'high':
            return 'border-l-red-500'
        case 'medium':
            return 'border-l-yellow-500'
        case 'low':
            return 'border-l-green-500'
        default:
            return 'border-l-gray-500'
    }
}

const getTaskStatusColor = (todo: Todo) => {
    if (todo.completed) return 'bg-green-100 text-green-800 border-green-200'
    if (todo.dueDate && isPast(new Date(todo.dueDate)) && !isToday(new Date(todo.dueDate))) {
        return 'bg-red-100 text-red-800 border-red-200'
    }
    if (todo.dueDate && isToday(new Date(todo.dueDate))) {
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }
    return 'bg-blue-100 text-blue-800 border-blue-200'
}

// Calendar Stats Component
function CalendarStats({ todos, uiStyle }: CalendarStatsProps) {
    const stats = useMemo(() => {
        const total = todos.length
        const completed = todos.filter(t => t.completed).length
        const pending = total - completed
        const highPriority = todos.filter(t => t.priority === 'high' && !t.completed).length
        const today = todos.filter(t => t.dueDate && isToday(new Date(t.dueDate))).length
        const overdue = todos.filter(t =>
            t.dueDate && isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate)) && !t.completed
        ).length
        const thisWeek = todos.filter(t => {
            if (!t.dueDate) return false
            const now = new Date()
            const weekStart = startOfWeek(now)
            const weekEnd = endOfWeek(now)
            return isWithinInterval(new Date(t.dueDate), { start: weekStart, end: weekEnd })
        }).length

        return {
            total,
            completed,
            pending,
            highPriority,
            today,
            overdue,
            thisWeek,
            completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
        }
    }, [todos])

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className={`text-sm font-semibold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                    QUICK STATS
                </h3>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center justify-between">
                        <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <span className={`text-xs font-medium text-blue-600 dark:text-blue-400 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {stats.completionRate}%
                        </span>
                    </div>
                    <p className={`text-lg font-bold text-blue-900 dark:text-blue-100 mt-1 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        {stats.completed}/{stats.total}
                    </p>
                    <p className={`text-xs text-blue-700 dark:text-blue-300 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        Completed
                    </p>
                </div>

                <div className="bg-red-50 dark:bg-red-950 p-3 rounded-lg border border-red-200 dark:border-red-800">
                    <div className="flex items-center justify-between">
                        <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                        <span className={`text-xs font-medium text-red-600 dark:text-red-400 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {stats.highPriority}
                        </span>
                    </div>
                    <p className={`text-lg font-bold text-red-900 dark:text-red-100 mt-1 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        High Priority
                    </p>
                    <p className={`text-xs text-red-700 dark:text-red-300 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        Pending
                    </p>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-950 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-center justify-between">
                        <CalendarDays className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                        <span className={`text-xs font-medium text-yellow-600 dark:text-yellow-400 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {stats.today}
                        </span>
                    </div>
                    <p className={`text-lg font-bold text-yellow-900 dark:text-yellow-100 mt-1 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        Today
                    </p>
                    <p className={`text-xs text-yellow-700 dark:text-yellow-300 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        Tasks
                    </p>
                </div>

                <div className="bg-green-50 dark:bg-green-950 p-3 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center justify-between">
                        <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className={`text-xs font-medium text-green-600 dark:text-green-400 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {stats.thisWeek}
                        </span>
                    </div>
                    <p className={`text-lg font-bold text-green-900 dark:text-green-100 mt-1 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        This Week
                    </p>
                    <p className={`text-xs text-green-700 dark:text-green-300 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        Tasks
                    </p>
                </div>
            </div>
        </div>
    )
}

// Calendar Sidebar Component
function CalendarSidebar({ todos, activeFilter, onFilterChange, uiStyle, onAddTask }: CalendarSidebarProps) {
    const filterOptions = [
        { value: 'all', label: 'All Tasks', icon: Filter, count: todos.length },
        { value: 'today', label: 'Today', icon: Calendar, count: todos.filter(t => t.dueDate && isToday(new Date(t.dueDate))).length },
        { value: 'upcoming', label: 'Upcoming', icon: Clock, count: todos.filter(t => t.dueDate && isFuture(new Date(t.dueDate)) && !t.completed).length },
        { value: 'overdue', label: 'Overdue', icon: AlertCircle, count: todos.filter(t => t.dueDate && isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate)) && !t.completed).length },
        { value: 'completed', label: 'Completed', icon: CheckCircle, count: todos.filter(t => t.completed).length }
    ]

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-semibold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        FILTERS
                    </h3>
                    <Filter className="h-4 w-4 text-muted-foreground" />
                </div>

                <div className="space-y-2">
                    {filterOptions.map((option) => {
                        const Icon = option.icon
                        return (
                            <button
                                key={option.value}
                                onClick={() => onFilterChange(option.value as TaskFilter)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${activeFilter === option.value
                                    ? 'bg-primary text-primary-foreground border-primary'
                                    : 'bg-background hover:bg-muted border-border'
                                    } ${uiStyle === 'pixel' ? 'pixel-corners' : ''}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <Icon className="h-4 w-4" />
                                    <span className={`text-sm font-medium ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                        {option.label}
                                    </span>
                                </div>
                                <Badge variant={activeFilter === option.value ? 'secondary' : 'outline'} className="text-xs">
                                    {option.count}
                                </Badge>
                            </button>
                        )
                    })}
                </div>
            </div>

            <CalendarStats todos={todos} uiStyle={uiStyle} />

            <Button
                onClick={onAddTask}
                className="w-full"
                uiStyle={uiStyle}
            >
                <Plus className="mr-2 h-4 w-4" />
                Add New Task
            </Button>
        </div>
    )
}

// Task Card Component
function TaskCard({ todo, onClick, onDragStart, uiStyle, compact = false }: TaskCardProps) {
    const { toggleTodo } = useTodoStore()

    const handleDragStart = (e: React.DragEvent) => {
        if (onDragStart) {
            onDragStart(e)
        }
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('todoId', todo.id)
    }

    return (
        <div
            className={`p-2 rounded-lg border cursor-pointer transition-all hover:shadow-md ${getTaskStatusColor(todo)
                } ${getPriorityBorderColor(todo.priority)} border-l-4 ${compact ? 'mb-1' : 'mb-2'
                } ${uiStyle === 'pixel' ? 'pixel-corners-sm' : ''}`}
            onClick={onClick}
            draggable
            onDragStart={handleDragStart}
        >
            <div className="flex items-start gap-2">
                <div className="mt-1" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                        checked={todo.completed}
                        onCheckedChange={() => toggleTodo(todo.id)}
                        uiStyle={uiStyle}
                        className="h-4 w-4 bg-background"
                    />
                </div>
                <div className="flex-1 min-w-0">
                    <h4 className={`text-sm font-medium truncate ${uiStyle === 'pixel' ? 'pixel-font' : ''} ${todo.completed ? 'line-through opacity-70' : ''}`}>
                        {todo.title}
                    </h4>
                    {!compact && todo.description && (
                        <p className={`text-xs mt-1 line-clamp-2 opacity-80 ${todo.completed ? 'line-through' : ''}`}>
                            {todo.description}
                        </p>
                    )}
                    <div className="flex items-center space-x-2 mt-1">
                        <Badge className={`text-xs ${getPriorityColor(todo.priority, todo.completed)}`}>
                            {todo.priority.toUpperCase()}
                        </Badge>
                        {todo.dueDate && (
                            <span className="text-xs opacity-80">
                                {format(new Date(todo.dueDate), 'MMM d')}
                            </span>
                        )}
                        {todo.time && (
                            <div className="flex items-center space-x-0.5 text-xs opacity-80">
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
                </div>
            </div>
        </div>
    )
}

// Calendar Day Component
function CalendarDay({ date, currentMonth, todos, onEditTodo, onAddTodo, onDrop, onDragOver, uiStyle, viewMode, isMobile, isSelected, onSelectDate }: CalendarDayProps) {
    const dayTodos = todos
        .filter(todo => {
            if (!todo.dueDate) return false
            return isSameDay(new Date(todo.dueDate), date)
        })
        .sort((a, b) => {
            // Sort by priority first, then by completion status
            const priorityOrder = { high: 0, medium: 1, low: 2 }
            if (a.completed !== b.completed) return a.completed ? 1 : -1
            return priorityOrder[a.priority] - priorityOrder[b.priority]
        })

    const isCurrentMonth = isSameMonth(date, currentMonth)
    const isTodayDate = isToday(date)
    const isPastDate = isPast(date) && !isTodayDate

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        if (onDrop) {
            onDrop(e, date)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        if (onDragOver) {
            onDragOver(e)
        }
    }

    const handleDateClick = () => {
        if (isMobile && onSelectDate) {
            onSelectDate(date)
        } else {
            onAddTodo(date)
        }
    }

    const maxTasks = viewMode === 'month' ? 3 : 5

    return (
        <div
            className={`min-h-[100px] p-2 border border-border relative group ${!isCurrentMonth ? 'bg-muted/30' : ''
                } ${isTodayDate ? 'bg-primary/5 border-primary' : ''} ${isPastDate && !isTodayDate ? 'bg-muted/20' : ''
                } ${isSelected ? 'ring-2 ring-primary ring-inset' : ''} ${uiStyle === 'pixel' ? 'pixel-corners-sm' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={handleDateClick}
        >
            <div className={`text-sm font-medium mb-1 flex items-center justify-between ${!isCurrentMonth ? 'text-muted-foreground' : ''
                } ${isTodayDate ? 'text-primary font-bold' : ''} ${uiStyle === 'pixel' ? 'pixel-font' : ''
                }`}>
                <span>{format(date, 'd')}</span>
                {isTodayDate && (
                    <Badge variant="secondary" className="text-xs">
                        TODAY
                    </Badge>
                )}
            </div>

            <div className="space-y-1">
                {isMobile ? (
                    <div className="flex flex-wrap gap-1 justify-center mt-2">
                        {dayTodos.map((todo) => (
                            <div
                                key={todo.id}
                                className={`w-1.5 h-1.5 rounded-full ${todo.completed ? 'bg-gray-400' :
                                    todo.priority === 'high' ? 'bg-red-500' :
                                        todo.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                                    }`}
                            />
                        ))}
                    </div>
                ) : (
                    <>
                        {dayTodos.slice(0, maxTasks).map((todo) => (
                            <TaskCard
                                key={todo.id}
                                todo={todo}
                                onClick={(e: React.MouseEvent) => {
                                    e.stopPropagation()
                                    onEditTodo(todo)
                                }}
                                uiStyle={uiStyle}
                                compact={true}
                            />
                        ))}
                        {dayTodos.length > maxTasks && (
                            <div className="text-xs text-muted-foreground text-center py-1">
                                +{dayTodos.length - maxTasks} more
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Add task button that appears on hover */}
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                    size="sm"
                    variant="ghost"
                    className="h-6 w-6 p-0"
                    onClick={(e) => {
                        e.stopPropagation()
                        onAddTodo(date)
                    }}
                >
                    <Plus className="h-3 w-3" />
                </Button>
            </div>
        </div>
    )
}

// Week View Component
function WeekView({ currentDate, todos, onEditTodo, onAddTodo, onDrop, onDragOver, uiStyle }: WeekViewProps) {
    const weekStart = startOfWeek(currentDate)
    const weekEnd = endOfWeek(currentDate)
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })
    const hours = Array.from({ length: 24 }, (_, i) => i)

    const handleDrop = (e: React.DragEvent, date: Date) => {
        e.preventDefault()
        if (onDrop) {
            onDrop(e, date)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        if (onDragOver) {
            onDragOver(e)
        }
    }

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-8 gap-1">
                <div className="p-2"></div>
                {weekDays.map((date) => (
                    <div
                        key={date.toISOString()}
                        className={`p-2 text-center border-b border-border ${isToday(date) ? 'bg-primary/10' : ''
                            }`}
                    >
                        <div className={`text-sm font-medium ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {format(date, 'EEE')}
                        </div>
                        <div className={`text-lg font-bold ${isToday(date) ? 'text-primary' : ''
                            } ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {format(date, 'd')}
                        </div>
                    </div>
                ))}
            </div>

            <div className="max-h-[600px] overflow-y-auto">
                {hours.map((hour) => (
                    <div key={hour} className="grid grid-cols-8 gap-1 min-h-[60px]">
                        <div className={`p-2 text-xs text-muted-foreground border-r border-border ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            {format(setHours(new Date(), hour), 'ha')}
                        </div>
                        {weekDays.map((date) => {
                            const hourTodos = todos.filter(todo => {
                                if (!todo.dueDate) return false
                                const todoDate = new Date(todo.dueDate)

                                // Check if same day
                                if (!isSameDay(todoDate, date)) return false

                                // Check hour
                                if (todo.time) {
                                    const [h] = todo.time.split(':').map(Number)
                                    return h === hour
                                }
                                return todoDate.getHours() === hour
                            })

                            return (
                                <div
                                    key={`${date.toISOString()}-${hour}`}
                                    className="border border-border p-1 relative group hover:bg-muted/50"
                                    onDrop={(e) => handleDrop(e, date)}
                                    onDragOver={handleDragOver}
                                    onClick={() => onAddTodo(date)}
                                >
                                    {hourTodos.map((todo) => (
                                        <TaskCard
                                            key={todo.id}
                                            todo={todo}
                                            onClick={(e: React.MouseEvent) => {
                                                e.stopPropagation()
                                                onEditTodo(todo)
                                            }}
                                            uiStyle={uiStyle}
                                            compact={true}
                                        />
                                    ))}

                                    {/* Add task button that appears on hover */}
                                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-5 w-5 p-0"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                onAddTodo(date)
                                            }}
                                        >
                                            <Plus className="h-2 w-2" />
                                        </Button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ))}
            </div>
        </div>
    )
}

// Day View Component
function DayView({ currentDate, todos, onEditTodo, onAddTodo, onDrop, onDragOver, uiStyle }: DayViewProps) {
    const hours = Array.from({ length: 24 }, (_, i) => i)

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        if (onDrop) {
            onDrop(e, currentDate)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        if (onDragOver) {
            onDragOver(e)
        }
    }

    const dayTodos = todos.filter(todo => {
        if (!todo.dueDate) return false
        return isSameDay(new Date(todo.dueDate), currentDate)
    })

    return (
        <div className="space-y-4">
            <div className={`text-center p-4 border-b border-border ${uiStyle === 'pixel' ? 'pixel-corners' : ''}`}>
                <h2 className={`text-2xl font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                    {format(currentDate, 'EEEE, MMMM d, yyyy')}
                </h2>
                {isToday(currentDate) && (
                    <Badge variant="secondary" className="mt-2">
                        TODAY
                    </Badge>
                )}
            </div>

            <div className="max-h-[600px] overflow-y-auto">
                {hours.map((hour) => {
                    const hourDate = setHours(currentDate, hour)
                    const hourTodos = dayTodos.filter(todo => {
                        if (todo.time) {
                            const [h] = todo.time.split(':').map(Number)
                            return h === hour
                        }
                        if (!todo.dueDate) return false
                        const todoDate = new Date(todo.dueDate)
                        return todoDate.getHours() === hour
                    })

                    return (
                        <div key={hour} className="flex gap-4 min-h-[80px] border-b border-border">
                            <div className={`w-20 p-3 text-sm text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {format(hourDate, 'ha')}
                            </div>
                            <div
                                className="flex-1 p-3 relative group hover:bg-muted/50"
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onClick={() => onAddTodo(currentDate)}
                            >
                                {hourTodos.length === 0 ? (
                                    <div className="text-muted-foreground text-sm opacity-50">
                                        Click to add task
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {hourTodos.map((todo) => (
                                            <TaskCard
                                                key={todo.id}
                                                todo={todo}
                                                onClick={(e: React.MouseEvent) => {
                                                    e.stopPropagation()
                                                    onEditTodo(todo)
                                                }}
                                                uiStyle={uiStyle}
                                            />
                                        ))}
                                    </div>
                                )}

                                {/* Add task button that appears on hover */}
                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            onAddTodo(currentDate)
                                        }}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

// Main Calendar View Component
export function CalendarView() {
    const { uiStyle } = useUIStyle()
    const { todos, updateTodo } = useTodoStore()
    const isMobile = useIsMobile()

    const [currentDate, setCurrentDate] = useState(new Date())
    const [viewMode, setViewMode] = useState<CalendarView>('month')
    const [activeFilter, setActiveFilter] = useState<TaskFilter>('all')
    const [editingTodo, setEditingTodo] = useState<Todo | undefined>()
    const [showForm, setShowForm] = useState(false)
    const [selectedDate, setSelectedDate] = useState<Date | undefined>()
    const [viewingDate, setViewingDate] = useState<Date>(new Date())

    // Filter todos based on active filter
    const filteredTodos = useMemo(() => {
        const now = new Date()
        const today = startOfDay(now)

        switch (activeFilter) {
            case 'today':
                return todos.filter(todo => todo.dueDate && isSameDay(new Date(todo.dueDate), today))
            case 'upcoming':
                return todos.filter(todo => todo.dueDate && isFuture(new Date(todo.dueDate)) && !todo.completed)
            case 'overdue':
                return todos.filter(todo =>
                    todo.dueDate && isPast(new Date(todo.dueDate)) && !isToday(new Date(todo.dueDate)) && !todo.completed
                )
            case 'completed':
                return todos.filter(todo => todo.completed)
            default:
                return todos
        }
    }, [todos, activeFilter])

    // Navigation functions
    const handlePrevious = () => {
        switch (viewMode) {
            case 'month':
                setCurrentDate(subMonths(currentDate, 1))
                break
            case 'week':
                setCurrentDate(subWeeks(currentDate, 1))
                break
            case 'day':
                setCurrentDate(subDays(currentDate, 1))
                break
        }
    }

    const handleNext = () => {
        switch (viewMode) {
            case 'month':
                setCurrentDate(addMonths(currentDate, 1))
                break
            case 'week':
                setCurrentDate(addWeeks(currentDate, 1))
                break
            case 'day':
                setCurrentDate(addDays(currentDate, 1))
                break
        }
    }

    const handleToday = () => {
        setCurrentDate(new Date())
    }

    // Task management functions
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
        setSelectedDate(undefined)
    }

    // Drag and drop functions
    const handleDrop = (e: React.DragEvent, date: Date) => {
        e.preventDefault()
        const todoId = e.dataTransfer.getData('todoId')

        if (todoId) {
            const todo = todos.find(t => t.id === todoId)
            if (todo) {
                const newDueDate = format(date, 'yyyy-MM-dd')
                updateTodo(todoId, { dueDate: newDueDate })
            }
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
    }

    // Calendar view data
    const monthStart = startOfMonth(currentDate)
    const monthEnd = endOfMonth(currentDate)
    const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

    // Get the first day of the month to determine starting weekday
    const firstDayOfMonth = startOfMonth(currentDate)
    const startDayOfWeek = firstDayOfMonth.getDay()

    // Create empty cells for days before the first day of the month
    const emptyDays = Array(startDayOfWeek).fill(null)

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    // Default due date for new tasks
    const defaultDueDate = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : undefined

    return (
        <div className="flex h-full gap-6">
            {/* Sidebar - Hidden on mobile */}
            {!isMobile && (
                <div className="w-80 space-y-6">
                    <CalendarSidebar
                        todos={filteredTodos}
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                        uiStyle={uiStyle}
                        onAddTask={() => setShowForm(true)}
                    />
                </div>
            )}

            {/* Main Calendar Content */}
            <div className="flex-1 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className={`text-3xl font-bold tracking-tight ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            CALENDAR
                        </h1>
                        <p className={`text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                            View and manage your tasks by date
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            onClick={handleToday}
                            uiStyle={uiStyle}
                        >
                            Today
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePrevious}
                            uiStyle={uiStyle}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleNext}
                            uiStyle={uiStyle}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                        <Button onClick={() => setShowForm(true)} uiStyle={uiStyle}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Task
                        </Button>
                    </div>
                </div>

                {/* View Mode Tabs */}
                <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as CalendarView)}>
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="month" className="flex items-center space-x-2">
                            <CalendarIcon className="h-4 w-4" />
                            <span>Month</span>
                        </TabsTrigger>
                        <TabsTrigger value="week" className="flex items-center space-x-2">
                            <CalendarRange className="h-4 w-4" />
                            <span>Week</span>
                        </TabsTrigger>
                        <TabsTrigger value="day" className="flex items-center space-x-2">
                            <CalendarDays className="h-4 w-4" />
                            <span>Day</span>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="month" className="space-y-4">
                        <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                            <CardHeader>
                                <CardTitle className={`text-xl font-bold text-center ${uiStyle === 'pixel' ? 'pixel-font' : ''}`} uiStyle={uiStyle}>
                                    {format(currentDate, 'MMMM yyyy')}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-7 gap-1">
                                    {/* Week day headers */}
                                    {weekDays.map((day) => (
                                        <div
                                            key={day}
                                            className={`text-center text-sm font-medium p-2 border-b border-border ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}
                                        >
                                            {day}
                                        </div>
                                    ))}

                                    {/* Empty cells for days before month starts */}
                                    {emptyDays.map((_, index) => (
                                        <div key={`empty-${index}`} className="min-h-[100px] p-2 border border-border bg-muted/30" />
                                    ))}

                                    {/* Calendar days */}
                                    {monthDays.map((date) => (
                                        <CalendarDay
                                            key={date.toISOString()}
                                            date={date}
                                            currentMonth={currentDate}
                                            todos={filteredTodos}
                                            onEditTodo={handleEditTodo}
                                            onAddTodo={handleAddTodo}
                                            onDrop={handleDrop}
                                            onDragOver={handleDragOver}
                                            uiStyle={uiStyle}
                                            viewMode={viewMode}
                                            isMobile={isMobile}
                                            isSelected={isMobile && isSameDay(date, viewingDate)}
                                            onSelectDate={setViewingDate}
                                        />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Mobile Task List for Selected Date */}
                        {isMobile && viewMode === 'month' && (
                            <Card className="pixel-shadow-md mt-4" uiStyle={uiStyle}>
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className={`text-lg font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`} uiStyle={uiStyle}>
                                            Tasks for {format(viewingDate, 'MMM d')}
                                        </CardTitle>
                                        <Button
                                            size="sm"
                                            onClick={() => handleAddTodo(viewingDate)}
                                            uiStyle={uiStyle}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        {filteredTodos
                                            .filter(todo => todo.dueDate && isSameDay(new Date(todo.dueDate), viewingDate))
                                            .length === 0 ? (
                                            <div className="text-center py-4 text-muted-foreground">
                                                No tasks for this day
                                            </div>
                                        ) : (
                                            filteredTodos
                                                .filter(todo => todo.dueDate && isSameDay(new Date(todo.dueDate), viewingDate))
                                                .map(todo => (
                                                    <TaskCard
                                                        key={todo.id}
                                                        todo={todo}
                                                        onClick={() => handleEditTodo(todo)}
                                                        uiStyle={uiStyle}
                                                    />
                                                ))
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </TabsContent>

                    <TabsContent value="week" className="space-y-4">
                        <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                            <CardHeader>
                                <CardTitle className={`text-xl font-bold text-center ${uiStyle === 'pixel' ? 'pixel-font' : ''}`} uiStyle={uiStyle}>
                                    {format(startOfWeek(currentDate), 'MMM d')} - {format(endOfWeek(currentDate), 'MMM d, yyyy')}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <WeekView
                                    currentDate={currentDate}
                                    todos={filteredTodos}
                                    onEditTodo={handleEditTodo}
                                    onAddTodo={handleAddTodo}
                                    onDrop={handleDrop}
                                    onDragOver={handleDragOver}
                                    uiStyle={uiStyle}
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="day" className="space-y-4">
                        <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                            <CardContent className="p-0">
                                <DayView
                                    currentDate={currentDate}
                                    todos={filteredTodos}
                                    onEditTodo={handleEditTodo}
                                    onAddTodo={handleAddTodo}
                                    onDrop={handleDrop}
                                    onDragOver={handleDragOver}
                                    uiStyle={uiStyle}
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Mobile Filter - Only shown on mobile */}
                {isMobile && (
                    <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                        <CardHeader>
                            <CardTitle className={`text-lg font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`} uiStyle={uiStyle}>
                                Filters
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { value: 'all', label: 'All' },
                                    { value: 'today', label: 'Today' },
                                    { value: 'upcoming', label: 'Upcoming' },
                                    { value: 'overdue', label: 'Overdue' },
                                    { value: 'completed', label: 'Completed' }
                                ].map((filter) => (
                                    <Button
                                        key={filter.value}
                                        variant={activeFilter === filter.value ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => setActiveFilter(filter.value as TaskFilter)}
                                        className="w-full"
                                        uiStyle={uiStyle}
                                    >
                                        {filter.label}
                                    </Button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Todo Form Modal */}
            {(editingTodo || showForm) && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <TodoForm
                        todo={editingTodo || undefined}
                        onClose={handleCloseForm}
                        defaultDueDate={defaultDueDate}
                    />
                </div>
            )}
        </div>
    )
}