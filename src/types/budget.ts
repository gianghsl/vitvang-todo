export interface Budget {
    id: string
    category: string
    amount: number
    period: 'monthly' | 'yearly'
    userId: string
    createdAt: string
    updatedAt: string
}

export interface CreateBudgetRequest {
    category: string
    amount: number
    period: 'monthly' | 'yearly'
}

export interface UpdateBudgetRequest {
    amount?: number
    period?: 'monthly' | 'yearly'
}

export interface BudgetWithSpending extends Budget {
    spent: number
    remaining: number
    percentage: number
}
