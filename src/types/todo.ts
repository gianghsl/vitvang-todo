export interface Todo {
    id: string
    title: string
    description?: string
    completed: boolean
    priority: 'low' | 'medium' | 'high'
    dueDate?: string
    position: number
    createdAt: string
    updatedAt: string
    userId: string
    time?: string
    cost?: number
}

export interface CreateTodoRequest {
    title: string
    description?: string
    priority?: 'low' | 'medium' | 'high'
    dueDate?: string
    time?: string
    cost?: number
}

export interface UpdateTodoRequest {
    title?: string
    description?: string
    completed?: boolean
    priority?: 'low' | 'medium' | 'high'
    dueDate?: string
    time?: string
    cost?: number
}

export interface TodoFilter {
    status?: 'all' | 'completed' | 'pending'
    priority?: 'all' | 'low' | 'medium' | 'high'
    search?: string
    date?: string
}

export interface TodoStats {
    total: number
    completed: number
    pending: number
    highPriority: number
    mediumPriority: number
    lowPriority: number
}