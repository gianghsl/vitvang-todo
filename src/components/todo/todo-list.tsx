'use client';

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { TodoItem } from './todo-item'
import { TodoForm } from './todo-form'
import { useTodoStore } from '@/stores/todo-store'

import { Plus, Search, Filter, CheckCircle, Circle, Clock, Calendar } from 'lucide-react'
import type { Todo, TodoFilter } from '@/types/todo'
import { useUIStyle } from '@/contexts/ui-style-context'

export function TodoList() {
    const { uiStyle } = useUIStyle()
    const {
        filter,
        setFilter,
        isLoading,
        filteredTodos,
        stats
    } = useTodoStore()

    const [showForm, setShowForm] = useState(false)
    const [editingTodo, setEditingTodo] = useState<Todo | undefined>()
    const [searchTerm, setSearchTerm] = useState('')
    const [dateFilter, setDateFilter] = useState<string>('')

    // Load todos is handled by the parent page component via store.fetchTodos()
    // useEffect(() => { ... }, [])

    // Handle search
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setFilter({ ...filter, search: searchTerm })
        }, 300)

        return () => clearTimeout(timeoutId)
    }, [searchTerm, filter.search, setFilter])

    // Handle date filter
    useEffect(() => {
        setFilter({ ...filter, date: dateFilter || undefined })
    }, [dateFilter, filter.date, setFilter])

    const handleAddTodo = () => {
        setEditingTodo(undefined)
        setShowForm(true)
    }

    const handleEditTodo = (todo: Todo) => {
        setEditingTodo(todo)
        setShowForm(true)
    }

    const handleCloseForm = () => {
        setShowForm(false)
        setEditingTodo(undefined)
    }

    const handleFilterChange = (newFilter: Partial<TodoFilter>) => {
        setFilter({ ...filter, ...newFilter })
    }

    const getFilterButtonClass = (currentFilter: string, activeFilter: string) => {
        return `${uiStyle === 'pixel' ? 'pixel-button pixel-corners pixel-font' : 'normal-button normal-corners'} text-sm ${currentFilter === activeFilter
            ? 'bg-primary text-primary-foreground'
            : 'bg-background hover:bg-accent hover:text-accent-foreground'
            }`
    }

    return (
        <div className="flex flex-col gap-6">
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 order-3 md:order-1">
                <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className={`text-sm font-medium text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>TOTAL</p>
                                <p className={`text-2xl font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>{stats().total}</p>
                            </div>
                            <div className={`h-8 w-8 bg-blue-500/10 flex items-center justify-center ${uiStyle === 'pixel' ? 'pixel-corners' : 'normal-corners'}`}>
                                <Clock className="h-4 w-4 text-blue-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className={`text-sm font-medium text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>COMPLETED</p>
                                <p className={`text-2xl font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>{stats().completed}</p>
                            </div>
                            <div className={`h-8 w-8 bg-green-500/10 flex items-center justify-center ${uiStyle === 'pixel' ? 'pixel-corners' : 'normal-corners'}`}>
                                <CheckCircle className="h-4 w-4 text-green-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className={`text-sm font-medium text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>PENDING</p>
                                <p className={`text-2xl font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>{stats().pending}</p>
                            </div>
                            <div className={`h-8 w-8 bg-yellow-500/10 flex items-center justify-center ${uiStyle === 'pixel' ? 'pixel-corners' : 'normal-corners'}`}>
                                <Circle className="h-4 w-4 text-yellow-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="pixel-shadow-md" uiStyle={uiStyle}>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className={`text-sm font-medium text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>HIGH PRIORITY</p>
                                <p className={`text-2xl font-bold ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>{stats().highPriority}</p>
                            </div>
                            <div className={`h-8 w-8 bg-red-500/10 flex items-center justify-center ${uiStyle === 'pixel' ? 'pixel-corners' : 'normal-corners'}`}>
                                <Filter className="h-4 w-4 text-red-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Header with Search and Add Button */}
            <Card className="pixel-shadow-md order-1 md:order-2" uiStyle={uiStyle}>
                <CardHeader className="pb-3">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                        <CardTitle className="text-xl font-bold" uiStyle={uiStyle}>TODO LIST</CardTitle>
                        <Button
                            onClick={handleAddTodo}
                            uiStyle={uiStyle}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            ADD TODO
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search todos..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                            uiStyle={uiStyle}
                        />
                    </div>

                    {/* Date Filter */}
                    <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <Input
                            type="date"
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="text-sm"
                            uiStyle={uiStyle}
                        />
                        {dateFilter && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setDateFilter('')}
                                uiStyle={uiStyle}
                            >
                                Clear
                            </Button>
                        )}
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-2">
                        <div className="flex items-center space-x-1">
                            <span className={`text-sm font-medium text-muted-foreground mr-2 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>STATUS:</span>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleFilterChange({ status: 'all' })}
                                className={getFilterButtonClass(filter.status || 'all', 'all')}
                            >
                                ALL
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleFilterChange({ status: 'pending' })}
                                className={getFilterButtonClass(filter.status || 'all', 'pending')}
                            >
                                PENDING
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleFilterChange({ status: 'completed' })}
                                className={getFilterButtonClass(filter.status || 'all', 'completed')}
                            >
                                COMPLETED
                            </Button>
                        </div>

                        <div className="flex items-center space-x-1">
                            <span className={`text-sm font-medium text-muted-foreground mr-2 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>PRIORITY:</span>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleFilterChange({ priority: 'all' })}
                                className={getFilterButtonClass(filter.priority || 'all', 'all')}
                            >
                                ALL
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleFilterChange({ priority: 'high' })}
                                className={getFilterButtonClass(filter.priority || 'all', 'high')}
                            >
                                HIGH
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleFilterChange({ priority: 'medium' })}
                                className={getFilterButtonClass(filter.priority || 'all', 'medium')}
                            >
                                MEDIUM
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleFilterChange({ priority: 'low' })}
                                className={getFilterButtonClass(filter.priority || 'all', 'low')}
                            >
                                LOW
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Todo List */}
            <Card className="pixel-shadow-md order-2 md:order-3" uiStyle={uiStyle}>
                <CardContent className="p-4">
                    {isLoading ? (
                        <div className="text-center py-8">
                            <p className={`text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>Loading todos...</p>
                        </div>
                    ) : filteredTodos().length === 0 ? (
                        <div className="text-center py-8">
                            <p className={`text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                                {searchTerm || filter.status !== 'all' || filter.priority !== 'all'
                                    ? 'No todos found matching your filters.'
                                    : 'No todos yet. Create your first todo!'}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredTodos().map((todo) => (
                                <TodoItem
                                    key={todo.id}
                                    todo={todo}
                                    onEdit={handleEditTodo}
                                />
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Todo Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <TodoForm
                        todo={editingTodo}
                        onClose={handleCloseForm}
                    />
                </div>
            )}
        </div>
    )
}