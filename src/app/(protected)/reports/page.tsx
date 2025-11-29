'use client'

import React from 'react'
import { useTodoStore } from '@/stores/todo-store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, ResponsiveContainer } from 'recharts'
import { cn } from '@/lib/utils'

function startOfDay(d: Date) {
    const x = new Date(d)
    x.setHours(0, 0, 0, 0)
    return x
}


function startOfWeek(d: Date) {
    const date = new Date(d)
    const day = (date.getDay() + 6) % 7 // Monday as start
    date.setDate(date.getDate() - day)
    return startOfDay(date)
}

function endOfWeek(d: Date) {
    const s = startOfWeek(d)
    const e = new Date(s)
    e.setDate(e.getDate() + 6)
    e.setHours(23, 59, 59, 999)
    return e
}


function endOfMonth(d: Date) {
    return new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999)
}


function calcDailyStreak(completedDates: Date[]) {
    if (completedDates.length === 0) return { current: 0, longest: 0 }
    // normalize to unique days sorted desc
    const days = Array.from(new Set(completedDates.map(d => startOfDay(d).getTime()))).sort((a, b) => b - a)
    const today = startOfDay(new Date()).getTime()

    let current = 0
    let longest = 0
    let prevDay = days[0]

    // compute longest streak (consecutive days)
    let tmp = 1
    for (let i = 1; i < days.length; i++) {
        if (days[i] === prevDay - 24 * 3600 * 1000) {
            tmp++
        } else if (days[i] === prevDay) {
            // same day (shouldn't happen due to Set) but safe
        } else {
            longest = Math.max(longest, tmp)
            tmp = 1
        }
        prevDay = days[i]
    }
    longest = Math.max(longest, tmp)

    // compute current streak ending today or yesterday
    // If no completion today, but had yesterday, streak continues as of yesterday
    const setDays = new Set(days)
    if (setDays.has(today)) {
        // count back from today
        let t = today
        while (setDays.has(t)) { current++; t -= 24 * 3600 * 1000 }
    } else if (setDays.has(today - 24 * 3600 * 1000)) {
        let t = today - 24 * 3600 * 1000
        while (setDays.has(t)) { current++; t -= 24 * 3600 * 1000 }
    } else {
        current = 0
    }

    return { current, longest }
}

function aggregateBy(
    completedDates: Date[],
    view: 'week' | 'month' | 'year'
) {
    const now = new Date()
    if (view === 'week') {
        // last 12 weeks
        const buckets: { key: string; label: string; start: Date; end: Date; count: number }[] = []
        // eslint-disable-next-line prefer-const
        let cursor = startOfWeek(now)
        for (let i = 0; i < 12; i++) {
            const start = new Date(cursor)
            const end = endOfWeek(cursor)
            const label = `${start.getDate()}/${start.getMonth() + 1}`
            buckets.unshift({ key: start.toISOString(), label, start, end, count: 0 })
            cursor.setDate(cursor.getDate() - 7)
        }
        completedDates.forEach(dt => {
            for (const b of buckets) {
                if (dt >= b.start && dt <= b.end) { b.count++; break }
            }
        })
        return buckets.map(b => ({ label: b.label, value: b.count }))
    }
    if (view === 'month') {
        // last 12 months
        const buckets: { label: string; start: Date; end: Date; count: number }[] = []
        let y = now.getFullYear(); let m = now.getMonth()
        for (let i = 0; i < 12; i++) {
            const start = new Date(y, m, 1)
            const end = endOfMonth(start)
            const label = `${m + 1}/${String(y).slice(-2)}`
            buckets.unshift({ label, start, end, count: 0 })
            m--; if (m < 0) { m = 11; y-- }
        }
        completedDates.forEach(dt => {
            for (const b of buckets) { if (dt >= b.start && dt <= b.end) { b.count++; break } }
        })
        return buckets.map(b => ({ label: b.label, value: b.count }))
    }
    // year: last 5 years
    const buckets: { label: string; start: Date; end: Date; count: number }[] = []
    const y = now.getFullYear()
    for (let i = 0; i < 5; i++) {
        const start = new Date(y - (4 - i), 0, 1)
        const end = new Date(y - (4 - i), 11, 31, 23, 59, 59, 999)
        const label = String(y - (4 - i))
        buckets.push({ label, start, end, count: 0 })
    }
    completedDates.forEach(dt => {
        for (const b of buckets) { if (dt >= b.start && dt <= b.end) { b.count++; break } }
    })
    return buckets.map(b => ({ label: b.label, value: b.count }))
}

