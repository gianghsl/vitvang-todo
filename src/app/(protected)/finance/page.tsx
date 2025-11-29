'use client';

import { useEffect, useState } from 'react'
import { useExpenseStore } from '@/stores/expense-store'
import { useTodoStore } from '@/stores/todo-store'
import { ExpenseList } from '@/components/finance/expense-list'
import { ExpenseForm } from '@/components/finance/expense-form'
import { ExpenseFilters } from '@/components/finance/expense-filters'
import { FinanceDashboard } from '@/components/finance/finance-dashboard'
import { ExportButton } from '@/components/finance/export-button'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Expense } from '@/types/expense'

export default function FinancePage() {
    const { fetchExpenses } = useExpenseStore()
    const { fetchTodos } = useTodoStore()
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [editingExpense, setEditingExpense] = useState<Expense | undefined>(undefined)
    const [activeTab, setActiveTab] = useState('expenses')

    useEffect(() => {
        fetchExpenses()
        fetchTodos() // Need todos for virtual sync
    }, [fetchExpenses, fetchTodos])

    const handleEdit = (expense: Expense) => {
        setEditingExpense(expense)
        setIsDialogOpen(true)
    }

    const handleClose = () => {
        setIsDialogOpen(false)
        setEditingExpense(undefined)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold pixel-font mb-2">FINANCE MANAGER</h1>
                    <p className="text-muted-foreground pixel-font text-sm">
                        Track your expenses and task costs.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <ExportButton />

                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button
                                className="pixel-button pixel-corners pixel-font font-bold"
                                onClick={() => setEditingExpense(undefined)}
                            >
                                <Plus className="mr-2 h-4 w-4" />
                                ADD EXPENSE
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px] p-6 bg-white dark:bg-gray-900">
                            <ExpenseForm
                                expense={editingExpense}
                                onClose={handleClose}
                            />
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="pixel-tabs">
                    <TabsTrigger value="expenses" className="pixel-tab">
                        EXPENSES
                    </TabsTrigger>
                    <TabsTrigger value="dashboard" className="pixel-tab">
                        DASHBOARD
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="expenses" className="space-y-6">
                    {/* Filters */}
                    <ExpenseFilters />

                    {/* Expense List */}
                    <ExpenseList onEdit={handleEdit} />
                </TabsContent>

                <TabsContent value="dashboard" className="space-y-6">
                    <FinanceDashboard />
                </TabsContent>
            </Tabs>
        </div>
    )
}
