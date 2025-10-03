import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Task = {
    id: number;
    title: string;
    completed: boolean;
};

type TaskState = {
    tasks: Task[];
};

const initialState: TaskState = {
    tasks: [],
};

const taskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {
        addTask: (state, action: PayloadAction<string>) => {
            const newTask: Task = {
                id: Date.now(),
                title: action.payload,
                completed: false
            };
            state.tasks.push(newTask);
        },
        toggleTask: (state, action: PayloadAction<number>) => {
            const task = state.tasks.find((t) => t.id === action.payload);
            if (task) {
                task.completed = !task.completed;
            }
        },
        removeTask: (state, action: PayloadAction<number>) => {
            state.tasks = state.tasks.filter((t) => t.id !== action.payload);
        },
        updateTask: (state, action: PayloadAction<{ id: number, title: string }>) => {
            const task = state.tasks.find((t) => t.id === action.payload.id);
            if (task) {
                task.title = action.payload.title;
            }
        }
    }
});

export const { addTask, toggleTask, removeTask, updateTask } = taskSlice.actions;
export default taskSlice.reducer;