export default function ReportsPage() {
    const todos = useTodoStore(s => s.todos)
    const completed = React.useMemo(() => todos.filter(t => t.completed), [todos])
    const completedDates = React.useMemo(() => completed.map(t => new Date(t.updatedAt || t.dueDate || t.createdAt)), [completed])

    const { current, longest } = React.useMemo(() => calcDailyStreak(completedDates), [completedDates])

    const [view, setView] = React.useState<'week' | 'month' | 'year'>('week')
    const data = React.useMemo(() => aggregateBy(completedDates, view), [completedDates, view])

    const totalCompleted = completed.length

    const chartConfig = {
        completed: {
            label: 'Completed',
            color: 'hsl(var(--primary))'
        }
    }

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="pixel-corners">
                    <CardHeader>
                        <CardTitle className="pixel-font">Tổng task hoàn thành</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{totalCompleted}</div>
                        <p className="text-sm text-muted-foreground">Tính từ trước đến nay</p>
                    </CardContent>
                </Card>
                <Card className="pixel-corners">
                    <CardHeader>
                        <CardTitle className="pixel-font">Streak hiện tại</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{current} ngày</div>
                        <p className="text-sm text-muted-foreground">Liên tiếp có ít nhất 1 task hoàn thành</p>
                    </CardContent>
                </Card>
                <Card className="pixel-corners">
                    <CardHeader>
                        <CardTitle className="pixel-font">Streak dài nhất</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{longest} ngày</div>
                        <p className="text-sm text-muted-foreground">Kỷ lục cá nhân</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="pixel-corners">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="pixel-font">Biểu đồ hoàn thành</CardTitle>
                        <Tabs value={view} onValueChange={(v) => setView(v as 'week' | 'month' | 'year')}>
                            <TabsList>
                                <TabsTrigger value="week">Tuần</TabsTrigger>
                                <TabsTrigger value="month">Tháng</TabsTrigger>
                                <TabsTrigger value="year">Năm</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="w-full h-[320px]">
                        <ResponsiveContainer>
                            {view === 'year' ? (
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="label" />
                                    <YAxis allowDecimals={false} />
                                    <Bar dataKey="value" name="Completed" fill="var(--color-completed, hsl(var(--primary)))" />
                                    <ChartTooltip content={<ChartTooltipContent />} />
                                    <ChartLegend content={<ChartLegendContent payload={[]} />} />
                                </BarChart>
                            ) : (
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="label" />
                                    <YAxis allowDecimals={false} />
                                    <Line type="monotone" dataKey="value" name="Completed" stroke="hsl(var(--primary))" strokeWidth={2} dot />
                                    <ChartTooltip content={<ChartTooltipContent />} />
                                    <ChartLegend content={<ChartLegendContent payload={[]} />} />
                                </LineChart>
                            )}
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="pixel-corners">
                <CardHeader>
                    <CardTitle className="pixel-font">Danh sách task đã hoàn thành gần đây</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2 max-h-80 overflow-auto pr-2">
                        {completed
                            .slice()
                            .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
                            .slice(0, 20)
                            .map(t => (
                                <div key={t.id} className="flex items-center justify-between p-2 rounded-md border">
                                    <div>
                                        <div className="font-medium">{t.title}</div>
                                        <div className="text-xs text-muted-foreground">Hoàn thành: {new Date(t.updatedAt).toLocaleString()}</div>
                                    </div>
                                    <div className={cn('text-xs px-2 py-1 rounded pixel-corners',
                                        t.priority === 'high' ? 'bg-red-100 text-red-700' : t.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                                    )}>{t.priority}</div>
                                </div>
                            ))}
                        {completed.length === 0 && (
                            <div className="text-muted-foreground text-sm">Chưa có task nào được hoàn thành.</div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
