'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useExpenseStore } from '@/stores/expense-store'
import type { CreateExpenseRequest } from '@/types/expense'

interface SimpleExpenseFormProps {
    expense?: CreateExpenseRequest
    onClose: (expense?: CreateExpenseRequest) => void
}

export function SimpleExpenseForm({ expense, onClose }: SimpleExpenseFormProps) {
    const [formData, setFormData] = React.useState({
        title: '',
        amount: ''
    })

    const { addExpense } = useExpenseStore()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.title.trim() || !formData.amount) return

        const expense: CreateExpenseRequest = {
            title: formData.title.trim(),
            amount: parseFloat(formData.amount),
            date: new Date().toISOString(),
            category: 'other'
        }

        try {
            await addExpense(expense)
            setFormData({ title: '', amount: '' })
            onClose()
        } catch (error) {
            console.error('SimpleExpenseForm error:', error)
        }
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle>TẠO CHI TIÊU MỚI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <div>
                            <Label htmlFor="title">Tiêu đề</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                placeholder="Ví dụ: Mua cà phê"
                                required
                            />
                        </div>
                        <div>
                            <Label htmlFor="amount">Số tiền (VND)</Label>
                            <Input
                                id="amount"
                                type="number"
                                value={formData.amount}
                                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                                placeholder="Ví dụ: 50000"
                                min="1000"
                                step="1000"
                                required
                            />
                        </div>
                    </div>
                    <div className="flex justify-end space-y-4">
                        <Button type="submit" className="pixel-button pixel-corners">
                            TẠO CHI TIÊU
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}