import axios from 'axios';
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '@/types/todo';

const API_URL = '/api/todos';

export const todoService = {
    getTodos: async (): Promise<Todo[]> => {
        const response = await axios.get(API_URL);
        return response.data;
    },

    createTodo: async (todo: CreateTodoRequest): Promise<Todo> => {
        const response = await axios.post(API_URL, todo);
        return response.data;
    },

    updateTodo: async (id: string, updates: UpdateTodoRequest): Promise<Todo> => {
        const response = await axios.patch(`${API_URL}/${id}`, updates);
        return response.data;
    },

    deleteTodo: async (id: string): Promise<void> => {
        await axios.delete(`${API_URL}/${id}`);
    }
};
