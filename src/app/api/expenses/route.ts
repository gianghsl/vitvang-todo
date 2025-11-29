import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Expense from '@/models/Expense';
import { z } from 'zod';
import { getAuthUserId } from '@/lib/auth-helpers';

// Validation schema for expenses
const expenseSchema = z.object({
    title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
    amount: z.number().min(0.01, 'Amount must be greater than 0'),
    date: z.string().optional(),
    category: z.enum(['food', 'transport', 'entertainment', 'utilities', 'shopping', 'health', 'education', 'other']),
    description: z.string().max(500, 'Description too long').optional(),
});

export async function GET(req: Request) {
    try {
        const userId = await getAuthUserId();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized - Please sign in' },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(req.url);
        const startDate = searchParams.get('startDate');
        const endDate = searchParams.get('endDate');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '50');
        const category = searchParams.get('category');
        const categories = searchParams.getAll('categories');
        const search = searchParams.get('search');
        const minAmount = searchParams.get('minAmount');
        const maxAmount = searchParams.get('maxAmount');

        await connectToDatabase();

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const query: any = { userId };

        // Date filtering
        if (startDate || endDate) {
            query.date = {};
            if (startDate) {
                const start = new Date(startDate);
                if (!isNaN(start.getTime())) {
                    query.date.$gte = start;
                }
            }
            if (endDate) {
                const end = new Date(endDate);
                end.setHours(23, 59, 59, 999); // End of day
                if (!isNaN(end.getTime())) {
                    query.date.$lte = end;
                }
            }
        }

        // Category filtering
        if (category) {
            query.category = category;
        }

        // Multiple categories filtering
        if (categories && categories.length > 0) {
            query.category = { $in: categories };
        }

        // Search filtering (title and description)
        if (search) {
            const searchRegex = new RegExp(search, 'i');
            query.$or = [
                { title: searchRegex },
                { description: searchRegex }
            ];
        }

        // Amount range filtering
        if (minAmount || maxAmount) {
            query.amount = {};
            if (minAmount) query.amount.$gte = parseFloat(minAmount);
            if (maxAmount) query.amount.$lte = parseFloat(maxAmount);
        }

        // Pagination
        const skip = (page - 1) * limit;

        const [expenses, total] = await Promise.all([
            Expense.find(query)
                .sort({ date: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit),
            Expense.countDocuments(query)
        ]);

        return NextResponse.json({
            expenses,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('[EXPENSES_GET]', error);
        return NextResponse.json(
            { error: 'Failed to fetch expenses' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const userId = await getAuthUserId();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized - Please sign in' },
                { status: 401 }
            );
        }

        const body = await req.json();

        // Validate input data
        const validationResult = expenseSchema.safeParse(body);
        if (!validationResult.success) {
            return NextResponse.json(
                {
                    error: 'Dữ liệu không hợp lệ',
                    details: validationResult.error.issues,
                    message: 'Vui lòng kiểm tra lại thông tin nhập vào. Các danh mục hợp lệ: food, transport, entertainment, utilities, shopping, health, education, other'
                },
                { status: 400 }
            );
        }

        const { title, amount, date, category, description } = validationResult.data;

        await connectToDatabase();

        // Sanitize and create expense
        const expense = await Expense.create({
            userId,
            title: title.trim(),
            amount: Number(amount),
            date: date ? new Date(date) : new Date(),
            category,
            description: description?.trim() || '',
        });

        return NextResponse.json(expense, { status: 201 });
    } catch (error) {
        console.error('[EXPENSES_POST]', error);

        if (error instanceof Error) {
            if (error.message.includes('duplicate key')) {
                return NextResponse.json(
                    { error: 'Duplicate expense entry' },
                    { status: 409 }
                );
            }
            if (error.message.includes('validation failed')) {
                return NextResponse.json(
                    { error: 'Validation failed', details: error.message },
                    { status: 400 }
                );
            }
        }

        return NextResponse.json(
            { error: 'Failed to create expense' },
            { status: 500 }
        );
    }
}
