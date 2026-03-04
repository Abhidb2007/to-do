import React, { createContext, useState, useEffect, useContext } from 'react';
import firestore from '@react-native-firebase/firestore';
import { useAuth } from './AuthContext';

export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
    id: string;
    title: string;
    description: string;
    createdAt: number;
    deadline: number;
    priority: Priority;
    isCompleted: boolean;
    userId: string;
}

interface TaskContextType {
    tasks: Task[];
    loading: boolean;
    addTask: (task: Omit<Task, 'id' | 'createdAt' | 'userId'>) => Promise<void>;
    toggleTaskCompletion: (taskId: string, currentStatus: boolean) => Promise<void>;
    deleteTask: (taskId: string) => Promise<void>;
    updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setTasks([]);
            setLoading(false);
            return;
        }

        const subscriber = firestore()
            .collection('tasks')
            .where('userId', '==', user.uid)
            .onSnapshot(querySnapshot => {
                const tasksArr: Task[] = [];
                querySnapshot.forEach(documentSnapshot => {
                    tasksArr.push({
                        id: documentSnapshot.id,
                        ...documentSnapshot.data(),
                    } as Task);
                });
                setTasks(tasksArr);
                setLoading(false);
            });

        return subscriber;
    }, [user]);

    const addTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'userId'>) => {
        if (!user) return;
        await firestore().collection('tasks').add({
            ...taskData,
            userId: user.uid,
            createdAt: Date.now(),
            isCompleted: false,
        });
    };

    const toggleTaskCompletion = async (taskId: string, currentStatus: boolean) => {
        await firestore().collection('tasks').doc(taskId).update({
            isCompleted: !currentStatus,
        });
    };

    const deleteTask = async (taskId: string) => {
        await firestore().collection('tasks').doc(taskId).delete();
    };

    const updateTask = async (taskId: string, updates: Partial<Task>) => {
        await firestore().collection('tasks').doc(taskId).update(updates);
    };

    return (
        <TaskContext.Provider
            value={{ tasks, loading, addTask, toggleTaskCompletion, deleteTask, updateTask }}>
            {children}
        </TaskContext.Provider>
    );
};

export const useTasks = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTasks must be used within a TaskProvider');
    }
    return context;
};
