import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../app/store";
import { useState } from "react";
import { addTask, removeTask, toggleTask, updateTask } from "./taskSlice";

const TaskManager = () => {
    const tasks = useSelector((state: RootState) => state.tasks.tasks);
    const dispatch: AppDispatch = useDispatch();
    const [taskInput, setTaskInput] = useState("");
    const [editId, setEditId] = useState<number | null>(null);

    const handleAddTask = () => {
        if (taskInput.trim() !== "") {
            if(editId){
                dispatch(updateTask({id: editId, title: taskInput}));
                setEditId(null);
            }
            else{
                dispatch(addTask(taskInput));
            }
            setTaskInput("");
        }
    };

    const handleEdit = (id:number, title:string) => {
        setEditId(id);
        setTaskInput(title);
    };

    return (
        <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
                Task Manager ✅
            </h2>

            {/* Input + Button */}
            <div className="flex gap-2 mb-6">
                <input
                    type="text"
                    value={taskInput}
                    placeholder="Enter a new task..."
                    onChange={(e) => setTaskInput(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                    onClick={handleAddTask}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    {editId ? "Update" : "Add"}
                </button>
            </div>

            {/* Task List */}
            <ul className="space-y-3">
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        className="flex justify-between items-center p-3 bg-gray-100 rounded-lg shadow-sm"
                    >
                        <span
                            className={`flex-1 ${task.completed ? "line-through text-gray-500" : "text-gray-800"
                                }`}
                        >
                            {task.title}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => dispatch(toggleTask(task.id))}
                                className={`px-3 py-1 rounded-lg text-sm font-medium transition ${task.completed
                                        ? "bg-yellow-400 hover:bg-yellow-500 text-white"
                                        : "bg-green-500 hover:bg-green-600 text-white"
                                    }`}
                            >
                                {task.completed ? "Undo" : "Complete"}
                            </button>
                            <button
                                onClick={() => handleEdit(task.id, task.title)}
                                className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium transition"
                            >
                                Update
                            </button>
                            <button
                                onClick={() => dispatch(removeTask(task.id))}
                                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition"
                            >
                                Remove
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Empty State */}
            {tasks.length === 0 && (
                <p className="text-center text-gray-500 mt-4">
                    No tasks yet. Add one above! 🚀
                </p>
            )}
        </div>
    );
};

export default TaskManager;
