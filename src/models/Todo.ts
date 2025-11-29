import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITodo extends Document {
    userId: string;
    title: string;
    description?: string;
    completed: boolean;
    priority: 'low' | 'medium' | 'high';
    dueDate?: Date;
    position: number;
    createdAt: Date;
    updatedAt: Date;
    time?: string;
    cost?: number;
}

const TodoSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        completed: { type: Boolean, default: false },
        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium',
        },
        dueDate: { type: Date },
        position: { type: Number, default: 0 },
        userId: { type: String, required: true, index: true },
        time: { type: String },
        cost: { type: Number },
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: function (doc, ret: Record<string, unknown>) {
                ret.id = ret._id;
                delete ret._id;
                delete ret.__v;
            },
        },
    }
);

// Prevent overwriting model during hot reload
const Todo: Model<ITodo> = mongoose.models.Todo || mongoose.model<ITodo>('Todo', TodoSchema);

export default Todo;
