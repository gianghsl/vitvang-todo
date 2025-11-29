'use client';

import { useExpenseStore } from '@/stores/expense-store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts'



const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#8dd1e1'];

export function ExpenseChart() {
    const { getStats } = useExpenseStore()
    const stats = getStats()
    // const [period, setPeriod] = useState('daily')

    const dailyData = Object.entries(stats.daily).map(([date, amount]) => ({
        name: date,
        amount
    })).sort((a, b) => new Date(a.name).getTime() - new Date(b.name).getTime())

    const categoryData = Object.entries(stats.byCategory).map(([name, value]) => ({
        name,
        value
    }))

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="pixel-card pixel-shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground pixel-font">
                            TOTAL SPENDING
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold pixel-font">
                            ${stats.total.toFixed(2)}
                        </div>
                    </CardContent>
                </Card>
                <Card className="pixel-card pixel-shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground pixel-font">
                            AVG. DAILY
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold pixel-font">
                            ${dailyData.length ? (stats.total / dailyData.length).toFixed(2) : '0.00'}
                        </div>
                    </CardContent>
                </Card>
                <Card className="pixel-card pixel-shadow-sm">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground pixel-font">
                            TOP CATEGORY
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold pixel-font">
                            {categoryData.length > 0
                                ? categoryData.sort((a, b) => b.value - a.value)[0].name.toUpperCase()
                                : 'N/A'}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="pixel-card pixel-shadow-md">
                    <CardHeader>
                        <CardTitle className="pixel-font">SPENDING TREND</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={dailyData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis
                                        dataKey="name"
                                        tick={{ fontSize: 12, fontFamily: 'var(--font-pixel)' }}
                                    />
                                    <YAxis
                                        tick={{ fontSize: 12, fontFamily: 'var(--font-pixel)' }}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            border: '2px solid #000',
                                            fontFamily: 'var(--font-pixel)'
                                        }}
                                    />
                                    <Bar dataKey="amount" fill="#8884d8" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="pixel-card pixel-shadow-md">
                    <CardHeader>
                        <CardTitle className="pixel-font">BY CATEGORY</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }: { name?: string, percent?: number }) => `${name || ''} ${((percent || 0) * 100).toFixed(0)}%`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            border: '2px solid #000',
                                            fontFamily: 'var(--font-pixel)'
                                        }}
                                    />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
