// Valid expense categories matching backend validation
export type ExpenseCategory =
    | 'food'
    | 'transport'
    | 'entertainment'
    | 'utilities'
    | 'shopping'
    | 'health'
    | 'education'
    | 'other'

export interface Expense {
    id: string
    title: string
    description?: string
    amount: number
    date: string
    category: ExpenseCategory
    userId: string
    currency: string // Thêm currency field
    createdAt: string
    updatedAt: string
}

export interface CreateExpenseRequest {
    title: string
    description?: string
    amount: number
    date: string
    category: ExpenseCategory
}

export interface UpdateExpenseRequest {
    title?: string
    description?: string
    amount?: number
    date?: string
    category?: ExpenseCategory
}

export interface ExpenseFilter {
    startDate?: string
    endDate?: string
    category?: string
    categories?: string[]
    search?: string
    minAmount?: number
    maxAmount?: number
    page?: number
    limit?: number
}

export interface ExpenseSortOption {
    field: 'date' | 'amount' | 'title' | 'category'
    direction: 'asc' | 'desc'
}

export interface ExpensePagination {
    page: number
    pageSize: number
    total: number
    totalPages: number
}

export interface ExpenseStats {
    total: number
    byCategory: Record<string, number>
    daily: Record<string, number>
    monthly: Record<string, number>
    count: number
    avgDaily: number
    topCategory: string
}

