'use client';

import { useState } from 'react'
import { useExpenseStore } from '@/stores/expense-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { X, Search, Filter, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const CATEGORIES = [
    'All',
    'Food',
    'Transport',
    'Utilities',
    'Entertainment',
    'Shopping',
    'Health',
    'Education',
    'Task',
    'Other'
]

const DATE_PRESETS = [
    { label: 'All Time', value: 'all' },
    { label: 'This Week', value: 'week' },
    { label: 'This Month', value: 'month' },
    { label: 'Last Month', value: 'last-month' },
    { label: 'Custom', value: 'custom' }
]

export function ExpenseFilters() {
    const { filter, setFilter, clearFilters } = useExpenseStore()
    const [showAdvanced, setShowAdvanced] = useState(false)
    const [datePreset, setDatePreset] = useState('all')

    const [localFilters, setLocalFilters] = useState({
        search: filter.search || '',
        category: filter.category || 'All',
        startDate: filter.startDate || '',
        endDate: filter.endDate || '',
        minAmount: filter.minAmount?.toString() || '',
        maxAmount: filter.maxAmount?.toString() || ''
    })

    const getDateRange = (preset: string) => {
        const now = new Date()
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

        switch (preset) {
            case 'week': {
                const weekStart = new Date(today)
                weekStart.setDate(today.getDate() - today.getDay())
                return {
                    startDate: weekStart.toISOString().split('T')[0],
                    endDate: today.toISOString().split('T')[0]
                }
            }
            case 'month': {
                const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
                return {
                    startDate: monthStart.toISOString().split('T')[0],
                    endDate: today.toISOString().split('T')[0]
                }
            }
            case 'last-month': {
                const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1)
                const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0)
                return {
                    startDate: lastMonthStart.toISOString().split('T')[0],
                    endDate: lastMonthEnd.toISOString().split('T')[0]
                }
            }
            default:
                return { startDate: '', endDate: '' }
        }
    }

    const handleDatePresetChange = (preset: string) => {
        setDatePreset(preset)
        if (preset !== 'custom') {
            const range = getDateRange(preset)
            setLocalFilters(prev => ({
                ...prev,
                ...range
            }))
            applyFilters({ ...localFilters, ...range })
        }
    }

    const applyFilters = (filters = localFilters) => {
        setFilter({
            search: filters.search || undefined,
            category: filters.category !== 'All' ? filters.category : undefined,
            startDate: filters.startDate || undefined,
            endDate: filters.endDate || undefined,
            minAmount: filters.minAmount ? parseFloat(filters.minAmount) : undefined,
            maxAmount: filters.maxAmount ? parseFloat(filters.maxAmount) : undefined
        })
    }

    const handleClearAll = () => {
        setLocalFilters({
            search: '',
            category: 'All',
            startDate: '',
            endDate: '',
            minAmount: '',
            maxAmount: ''
        })
        setDatePreset('all')
        clearFilters()
    }

    const activeFilterCount = [
        filter.search,
        filter.category,
        filter.startDate,
        filter.endDate,
        filter.minAmount,
        filter.maxAmount
    ].filter(Boolean).length

    return (
        <Card className="pixel-card pixel-shadow-sm p-4 space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4" />
                    <h3 className="font-bold pixel-font text-sm">FILTERS</h3>
                    {activeFilterCount > 0 && (
                        <Badge variant="secondary" className="pixel-corners-sm text-[10px]">
                            {activeFilterCount}
                        </Badge>
                    )}
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        className="pixel-button text-xs h-7"
                    >
                        {showAdvanced ? 'SIMPLE' : 'ADVANCED'}
                    </Button>
                    {activeFilterCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleClearAll}
                            className="pixel-button text-xs h-7"
                        >
                            <X className="h-3 w-3 mr-1" />
                            CLEAR
                        </Button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Search */}
                <div className="space-y-1.5">
                    <Label className="pixel-font text-xs">SEARCH</Label>
                    <div className="relative">
                        <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
                        <Input
                            placeholder="Search expenses..."
                            value={localFilters.search}
                            onChange={(e) => {
                                setLocalFilters(prev => ({ ...prev, search: e.target.value }))
                                applyFilters({ ...localFilters, search: e.target.value })
                            }}
                            className="pixel-input pixel-font text-xs pl-8 h-8"
                        />
                    </div>
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                    <Label className="pixel-font text-xs">CATEGORY</Label>
                    <Select
                        value={localFilters.category}
                        onValueChange={(value) => {
                            setLocalFilters(prev => ({ ...prev, category: value }))
                            applyFilters({ ...localFilters, category: value })
                        }}
                    >
                        <SelectTrigger className="pixel-input pixel-font text-xs h-8">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {CATEGORIES.map(cat => (
                                <SelectItem key={cat} value={cat} className="text-xs">
                                    {cat.toUpperCase()}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Date Preset */}
                <div className="space-y-1.5">
                    <Label className="pixel-font text-xs">DATE RANGE</Label>
                    <Select value={datePreset} onValueChange={handleDatePresetChange}>
                        <SelectTrigger className="pixel-input pixel-font text-xs h-8">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {DATE_PRESETS.map(preset => (
                                <SelectItem key={preset.value} value={preset.value} className="text-xs">
                                    {preset.label.toUpperCase()}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {showAdvanced && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-border">
                    {/* Custom Date Range */}
                    {datePreset === 'custom' && (
                        <>
                            <div className="space-y-1.5">
                                <Label className="pixel-font text-xs">START DATE</Label>
                                <div className="relative">
                                    <Input
                                        type="date"
                                        value={localFilters.startDate}
                                        onChange={(e) => {
                                            setLocalFilters(prev => ({ ...prev, startDate: e.target.value }))
                                            applyFilters({ ...localFilters, startDate: e.target.value })
                                        }}
                                        className="pixel-input pixel-font text-xs h-8 pr-10"
                                    />
                                    <Calendar className="absolute right-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label className="pixel-font text-xs">END DATE</Label>
                                <div className="relative">
                                    <Input
                                        type="date"
                                        value={localFilters.endDate}
                                        onChange={(e) => {
                                            setLocalFilters(prev => ({ ...prev, endDate: e.target.value }))
                                            applyFilters({ ...localFilters, endDate: e.target.value })
                                        }}
                                        className="pixel-input pixel-font text-xs h-8 pr-10"
                                    />
                                    <Calendar className="absolute right-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Amount Range */}
                    <div className="space-y-1.5">
                        <Label className="pixel-font text-xs">MIN AMOUNT</Label>
                        <Input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={localFilters.minAmount}
                            onChange={(e) => {
                                setLocalFilters(prev => ({ ...prev, minAmount: e.target.value }))
                                applyFilters({ ...localFilters, minAmount: e.target.value })
                            }}
                            className="pixel-input pixel-font text-xs h-8"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="pixel-font text-xs">MAX AMOUNT</Label>
                        <Input
                            type="number"
                            step="0.01"
                            placeholder="999.99"
                            value={localFilters.maxAmount}
                            onChange={(e) => {
                                setLocalFilters(prev => ({ ...prev, maxAmount: e.target.value }))
                                applyFilters({ ...localFilters, maxAmount: e.target.value })
                            }}
                            className="pixel-input pixel-font text-xs h-8"
                        />
                    </div>
                </div>
            )}
        </Card>
    )
}
