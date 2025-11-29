'use client';

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useExpenseStore } from '@/stores/expense-store'
import { Calendar } from 'lucide-react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import type { Expense, CreateExpenseRequest, UpdateExpenseRequest } from '@/types/expense'

interface ExpenseFormProps {
    expense?: Expense
    onClose: () => void
}

// Categories must match backend validation schema (lowercase)
const CATEGORIES = [
    { value: 'food', label: 'FOOD' },
    { value: 'transport', label: 'TRANSPORT' },
    { value: 'utilities', label: 'UTILITIES' },
    { value: 'entertainment', label: 'ENTERTAINMENT' },
    { value: 'shopping', label: 'SHOPPING' },
    { value: 'health', label: 'HEALTH' },
    { value: 'education', label: 'EDUCATION' },
    { value: 'other', label: 'OTHER' }
] as const

export function ExpenseForm({ expense, onClose }: ExpenseFormProps) {
    const { addExpense, updateExpense } = useExpenseStore()

    // Format number with thousands separators
    const formatCurrency = (value: string): string => {
        // Remove all non-digit characters
        const numericValue = value.replace(/\D/g, '')
        if (!numericValue) return ''

        // Format with thousands separators
        return new Intl.NumberFormat('vi-VN').format(parseInt(numericValue))
    }

    // Parse formatted string back to number
    const parseCurrency = (value: string): string => {
        return value.replace(/\D/g, '')
    }

    const [formData, setFormData] = useState({
        title: expense?.title || '',
        description: expense?.description || '',
        amount: expense?.amount?.toString() || '',
        displayAmount: expense?.amount ? formatCurrency(expense.amount.toString()) : '',
        date: expense?.date ? new Date(expense.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        category: expense?.category || 'other'
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.title.trim() || !formData.amount) return

        const amount = parseFloat(formData.amount || '0')

        if (expense) {
            // Update existing expense
            const updates: UpdateExpenseRequest = {
                title: formData.title,
                description: formData.description || undefined,
                amount,
                date: new Date(formData.date).toISOString(),
                category: formData.category
            }
            await updateExpense(expense.id, updates)
        } else {
            // Create new expense
            const newExpense: CreateExpenseRequest = {
                title: formData.title,
                description: formData.description || undefined,
                amount,
                date: new Date(formData.date).toISOString(),
                category: formData.category
            }
            await addExpense(newExpense)
        }

        onClose()
    }

    const handleChange = (field: string, value: string) => {
        if (field === 'amount') {
            const numericValue = parseCurrency(value)
            setFormData(prev => ({
                ...prev,
                amount: numericValue,
                displayAmount: formatCurrency(value)
            }))
        } else {
            setFormData(prev => ({
                ...prev,
                [field]: value
            }))
        }
    }

    return (
        <div className="w-full">
            <div className="pb-4">
                <h2 className="text-xl font-bold pixel-font">
                    {expense ? 'EDIT EXPENSE' : 'NEW EXPENSE'}
                </h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title" className="pixel-font text-sm font-bold">
                        TITLE
                    </Label>
                    <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        placeholder="Enter expense title..."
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
                        placeholder="Add details (optional)..."
                        className="pixel-input pixel-font resize-none min-h-[60px] w-full"
                        rows={2}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="amount" className="pixel-font text-sm font-bold">
                            AMOUNT (VND)
                        </Label>
                        <Input
                            id="amount"
                            type="text"
                            value={formData.displayAmount}
                            onChange={(e) => handleChange('amount', e.target.value)}
                            placeholder="0"
                            className="pixel-input pixel-font"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="category" className="pixel-font text-sm font-bold">
                            CATEGORY
                        </Label>
                        <Select
                            value={formData.category}
                            onValueChange={(value) => handleChange('category', value)}
                        >
                            <SelectTrigger className="pixel-input pixel-font">
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                                {CATEGORIES.map(cat => (
                                    <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="date" className="pixel-font text-sm font-bold">
                        DATE
                    </Label>
                    <div className="relative">
                        <Input
                            id="date"
                            type="date"
                            value={formData.date}
                            onChange={(e) => handleChange('date', e.target.value)}
                            className="pixel-input pixel-font pr-12"
                            onClick={(e) => (e.target as HTMLInputElement).showPicker()}
                            required
                        />
                        <Calendar className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    </div>
                </div>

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
                        {expense ? 'UPDATE' : 'CREATE'}
                    </Button>
                </div>
            </form>
        </div>
    )
}
