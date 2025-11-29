import { create } from 'zustand'
import { expenseService } from '@/services/expense-service'
import type {
    Expense,
    CreateExpenseRequest,
    UpdateExpenseRequest,
    ExpenseFilter,
    ExpenseStats,
    ExpenseSortOption,
    ExpensePagination
} from '@/types/expense'
import { useTodoStore } from './todo-store'

interface ExpenseState {
    expenses: Expense[]
    filter: ExpenseFilter
    sort: ExpenseSortOption
    pagination: ExpensePagination
    isLoading: boolean
    error: string | null

    // Actions
    fetchExpenses: (filter?: ExpenseFilter) => Promise<void>
    addExpense: (expense: CreateExpenseRequest) => Promise<void>
    updateExpense: (id: string, updates: UpdateExpenseRequest) => Promise<void>
    deleteExpense: (id: string) => Promise<void>
    setFilter: (filter: ExpenseFilter) => void
    setSort: (sort: ExpenseSortOption) => void
    setPage: (page: number) => void
    clearFilters: () => void

    // Computed
    getFilteredExpenses: () => Expense[]
    getPaginatedExpenses: () => Expense[]
    getCombinedExpenses: () => Expense[]
    getStats: () => ExpenseStats
}

export const useExpenseStore = create<ExpenseState>((set, get) => ({
    expenses: [],
    filter: {},
    sort: { field: 'date', direction: 'desc' },
    pagination: { page: 1, pageSize: 20, total: 0, totalPages: 0 },
    isLoading: false,
    error: null,

    fetchExpenses: async (filter) => {
        set({ isLoading: true, error: null })
        try {
            const { page, pageSize } = get().pagination
            const result = await expenseService.getExpenses({
                ...filter,
                page,
                limit: pageSize
            })
            set({
                expenses: result.expenses,
                pagination: {
                    ...get().pagination,
                    total: result.pagination.total,
                    totalPages: result.pagination.pages
                },
                isLoading: false
            })
        } catch (error) {
            console.error('Failed to fetch expenses:', error)
            set({ error: 'Failed to fetch expenses', isLoading: false })
        }
    },

    addExpense: async (expenseData) => {
        set({ isLoading: true, error: null })
        try {
            const newExpense = await expenseService.createExpense(expenseData)
            set((state) => ({
                expenses: [newExpense, ...state.expenses],
                isLoading: false
            }))
        } catch (error) {
            console.error('Failed to add expense:', error)
            set({ error: 'Failed to add expense', isLoading: false })
        }
    },

    updateExpense: async (id, updates) => {
        const previousExpenses = get().expenses
        set((state) => ({
            expenses: state.expenses.map(e =>
                e.id === id ? { ...e, ...updates } : e
            )
        }))

        try {
            const updatedExpense = await expenseService.updateExpense(id, updates)
            set((state) => ({
                expenses: state.expenses.map(e =>
                    e.id === id ? updatedExpense : e
                )
            }))
        } catch (error) {
            console.error('Failed to update expense:', error)
            set({ expenses: previousExpenses, error: 'Failed to update expense' })
        }
    },

    deleteExpense: async (id) => {
        const previousExpenses = get().expenses
        set((state) => ({
            expenses: state.expenses.filter(e => e.id !== id)
        }))

        try {
            await expenseService.deleteExpense(id)
        } catch (error) {
            console.error('Failed to delete expense:', error)
            set({ expenses: previousExpenses, error: 'Failed to delete expense' })
        }
    },

    setFilter: (filter) => {
        set({ filter, pagination: { ...get().pagination, page: 1 } })
        // Refetch with new filters
        get().fetchExpenses({ ...get().filter, page: 1 })
    },

    setSort: (sort) => set({ sort }),

    setPage: (page) => {
        set((state) => ({ pagination: { ...state.pagination, page } }))
        // Refetch for new page
        get().fetchExpenses({ ...get().filter, page })
    },

    clearFilters: () => {
        set({ filter: {}, pagination: { ...get().pagination, page: 1 } })
        // Refetch with cleared filters
        get().fetchExpenses({})
    },

    getCombinedExpenses: () => {
        const { expenses } = get()
        const { todos } = useTodoStore.getState()

        // Convert completed todos with cost to expense-like objects (memoized)
        const todoExpenses: Expense[] = todos
            .filter(t => t.completed && t.cost && t.cost > 0)
            .map(t => ({
                id: `todo-${t.id}`,
                title: `[Task] ${t.title}`,
                description: t.description,
                amount: t.cost || 0,
                date: t.updatedAt,
                category: 'other' as const,
                userId: t.userId,
                currency: 'VND',
                createdAt: t.createdAt,
                updatedAt: t.updatedAt
            }))

        // Combine server-side expenses (already filtered) with todo expenses
        return [...expenses, ...todoExpenses]
    },

    getFilteredExpenses: () => {
        // Server expenses are already filtered and paginated
        // Only need to apply additional client-side filters for todo expenses
        const { expenses } = get()
        const { filter, sort } = get()
        const { todos } = useTodoStore.getState()

        // Convert completed todos with cost to expense-like objects
        let todoExpenses: Expense[] = todos
            .filter(t => t.completed && t.cost && t.cost > 0)
            .map(t => ({
                id: `todo-${t.id}`,
                title: `[Task] ${t.title}`,
                description: t.description,
                amount: t.cost || 0,
                date: t.updatedAt,
                category: 'other' as const,
                userId: t.userId,
                currency: 'VND',
                createdAt: t.createdAt,
                updatedAt: t.updatedAt
            }))

        // Apply client-side filters only to todo expenses
        if (filter.search) {
            const searchLower = filter.search.toLowerCase()
            todoExpenses = todoExpenses.filter(e =>
                e.title.toLowerCase().includes(searchLower) ||
                e.description?.toLowerCase().includes(searchLower)
            )
        }

        if (filter.category && filter.category !== 'Task') {
            todoExpenses = todoExpenses.filter(e => e.category === filter.category)
        }

        if (filter.categories && filter.categories.length > 0 && !filter.categories.includes('Task')) {
            todoExpenses = todoExpenses.filter(e => filter.categories!.includes(e.category))
        }

        // Apply date range filter
        if (filter.startDate) {
            todoExpenses = todoExpenses.filter(e => new Date(e.date) >= new Date(filter.startDate!))
        }

        if (filter.endDate) {
            todoExpenses = todoExpenses.filter(e => new Date(e.date) <= new Date(filter.endDate!))
        }

        // Apply amount range filter
        if (filter.minAmount !== undefined) {
            todoExpenses = todoExpenses.filter(e => e.amount >= filter.minAmount!)
        }

        if (filter.maxAmount !== undefined) {
            todoExpenses = todoExpenses.filter(e => e.amount <= filter.maxAmount!)
        }

        // Combine server expenses (already filtered) with filtered todo expenses
        const combined = [...expenses, ...todoExpenses]

        // Apply sorting to combined results
        combined.sort((a, b) => {
            let comparison = 0
            switch (sort.field) {
                case 'date':
                    comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
                    break
                case 'amount':
                    comparison = a.amount - b.amount
                    break
                case 'title':
                    comparison = a.title.localeCompare(b.title)
                    break
                case 'category':
                    comparison = a.category.localeCompare(b.category)
                    break
            }
            return sort.direction === 'asc' ? comparison : -comparison
        })

        return combined
    },

    getPaginatedExpenses: () => {
        // Server expenses are already paginated
        // Just need to combine with todo expenses and apply pagination to them
        const { expenses } = get() // These are already paginated from server
        const { filter, sort } = get()
        const { todos } = useTodoStore.getState()

        // Convert and filter todo expenses (no pagination needed for todos since usually few)
        let todoExpenses: Expense[] = todos
            .filter(t => t.completed && t.cost && t.cost > 0)
            .map(t => ({
                id: `todo-${t.id}`,
                title: `[Task] ${t.title}`,
                description: t.description,
                amount: t.cost || 0,
                date: t.updatedAt,
                category: 'other' as const,
                userId: t.userId,
                currency: 'VND',
                createdAt: t.createdAt,
                updatedAt: t.updatedAt
            }))

        // Apply client-side filters to todo expenses
        if (filter.search) {
            const searchLower = filter.search.toLowerCase()
            todoExpenses = todoExpenses.filter(e =>
                e.title.toLowerCase().includes(searchLower) ||
                e.description?.toLowerCase().includes(searchLower)
            )
        }

        // Combine server expenses with todo expenses
        const combined = [...expenses, ...todoExpenses]

        // Apply sorting to combined results
        combined.sort((a, b) => {
            let comparison = 0
            switch (sort.field) {
                case 'date':
                    comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
                    break
                case 'amount':
                    comparison = a.amount - b.amount
                    break
                case 'title':
                    comparison = a.title.localeCompare(b.title)
                    break
                case 'category':
                    comparison = a.category.localeCompare(b.category)
                    break
            }
            return sort.direction === 'asc' ? comparison : -comparison
        })

        return combined
    },

    getStats: () => {
        const combined = get().getCombinedExpenses()

        const total = combined.reduce((sum, e) => sum + e.amount, 0)
        const count = combined.length

        const byCategory = combined.reduce((acc, e) => {
            acc[e.category] = (acc[e.category] || 0) + e.amount
            return acc
        }, {} as Record<string, number>)

        const daily = combined.reduce((acc, e) => {
            const date = new Date(e.date).toLocaleDateString()
            acc[date] = (acc[date] || 0) + e.amount
            return acc
        }, {} as Record<string, number>)

        const monthly = combined.reduce((acc, e) => {
            const month = new Date(e.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
            acc[month] = (acc[month] || 0) + e.amount
            return acc
        }, {} as Record<string, number>)

        const avgDaily = Object.keys(daily).length > 0 ? total / Object.keys(daily).length : 0

        const topCategory = Object.entries(byCategory)
            .sort(([, a], [, b]) => b - a)[0]?.[0] || 'N/A'

        return { total, byCategory, daily, monthly, count, avgDaily, topCategory }
    }
}))
