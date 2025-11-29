'use client';

import { useState } from 'react'
import { useExpenseStore } from '@/stores/expense-store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Tag, Calendar, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import { formatVND } from '@/lib/currency'
import { Badge } from '@/components/ui/badge'
import type { Expense, ExpenseSortOption } from '@/types/expense'

interface ExpenseListProps {
    onEdit: (expense: Expense) => void
}

// Sort button component defined outside render
interface SortButtonProps {
    field: ExpenseSortOption['field']
    label: string
    currentSort: ExpenseSortOption
    onSort: (field: ExpenseSortOption['field']) => void
}

const SortButton = ({ field, label, currentSort, onSort }: SortButtonProps) => (
    <Button
        variant="ghost"
        size="sm"
        onClick={() => onSort(field)}
        className="pixel-button h-7 text-xs"
    >
        {label}
        <ArrowUpDown className={`ml-1 h-3 w-3 ${currentSort.field === field ? 'text-primary' : 'text-muted-foreground'}`} />
    </Button>
)

export function ExpenseList({ onEdit }: ExpenseListProps) {
    const {
        getPaginatedExpenses,
        deleteExpense,
        pagination,
        setPage,
        sort,
        setSort,
        isLoading
    } = useExpenseStore()
    const expenses = getPaginatedExpenses()
    const [selectedIds, setSelectedIds] = useState<string[]>([])

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this expense?')) {
            await deleteExpense(id)
        }
    }

    const handleBulkDelete = async () => {
        if (selectedIds.length === 0) return
        if (confirm(`Delete ${selectedIds.length} selected expenses?`)) {
            await Promise.all(selectedIds.map(id => deleteExpense(id)))
            setSelectedIds([])
        }
    }

    const toggleSort = (field: ExpenseSortOption['field']) => {
        if (sort.field === field) {
            setSort({ field, direction: sort.direction === 'asc' ? 'desc' : 'asc' })
        } else {
            setSort({ field, direction: 'desc' })
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                    <Card key={i} className="pixel-card animate-pulse">
                        <CardContent className="p-4">
                            <div className="h-12 bg-muted rounded" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        )
    }

    if (expenses.length === 0) {
        return (
            <Card className="pixel-card pixel-shadow-sm">
                <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground pixel-font mb-4">NO EXPENSES FOUND</p>
                    <p className="text-xs text-muted-foreground">
                        Try adjusting your filters or add a new expense
                    </p>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-4">
            {/* Sort & Bulk Actions */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-muted-foreground pixel-font">SORT BY:</span>
                    <SortButton field="date" label="DATE" currentSort={sort} onSort={toggleSort} />
                    <SortButton field="amount" label="AMOUNT" currentSort={sort} onSort={toggleSort} />
                    <SortButton field="title" label="TITLE" currentSort={sort} onSort={toggleSort} />
                    <SortButton field="category" label="CATEGORY" currentSort={sort} onSort={toggleSort} />
                </div>
                {selectedIds.length > 0 && (
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={handleBulkDelete}
                        className="pixel-button pixel-corners text-xs"
                    >
                        <Trash2 className="h-3 w-3 mr-1" />
                        DELETE {selectedIds.length}
                    </Button>
                )}
            </div>

            {/* Expense Cards */}
            <div className="space-y-3">
                {expenses.map((expense) => {
                    const isTodo = expense.id.startsWith('todo-')
                    const isSelected = selectedIds.includes(expense.id)

                    return (
                        <Card
                            key={expense.id}
                            className={`pixel-card pixel-shadow-sm hover:pixel-shadow-md transition-all ${isSelected ? 'ring-2 ring-primary' : ''
                                }`}
                        >
                            <CardContent className="p-3 md:p-4">
                                <div className="flex items-start md:items-center justify-between gap-3">
                                    <div className="flex items-start md:items-center space-x-3 flex-1 min-w-0">
                                        {/* Checkbox for selection (non-todo only) */}
                                        {!isTodo && (
                                            <input
                                                type="checkbox"
                                                checked={isSelected}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setSelectedIds([...selectedIds, expense.id])
                                                    } else {
                                                        setSelectedIds(selectedIds.filter(id => id !== expense.id))
                                                    }
                                                }}
                                                className="mt-1 md:mt-0 pixel-checkbox"
                                            />
                                        )}

                                        <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center pixel-corners ${isTodo ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                                            }`}>
                                            <span className="font-bold text-sm md:text-lg">$</span>
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold pixel-font text-xs md:text-sm truncate">
                                                {expense.title}
                                            </h3>
                                            {expense.description && (
                                                <p className="text-[10px] text-muted-foreground truncate mt-0.5">
                                                    {expense.description}
                                                </p>
                                            )}
                                            <div className="flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground mt-1">
                                                <Badge variant="outline" className="pixel-corners-sm text-[9px] h-4 px-1">
                                                    <Tag className="w-2.5 h-2.5 mr-0.5" />
                                                    {expense.category.toUpperCase()}
                                                </Badge>
                                                <span className="flex items-center">
                                                    <Calendar className="w-2.5 h-2.5 mr-0.5" />
                                                    {format(new Date(expense.date), 'MMM d, yyyy')}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2 md:space-x-4 shrink-0">
                                        <span className="font-bold pixel-font text-sm md:text-lg whitespace-nowrap">
                                            {formatVND(expense.amount)}
                                        </span>
                                        {!isTodo && (
                                            <div className="flex space-x-1">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => onEdit(expense)}
                                                    className="h-7 w-7 p-0 pixel-button"
                                                >
                                                    <Edit className="h-3 w-3" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDelete(expense.id)}
                                                    className="h-7 w-7 p-0 pixel-button text-red-500 hover:text-red-600"
                                                >
                                                    <Trash2 className="h-3 w-3" />
                                                </Button>
                                            </div>
                                        )}
                                        {isTodo && (
                                            <Badge variant="secondary" className="pixel-corners-sm text-[9px]">
                                                AUTO
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                    <div className="text-xs text-muted-foreground pixel-font">
                        Showing {((pagination.page - 1) * pagination.pageSize) + 1} - {Math.min(pagination.page * pagination.pageSize, pagination.total)} of {pagination.total}
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage(pagination.page - 1)}
                            disabled={pagination.page === 1}
                            className="pixel-button pixel-corners h-8"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <div className="flex items-center space-x-1">
                            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                                let pageNum
                                if (pagination.totalPages <= 5) {
                                    pageNum = i + 1
                                } else if (pagination.page <= 3) {
                                    pageNum = i + 1
                                } else if (pagination.page >= pagination.totalPages - 2) {
                                    pageNum = pagination.totalPages - 4 + i
                                } else {
                                    pageNum = pagination.page - 2 + i
                                }
                                return (
                                    <Button
                                        key={pageNum}
                                        variant={pagination.page === pageNum ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setPage(pageNum)}
                                        className="pixel-button pixel-corners h-8 w-8 p-0 text-xs"
                                    >
                                        {pageNum}
                                    </Button>
                                )
                            })}
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage(pagination.page + 1)}
                            disabled={pagination.page === pagination.totalPages}
                            className="pixel-button pixel-corners h-8"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}
