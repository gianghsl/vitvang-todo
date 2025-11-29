import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Expense from '@/models/Expense';
import { z } from 'zod';
import { getAuthUserId } from '@/lib/auth-helpers';

// Partial validation schema for updates
const expenseUpdateSchema = z.object({
    title: z.string().min(1, 'Title is required').max(100, 'Title too long').optional(),
    amount: z.number().min(0.01, 'Amount must be greater than 0').optional(),
    date: z.string().optional(),
    category: z.enum(['food', 'transport', 'entertainment', 'utilities', 'shopping', 'health', 'education', 'other']).optional(),
    description: z.string().max(500, 'Description too long').optional(),
}).partial();

export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await getAuthUserId();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized - Please sign in' },
                { status: 401 }
            );
        }

        const body = await req.json();
        const { id } = await params;

        // Validate input data
        const validationResult = expenseUpdateSchema.safeParse(body);
        if (!validationResult.success) {
            return NextResponse.json(
                { error: 'Invalid input data', details: validationResult.error.issues },
                { status: 400 }
            );
        }

        await connectToDatabase();

        // Prepare update object
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const updateData: any = {};
        const validatedData = validationResult.data;

        if (validatedData.title !== undefined) {
            updateData.title = validatedData.title.trim();
        }
        if (validatedData.amount !== undefined) {
            updateData.amount = Number(validatedData.amount);
        }
        if (validatedData.date !== undefined) {
            updateData.date = new Date(validatedData.date);
        }
        if (validatedData.category !== undefined) {
            updateData.category = validatedData.category;
        }
        if (validatedData.description !== undefined) {
            updateData.description = validatedData.description.trim();
        }

        const expense = await Expense.findOneAndUpdate(
            { _id: id, userId },
            updateData,
            { new: true, runValidators: true }
        );

        if (!expense) {
            return NextResponse.json(
                { error: 'Expense not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(expense);
    } catch (error) {
        console.error('[EXPENSE_PUT]', error);

        if (error instanceof Error) {
            if (error.message.includes('Cast to ObjectId failed')) {
                return NextResponse.json(
                    { error: 'Invalid expense ID' },
                    { status: 400 }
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
            { error: 'Failed to update expense' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const userId = await getAuthUserId();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized - Please sign in' },
                { status: 401 }
            );
        }

        const { id } = await params;

        await connectToDatabase();

        const expense = await Expense.findOneAndDelete({ _id: id, userId });

        if (!expense) {
            return NextResponse.json(
                { error: 'Expense not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: 'Expense deleted successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('[EXPENSE_DELETE]', error);

        if (error instanceof Error) {
            if (error.message.includes('Cast to ObjectId failed')) {
                return NextResponse.json(
                    { error: 'Invalid expense ID' },
                    { status: 400 }
                );
            }
        }

        return NextResponse.json(
            { error: 'Failed to delete expense' },
            { status: 500 }
        );
    }
}