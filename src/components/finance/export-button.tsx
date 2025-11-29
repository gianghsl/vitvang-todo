'use client';

import { useState } from 'react'
import { useExpenseStore } from '@/stores/expense-store'
import { Button } from '@/components/ui/button'
import { Download, FileText, FileSpreadsheet } from 'lucide-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { format } from 'date-fns'
import { formatVND } from '@/lib/currency'

export function ExportButton() {
    const { getFilteredExpenses } = useExpenseStore()
    const [isExporting, setIsExporting] = useState(false)

    const exportToCSV = () => {
        setIsExporting(true)
        try {
            const expenses = getFilteredExpenses()

            // CSV Headers
            const headers = ['Date', 'Title', 'Description', 'Category', 'Amount']

            // CSV Rows
            const rows = expenses.map(expense => [
                format(new Date(expense.date), 'yyyy-MM-dd'),
                `"${expense.title.replace(/"/g, '""')}"`,
                `"${(expense.description || '').replace(/"/g, '""')}"`,
                expense.category,
                `${formatVND(expense.amount)}`
            ])

            // Combine
            const csvContent = [
                headers.join(','),
                ...rows.map(row => row.join(','))
            ].join('\n')

            // Download
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
            const link = document.createElement('a')
            const url = URL.createObjectURL(blob)
            link.setAttribute('href', url)
            link.setAttribute('download', `expenses_${format(new Date(), 'yyyy-MM-dd')}.csv`)
            link.style.visibility = 'hidden'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } catch (error) {
            console.error('Export failed:', error)
            alert('Export failed. Please try again.')
        } finally {
            setIsExporting(false)
        }
    }

    const exportToJSON = () => {
        setIsExporting(true)
        try {
            const expenses = getFilteredExpenses()
            const jsonContent = JSON.stringify(expenses, null, 2)

            const blob = new Blob([jsonContent], { type: 'application/json' })
            const link = document.createElement('a')
            const url = URL.createObjectURL(blob)
            link.setAttribute('href', url)
            link.setAttribute('download', `expenses_${format(new Date(), 'yyyy-MM-dd')}.json`)
            link.style.visibility = 'hidden'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } catch (error) {
            console.error('Export failed:', error)
            alert('Export failed. Please try again.')
        } finally {
            setIsExporting(false)
        }
    }

    const expenses = getFilteredExpenses()
    const hasExpenses = expenses.length > 0

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    disabled={!hasExpenses || isExporting}
                    className="pixel-button pixel-corners pixel-font text-xs"
                >
                    <Download className="h-3 w-3 mr-1" />
                    {isExporting ? 'EXPORTING...' : 'EXPORT'}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="pixel-card">
                <DropdownMenuItem onClick={exportToCSV} className="pixel-font text-xs cursor-pointer">
                    <FileSpreadsheet className="h-3 w-3 mr-2" />
                    Export as CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportToJSON} className="pixel-font text-xs cursor-pointer">
                    <FileText className="h-3 w-3 mr-2" />
                    Export as JSON
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
