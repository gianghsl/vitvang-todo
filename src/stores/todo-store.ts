import { create } from 'zustand'
import { todoService } from '@/services/todo-service'
import type { Todo, TodoFilter, TodoStats, UpdateTodoRequest, CreateTodoRequest } from '@/types/todo'

interface TodoState {
    todos: Todo[]
    filter: TodoFilter
    isLoading: boolean
    error: string | null

    // Actions
    fetchTodos: () => Promise<void>
    setTodos: (todos: Todo[]) => void
    addTodo: (todo: CreateTodoRequest) => Promise<void>
    updateTodo: (id: string, updates: UpdateTodoRequest) => Promise<void>
    deleteTodo: (id: string) => Promise<void>
    toggleTodo: (id: string) => Promise<void>
    setFilter: (filter: TodoFilter) => void
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void
    reorderTodos: (todos: Todo[]) => void // Optimistic reorder

    // Computed values
    filteredTodos: () => Todo[]
    stats: () => TodoStats
}

export const useTodoStore = create<TodoState>((set, get) => ({
    todos: [],
    filter: {
        status: 'all',
        priority: 'all',
        search: ''
    },
    isLoading: false,
    error: null,

    fetchTodos: async () => {
        set({ isLoading: true, error: null })
        try {
            const todos = await todoService.getTodos()
            set({ todos, isLoading: false })
        } catch (error) {
            console.error('Failed to fetch todos:', error)
            set({ error: 'Failed to fetch todos', isLoading: false })
        }
    },

    setTodos: (todos: Todo[]) => set({ todos }),

    addTodo: async (todoData: CreateTodoRequest) => {
        set({ isLoading: true, error: null })
        try {
            const newTodo = await todoService.createTodo(todoData)
            set((state) => ({
                todos: [newTodo, ...state.todos],
                isLoading: false
            }))
        } catch (error) {
            console.error('Failed to add todo:', error)
            set({ error: 'Failed to add todo', isLoading: false })
        }
    },

    updateTodo: async (id: string, updates: UpdateTodoRequest) => {
        // Optimistic update
        const previousTodos = get().todos
        set((state) => ({
            todos: state.todos.map(todo =>
                todo.id === id ? { ...todo, ...updates } : todo
            )
        }))

        try {
            const updatedTodo = await todoService.updateTodo(id, updates)
            // Update with server response to ensure consistency
            set((state) => ({
                todos: state.todos.map(todo =>
                    todo.id === id ? updatedTodo : todo
                )
            }))
        } catch (error) {
            console.error('Failed to update todo:', error)
            set({ todos: previousTodos, error: 'Failed to update todo' })
        }
    },

    reorderTodos: (todos: Todo[]) => set({ todos }),

    deleteTodo: async (id: string) => {
        // Optimistic update
        const previousTodos = get().todos
        set((state) => ({
            todos: state.todos.filter(todo => todo.id !== id)
        }))

        try {
            await todoService.deleteTodo(id)
        } catch (error) {
            console.error('Failed to delete todo:', error)
            set({ todos: previousTodos, error: 'Failed to delete todo' })
        }
    },

    toggleTodo: async (id: string) => {
        const todo = get().todos.find(t => t.id === id)
        if (!todo) return

        // Optimistic update
        const previousTodos = get().todos
        set((state) => ({
            todos: state.todos.map(t =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        }))

        try {
            await todoService.updateTodo(id, { completed: !todo.completed })
        } catch (error) {
            console.error('Failed to toggle todo:', error)
            set({ todos: previousTodos, error: 'Failed to toggle todo' })
        }
    },

    setFilter: (filter: TodoFilter) => set({ filter }),

    setLoading: (loading: boolean) => set({ isLoading: loading }),

    setError: (error: string | null) => set({ error }),

    filteredTodos: () => {
        const { todos, filter } = get()

        return todos
            .filter(todo => {
                // Filter by status
                if (filter.status === 'completed' && !todo.completed) return false
                if (filter.status === 'pending' && todo.completed) return false

                // Filter by priority
                if (filter.priority !== 'all' && todo.priority !== filter.priority) return false

                // Filter by date
                if (filter.date && todo.dueDate) {
                    const filterDate = new Date(filter.date).toDateString()
                    const todoDate = new Date(todo.dueDate).toDateString()
                    if (filterDate !== todoDate) return false
                } else if (filter.date && !todo.dueDate) {
                    return false
                }

                // Filter by search term
                if (filter.search) {
                    const searchTerm = filter.search.toLowerCase()
                    return (
                        todo.title.toLowerCase().includes(searchTerm) ||
                        (todo.description && todo.description.toLowerCase().includes(searchTerm))
                    )
                }

                return true
            })
            .sort((a, b) => a.position - b.position)
    },

    stats: () => {
        const { todos } = get()

        return {
            total: todos.length,
            completed: todos.filter(todo => todo.completed).length,
            pending: todos.filter(todo => !todo.completed).length,
            highPriority: todos.filter(todo => todo.priority === 'high').length,
            mediumPriority: todos.filter(todo => todo.priority === 'medium').length,
            lowPriority: todos.filter(todo => todo.priority === 'low').length
        }
    }
}))