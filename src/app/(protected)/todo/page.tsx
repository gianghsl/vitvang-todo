'use client'

import { useEffect, useState } from 'react'
import { TodoList } from '@/components/todo/todo-list'
import { KanbanBoard } from '@/components/todo/kanban-board'
import { CalendarView } from '@/components/todo/calendar-view'
import { WeeklyKanban } from '@/components/todo/weekly-kanban'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useUIStyle } from '@/contexts/ui-style-context'
import { useTodoStore } from '@/stores/todo-store'
import { Layout, Calendar, CheckSquare, CalendarDays } from 'lucide-react'
import { motion } from 'framer-motion'

export default function TodoPage() {
    const { uiStyle } = useUIStyle()
    const { fetchTodos } = useTodoStore()
    const [activeTab, setActiveTab] = useState('list')

    useEffect(() => {
        fetchTodos()
    }, [fetchTodos])

    return (
        <div className={`min-h-screen p-3 sm:p-6 ${uiStyle === 'pixel' ? 'pixel-bg' : ''}`}>
            <div className="absolute inset-0 bg-linear-to-br from-blue-400/5 to-purple-400/5"></div>

            {/* Background Elements */}
            {uiStyle === 'pixel' && (
                <div className="hidden lg:block">
                    <div className="absolute top-10 right-10 w-16 h-16 bg-blue-500/10 pixel-corners"></div>
                    <div className="absolute top-32 left-20 w-12 h-12 bg-green-500/10 pixel-corners"></div>
                    <div className="absolute bottom-20 right-32 w-20 h-20 bg-purple-500/10 pixel-corners"></div>
                    <div className="absolute bottom-40 left-16 w-8 h-8 bg-orange-500/10 pixel-corners"></div>
                </div>
            )}

            <div className="relative z-10">
                <div className="mb-8">
                    <h1 className={`text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-2 ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        TASK MANAGER
                    </h1>
                    <p className={`text-muted-foreground ${uiStyle === 'pixel' ? 'pixel-font' : ''}`}>
                        MANAGE YOUR TASKS EFFICIENTLY
                    </p>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className={`grid w-full grid-cols-2 lg:grid-cols-4 mb-6 h-auto ${uiStyle === 'pixel' ? 'pixel-corners' : ''}`}>
                        {[
                            { value: 'list', label: 'List View', icon: CheckSquare },
                            { value: 'kanban', label: 'Kanban Board', icon: Layout },
                            { value: 'weekly', label: 'Weekly Kanban', icon: CalendarDays },
                            { value: 'calendar', label: 'Calendar View', icon: Calendar },
                        ].map((tab) => (
                            <TabsTrigger
                                key={tab.value}
                                value={tab.value}
                                className="relative flex items-center gap-2 data-[state=active]:bg-transparent! data-[state=active]:text-white! data-[state=active]:shadow-none!"
                            >
                                {activeTab === tab.value && (
                                    <motion.div
                                        layoutId="active-tab"
                                        className="absolute inset-0 bg-blue-600 rounded-sm"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-2">
                                    <tab.icon className="h-4 w-4" />
                                    {tab.label}
                                </span>
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <TabsContent value="list" className="mt-0">
                        <TodoList />
                    </TabsContent>

                    <TabsContent value="kanban" className="mt-0">
                        <KanbanBoard />
                    </TabsContent>

                    <TabsContent value="weekly" className="mt-0">
                        <WeeklyKanban />
                    </TabsContent>

                    <TabsContent value="calendar" className="mt-0">
                        <CalendarView />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
