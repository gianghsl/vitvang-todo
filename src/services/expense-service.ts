import axios from 'axios'
import type { Expense, CreateExpenseRequest, UpdateExpenseRequest, ExpenseFilter } from '@/types/expense'

const API_URL = '/api/expenses'

export const expenseService = {
    getExpenses: async (filter?: ExpenseFilter & { page?: number; limit?: number; category?: string }) => {
        const params = new URLSearchParams()

        // Date filtering
        if (filter?.startDate) params.append('startDate', filter.startDate)
        if (filter?.endDate) params.append('endDate', filter.endDate)

        // Pagination
        if (filter?.page) params.append('page', filter.page.toString())
        if (filter?.limit) params.append('limit', filter.limit.toString())

        // Category filtering
        if (filter?.category) params.append('category', filter.category)
        if (filter?.categories && filter.categories.length > 0) {
            filter.categories.forEach(cat => params.append('categories', cat))
        }

        // Amount filtering
        if (filter?.minAmount !== undefined) params.append('minAmount', filter.minAmount.toString())
        if (filter?.maxAmount !== undefined) params.append('maxAmount', filter.maxAmount.toString())

        // Search
        if (filter?.search) params.append('search', filter.search)

        const response = await axios.get<{
            expenses: Expense[]
            pagination: {
                page: number
                limit: number
                total: number
                pages: number
            }
        }>(`${API_URL}?${params.toString()}`)

        return response.data
    },

    createExpense: async (expense: CreateExpenseRequest) => {
        const response = await axios.post<Expense>(API_URL, expense)
        return response.data
    },

    updateExpense: async (id: string, expense: UpdateExpenseRequest) => {
        const response = await axios.put<Expense>(`${API_URL}/${id}`, expense)
        return response.data
    },

    deleteExpense: async (id: string) => {
        const response = await axios.delete<{ message: string }>(`${API_URL}/${id}`)
        return response.data
    },

    // Bulk operations
    bulkDelete: async (ids: string[]) => {
        const response = await axios.delete(`${API_URL}/bulk`, { data: { ids } })
        return response.data
    },

    // Statistics
    getStats: async (filter?: ExpenseFilter) => {
        const params = new URLSearchParams()
        if (filter?.startDate) params.append('startDate', filter.startDate)
        if (filter?.endDate) params.append('endDate', filter.endDate)

        const response = await axios.get(`${API_URL}/stats?${params.toString()}`)
        return response.data
    }
}
