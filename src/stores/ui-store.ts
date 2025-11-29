import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
    theme: 'light' | 'dark' | 'system'
    isLoading: boolean
    notifications: Notification[]

    // Actions
    setTheme: (theme: 'light' | 'dark' | 'system') => void
    setLoading: (loading: boolean) => void
    addNotification: (notification: Omit<Notification, 'id'>) => void
    removeNotification: (id: string) => void
    clearNotifications: () => void
}

interface Notification {
    id: string
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message?: string
    duration?: number
}

export const useUIStore = create<UIState>()(
    persist(
        (set, get) => ({
            theme: 'system',
            isLoading: false,
            notifications: [],

            setTheme: (theme) => set({ theme }),

            setLoading: (loading) => set({ isLoading: loading }),

            addNotification: (notification) => {
                const id = Date.now().toString()
                const newNotification = { ...notification, id }

                set((state) => ({
                    notifications: [...state.notifications, newNotification]
                }))

                // Auto remove notification after duration
                if (notification.duration !== 0) {
                    setTimeout(() => {
                        get().removeNotification(id)
                    }, notification.duration || 5000)
                }
            },

            removeNotification: (id) => set((state) => ({
                notifications: state.notifications.filter(n => n.id !== id)
            })),

            clearNotifications: () => set({ notifications: [] })
        }),
        {
            name: 'ui-storage',
            partialize: (state) => ({
                theme: state.theme
            })
        }
    )
)