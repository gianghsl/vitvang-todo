'use client';

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useTodoStore } from '@/stores/todo-store'
import { X, Calendar } from 'lucide-react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import type { Todo, CreateTodoRequest, UpdateTodoRequest } from '@/types/todo'

interface TodoFormProps {
    todo?: Todo
    onClose: () => void
    defaultDueDate?: string
    defaultCompleted?: boolean
}

export function TodoForm({ todo, onClose, defaultDueDate, defaultCompleted }: TodoFormProps) {
    const { addTodo, updateTodo } = useTodoStore()

    // Format number with thousands separators
    const formatCurrency = (value: string): string => {
        const numericValue = value.replace(/\D/g, '')
        if (!numericValue) return ''
        return new Intl.NumberFormat('vi-VN').format(parseInt(numericValue))
    }

    // Parse formatted string back to number
    const parseCurrency = (value: string): string => {
        return value.replace(/\D/g, '')
    }

    const [formData, setFormData] = useState({
        title: todo?.title || '',
        description: todo?.description || '',
        priority: todo?.priority || 'medium' as 'low' | 'medium' | 'high',
        dueDate: todo?.dueDate || defaultDueDate || '',
        time: todo?.time || '',
        cost: todo?.cost?.toString() || '',
        displayCost: todo?.cost ? formatCurrency(todo.cost.toString()) : '',
        completed: todo?.completed || defaultCompleted || false
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.title.trim()) return

        if (todo) {
            // Update existing todo
            const updates: UpdateTodoRequest = {
                title: formData.title,
                description: formData.description,
                priority: formData.priority,
                dueDate: formData.dueDate || undefined,
                time: formData.time || undefined,
                cost: formData.cost ? parseFloat(formData.cost) : undefined,
                completed: formData.completed
            }
            updateTodo(todo.id, updates)
        } else {
            // Create new todo
            const newTodo: CreateTodoRequest = {
                title: formData.title,
                description: formData.description,
                priority: formData.priority,
                dueDate: formData.dueDate || undefined,
                time: formData.time || undefined,
                cost: formData.cost ? parseFloat(formData.cost) : undefined
            }
            addTodo(newTodo)
        }

        onClose()
    }

    const handleChange = (field: string, value: string | boolean) => {
        if (field === 'cost' && typeof value === 'string') {
            const numericValue = parseCurrency(value)
            setFormData(prev => ({
                ...prev,
                cost: numericValue,
                displayCost: formatCurrency(value)
            }))
        } else {
            setFormData(prev => ({
                ...prev,
                [field]: value
            }))
        }
    }

    return (
        <Card className="pixel-card pixel-shadow-lg w-full max-w-md mx-auto">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-lg font-bold pixel-font">
                    {todo ? 'EDIT TODO' : 'NEW TODO'}
                </CardTitle>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="h-8 w-8 p-0 pixel-button"
                >
                    <X className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title" className="pixel-font text-sm font-bold">
                            TITLE
                        </Label>
                        <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                            placeholder="Enter todo title..."
                            className="pixel-input pixel-font"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description" className="pixel-font text-sm font-bold">
                            DESCRIPTION
                        </Label>
                        <textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            placeholder="Enter todo description..."
                            className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pixel-input pixel-font resize-none"
                            rows={3}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="priority" className="pixel-font text-sm font-bold">
                                PRIORITY
                            </Label>
                            <Select
                                value={formData.priority}
                                onValueChange={(value) => handleChange('priority', value)}
                            >
                                <SelectTrigger className="pixel-input pixel-font">
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="low">LOW</SelectItem>
                                    <SelectItem value="medium">MEDIUM</SelectItem>
                                    <SelectItem value="high">HIGH</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="dueDate" className="pixel-font text-sm font-bold">
                                DUE DATE
                            </Label>
                            <div className="relative">
                                <Input
                                    id="dueDate"
                                    type="date"
                                    value={formData.dueDate}
                                    onChange={(e) => handleChange('dueDate', e.target.value)}
                                    className="pixel-input pixel-font pr-12"
                                    onClick={(e) => (e.target as HTMLInputElement).showPicker()}
                                />
                                <Calendar className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="time" className="pixel-font text-sm font-bold">
                                TIME
                            </Label>
                            <Input
                                id="time"
                                type="time"
                                value={formData.time}
                                onChange={(e) => handleChange('time', e.target.value)}
                                className="pixel-input pixel-font"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="cost" className="pixel-font text-sm font-bold">
                                COST (VND)
                            </Label>
                            <Input
                                id="cost"
                                type="text"
                                value={formData.displayCost}
                                onChange={(e) => handleChange('cost', e.target.value)}
                                placeholder="0"
                                className="pixel-input pixel-font"
                            />
                        </div>
                    </div>

                    {todo && (
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="completed"
                                checked={formData.completed}
                                onChange={(e) => handleChange('completed', e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary pixel-checkbox"
                            />
                            <Label htmlFor="completed" className="pixel-font text-sm font-bold cursor-pointer">
                                COMPLETED
                            </Label>
                        </div>
                    )}

                    <div className="flex justify-end space-x-2 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="pixel-button pixel-corners pixel-font"
                        >
                            CANCEL
                        </Button>
                        <Button
                            type="submit"
                            className="pixel-button pixel-corners pixel-font"
                        >
                            {todo ? 'UPDATE' : 'CREATE'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}