import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectToDatabase from '@/lib/db';
import Expense from '@/models/Expense';
import { z } from 'zod';
import { getAuthUserId } from '@/lib/auth-helpers';

// Schema tối giản cho expense mới
const simpleExpenseSchema = z.object({
    title: z.string().min(1, 'Tiêu đề là bắt buộc').max(100, 'Tiêu đề quá dài'),
    amount: z.number().min(1000, 'Số tiền tối thiểu là 1.000 ₫'),
    category: z.enum(['food', 'transport', 'entertainment', 'utilities', 'shopping', 'health', 'education', 'other']).optional(),
    description: z.string().max(200, 'Mô tả quá dài').optional(),
    date: z.string().optional(),
});

export async function POST(req: Request) {
    try {
        const userId = await getAuthUserId();

        if (!userId) {
            return NextResponse.json(
                { error: 'Vui lòng đăng nhập để sử dụng tính năng này' },
                { status: 401 }
            );
        }

        const body = await req.json();

        // Validate với schema tối giản
        const validationResult = simpleExpenseSchema.safeParse(body);
        if (!validationResult.success) {
            return NextResponse.json(
                {
                    error: 'Dữ liệu không hợp lệ',
                    details: validationResult.error.issues,
                    message: 'Vui lòng kiểm tra lại: ' + validationResult.error.issues.map(issue => issue.message).join(', ')
                },
                { status: 400 }
            );
        }

        // Chỉ lấy các trường cần thiết
        const { title, amount, category, description, date } = validationResult.data;

        await connectToDatabase();

        const expense = await Expense.create({
            userId,
            title: title.trim(),
            amount: Number(amount),
            date: date ? new Date(date) : new Date(),
            category: category || 'other', // Default category
            description: description?.trim() || '',
        });

        return NextResponse.json(expense, { status: 201 });
    } catch (error) {
        console.error('[EXPENSE_SIMPLE_POST]', error);

        if (error instanceof Error) {
            if (error.message.includes('duplicate key')) {
                return NextResponse.json(
                    { error: 'Chi tiêu này đã tồn tại' },
                    { status: 409 }
                );
            }
        }

        return NextResponse.json(
            { error: 'Không thể tạo chi tiêu. Vui lòng thử lại.' },
            { status: 500 }
        );
    }
}