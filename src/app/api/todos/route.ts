import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Todo from '@/models/Todo';
import { z } from 'zod';
import { getAuthUserId } from '@/lib/auth-helpers';

// Validation schema for todos
const todoSchema = z.object({
    title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
    description: z.string().max(1000, 'Description too long').optional(),
    priority: z.enum(['low', 'medium', 'high']).default('medium'),
    dueDate: z.string().optional(),
    time: z.string().optional(),
    cost: z.number().min(0, 'Cost cannot be negative').optional(),
});

export async function GET() {
    try {
        const userId = await getAuthUserId();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized - Please sign in' },
                { status: 401 }
            );
        }

        await connectToDatabase();

        const todos = await Todo.find({ userId }).sort({ position: 1, createdAt: -1 });

        return NextResponse.json(todos);
    } catch (error) {
        console.error('[TODOS_GET]', error);
        return NextResponse.json(
            { error: 'Failed to fetch todos' },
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
        const validationResult = todoSchema.safeParse(body);
        if (!validationResult.success) {
            return NextResponse.json(
                { error: 'Invalid input data', details: validationResult.error.issues },
                { status: 400 }
            );
        }

        const { title, description, priority, dueDate, time, cost } = validationResult.data;

        await connectToDatabase();

        // Get the highest position to append the new todo at the end
        const lastTodo = await Todo.findOne({ userId }).sort({ position: -1 });
        const position = lastTodo ? lastTodo.position + 1 : 0;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const todoData: any = {
            userId,
            title: title.trim(),
            description: description?.trim() || '',
            priority,
            time,
            cost: cost || 0,
            position,
            completed: false,
        };

        // Only include dueDate if it exists
        if (dueDate) {
            todoData.dueDate = new Date(dueDate);
        }

        const todo = await Todo.create(todoData);

        return NextResponse.json(todo, { status: 201 });
    } catch (error) {
        console.error('[TODOS_POST]', error);

        if (error instanceof Error) {
            if (error.message.includes('validation failed')) {
                return NextResponse.json(
                    { error: 'Validation failed', details: error.message },
                    { status: 400 }
                );
            }
        }

        return NextResponse.json(
            { error: 'Failed to create todo' },
            { status: 500 }
        );
    }
}
