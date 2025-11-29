'use client';

import { useExpenseStore } from '@/stores/expense-store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, TrendingUp, Calendar, Tag } from 'lucide-react'
import { format } from 'date-fns'
import { formatVND } from '@/lib/currency'
import type { Expense } from '@/types/expense'

export function FinanceDashboard() {
    const { getStats, getCombinedExpenses } = useExpenseStore()
    const stats = getStats()
    const allExpenses = getCombinedExpenses()

    // Get current month spending
    const now = new Date()
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const currentMonthExpenses = allExpenses.filter(e =>
        new Date(e.date) >= currentMonthStart
    )
    const currentMonthTotal = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0)

    // Get last month spending
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0)
    const lastMonthExpenses = allExpenses.filter(e => {
        const date = new Date(e.date)
        return date >= lastMonthStart && date <= lastMonthEnd
    })
    const lastMonthTotal = lastMonthExpenses.reduce((sum, e) => sum + e.amount, 0)

    // Calculate percentage change
    const percentageChange = lastMonthTotal > 0
        ? ((currentMonthTotal - lastMonthTotal) / lastMonthTotal) * 100
        : 0

    // Get recent expenses (last 5)
    const recentExpenses = [...allExpenses]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5)

    // Top categories (top 3)
    const topCategories = Object.entries(stats.byCategory)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)

    return (
        <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="pixel-card pixel-shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-muted-foreground pixel-font flex items-center">
                            <DollarSign className="h-3 w-3 mr-1" />
                            TOTAL SPENDING
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold pixel-font">
                            {formatVND(stats.total)}
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">
                            {stats.count} transactions
                        </p>
                    </CardContent>
                </Card>

                <Card className="pixel-card pixel-shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-muted-foreground pixel-font flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            THIS MONTH
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold pixel-font">
                            {formatVND(currentMonthTotal)}
                        </div>
                        <p className={`text-[10px] mt-1 ${percentageChange > 0 ? 'text-red-500' : 'text-green-500'}`}>
                            {percentageChange > 0 ? '+' : ''}{percentageChange.toFixed(1)}% from last month
                        </p>
                    </CardContent>
                </Card>

                <Card className="pixel-card pixel-shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-muted-foreground pixel-font flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            AVG. DAILY
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold pixel-font">
                            {formatVND(stats.avgDaily)}
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">
                            Trung bình mỗi ngày
                        </p>
                    </CardContent>
                </Card>

                <Card className="pixel-card pixel-shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-muted-foreground pixel-font flex items-center">
                            <Tag className="h-3 w-3 mr-1" />
                            TOP CATEGORY
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold pixel-font">
                            {stats.topCategory.toUpperCase()}
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">
                            {formatVND(stats.byCategory[stats.topCategory] || 0)}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Expenses & Top Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Expenses */}
                <Card className="pixel-card pixel-shadow-md">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm pixel-font">RECENT TRANSACTIONS</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {recentExpenses.length > 0 ? (
                            <div className="space-y-3">
                                {recentExpenses.map((expense: Expense) => (
                                    <div
                                        key={expense.id}
                                        className="flex items-center justify-between pb-2 border-b border-border last:border-0 last:pb-0"
                                    >
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-medium pixel-font truncate">
                                                {expense.title}
                                            </p>
                                            <p className="text-[10px] text-muted-foreground">
                                                {expense.category} • {format(new Date(expense.date), 'MMM d')}
                                            </p>
                                        </div>
                                        <div className="text-sm font-bold pixel-font ml-2">
                                            {formatVND(expense.amount)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground text-center py-4">
                                No transactions yet
                            </p>
                        )}
                    </CardContent>
                </Card>

                {/* Top Categories */}
                <Card className="pixel-card pixel-shadow-md">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm pixel-font">TOP CATEGORIES</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {topCategories.length > 0 ? (
                            <div className="space-y-4">
                                {topCategories.map(([category, amount]) => {
                                    const percentage = (amount / stats.total) * 100
                                    return (
                                        <div key={category}>
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs font-medium pixel-font">
                                                    {category.toUpperCase()}
                                                </span>
                                                <span className="text-xs font-bold pixel-font">
                                                    {formatVND(amount)} ({percentage.toFixed(0)}%)
                                                </span>
                                            </div>
                                            <div className="w-full bg-muted rounded-sm h-2 pixel-corners-sm overflow-hidden">
                                                <div
                                                    className="h-full bg-primary transition-all"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground text-center py-4">
                                No data available
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
