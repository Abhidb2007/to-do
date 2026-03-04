import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { useTasks, Task, Priority } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { StackNavigationProp } from '@react-navigation/stack';
import TaskCard from '../components/TaskCard';
import Icon from 'react-native-vector-icons/MaterialIcons';

type Props = {
    navigation: StackNavigationProp<any>;
};

const DashboardScreen: React.FC<Props> = ({ navigation }) => {
    const { tasks, loading, toggleTaskCompletion, deleteTask } = useTasks();
    const { logout } = useAuth();
    const [filter, setFilter] = useState<'All' | 'Completed' | 'Pending'>('All');

    const priorityOrder: Record<Priority, number> = {
        High: 3,
        Medium: 2,
        Low: 1,
    };

    const sortedAndFilteredTasks = useMemo(() => {
        let result = tasks;

        // Filter
        if (filter === 'Completed') result = result.filter(t => t.isCompleted);
        if (filter === 'Pending') result = result.filter(t => !t.isCompleted);

        // Sort
        return result.sort((a, b) => {
            // 1. Priority (High to Low)
            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            }
            // 2. Deadline (Earliest first)
            if (a.deadline !== b.deadline) {
                return a.deadline - b.deadline;
            }
            // 3. CreatedTime (Latest first)
            return b.createdAt - a.createdAt;
        });
    }, [tasks, filter]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007bff" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Tasks</Text>
                <TouchableOpacity onPress={logout}>
                    <Icon name="logout" size={24} color="#dc3545" />
                </TouchableOpacity>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterContainer}>
                {(['All', 'Pending', 'Completed'] as const).map(f => (
                    <TouchableOpacity
                        key={f}
                        style={[styles.filterTab, filter === f && styles.activeFilterTab]}
                        onPress={() => setFilter(f)}>
                        <Text style={[styles.filterText, filter === f && styles.activeFilterText]}>{f}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Task List */}
            <FlatList
                data={sortedAndFilteredTasks}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TaskCard
                        task={item}
                        onToggle={() => toggleTaskCompletion(item.id, item.isCompleted)}
                        onDelete={() => deleteTask(item.id)}
                        onPress={() => navigation.navigate('TaskDetail', { task: item })}
                    />
                )}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={<Text style={styles.emptyText}>No tasks found</Text>}
            />

            {/* Floating Action Button */}
            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddTask')}>
                <Icon name="add" size={30} color="#fff" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f3f5',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        padding: 20,
        backgroundColor: '#fff',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#212529',
    },
    filterContainer: {
        flexDirection: 'row',
        padding: 10,
        backgroundColor: '#fff',
        marginBottom: 10,
    },
    filterTab: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: 20,
    },
    activeFilterTab: {
        backgroundColor: '#e7f1ff',
    },
    filterText: {
        color: '#6c757d',
        fontWeight: '600',
    },
    activeFilterText: {
        color: '#007bff',
    },
    listContent: {
        padding: 15,
        paddingBottom: 90,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: '#6c757d',
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        bottom: 25,
        right: 25,
        backgroundColor: '#007bff',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 4 },
    },
});

export default DashboardScreen;
