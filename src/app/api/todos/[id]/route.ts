import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectToDatabase from '@/lib/db';
import Todo from '@/models/Todo';

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        // const { userId } = await auth();
        const userId = 'user_1'; // Hardcoded for dev
        const { id } = await params;

        if (!userId) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        const body = await req.json();
        const { title, description, completed, priority, dueDate, position, time, cost } = body;

        await connectToDatabase();

        const todo = await Todo.findOne({ _id: id, userId });

        if (!todo) {
            return new NextResponse('Not Found', { status: 404 });
        }

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            {
                title,
                description,
                completed,
                priority,
                dueDate,
                position,
                time,
                cost,
            },
            { new: true }
        );

        return NextResponse.json(updatedTodo);
    } catch (error) {
        console.error('[TODO_PATCH]', error);
        return new NextResponse('Internal Error', { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        // const { userId } = await auth();
        const userId = 'user_1'; // Hardcoded for dev
        const { id } = await params;

        if (!userId) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        await connectToDatabase();

        const todo = await Todo.findOne({ _id: id, userId });

        if (!todo) {
            return new NextResponse('Not Found', { status: 404 });
        }

        await Todo.findByIdAndDelete(id);

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error('[TODO_DELETE]', error);
        return new NextResponse('Internal Error', { status: 500 });
    }
}
