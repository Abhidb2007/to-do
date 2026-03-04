import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Task, useTasks } from '../context/TaskContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { format } from 'date-fns';

type Props = {
    route: RouteProp<{ params: { task: Task } }, 'params'>;
    navigation: StackNavigationProp<any>;
};

const TaskDetailScreen: React.FC<Props> = ({ route, navigation }) => {
    const { task } = route.params;
    const { deleteTask, toggleTaskCompletion } = useTasks();

    const handleDelete = () => {
        Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await deleteTask(task.id);
                    navigation.goBack();
                },
            },
        ]);
    };

    const priorityColors = {
        High: '#dc3545',
        Medium: '#ffc107',
        Low: '#28a745',
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={24} color="#212529" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Task Details</Text>
                <TouchableOpacity onPress={handleDelete}>
                    <Icon name="delete" size={24} color="#dc3545" />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.statusRow}>
                    <View style={[styles.priorityBadge, { backgroundColor: priorityColors[task.priority] }]}>
                        <Text style={styles.priorityText}>{task.priority} Priority</Text>
                    </View>
                    <Text style={[styles.statusText, { color: task.isCompleted ? '#28a745' : '#ffc107' }]}>
                        {task.isCompleted ? 'Completed' : 'Pending'}
                    </Text>
                </View>

                <Text style={styles.title}>{task.title}</Text>
                <Text style={styles.description}>{task.description || 'No description provided.'}</Text>

                <View style={styles.infoRow}>
                    <Icon name="event" size={20} color="#6c757d" />
                    <View style={styles.infoTextContainer}>
                        <Text style={styles.infoLabel}>Deadline</Text>
                        <Text style={styles.infoValue}>{format(new Date(task.deadline), 'PPPP p')}</Text>
                    </View>
                </View>

                <View style={styles.infoRow}>
                    <Icon name="schedule" size={20} color="#6c757d" />
                    <View style={styles.infoTextContainer}>
                        <Text style={styles.infoLabel}>Created At</Text>
                        <Text style={styles.infoValue}>{format(new Date(task.createdAt), 'PPPP p')}</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={[styles.actionBtn, task.isCompleted ? styles.undoBtn : styles.completeBtn]}
                    onPress={async () => {
                        await toggleTaskCompletion(task.id, task.isCompleted);
                        navigation.goBack();
                    }}>
                    <Text style={styles.actionBtnText}>
                        {task.isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#dee2e6',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#212529',
    },
    content: {
        padding: 20,
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    priorityBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 15,
    },
    priorityText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    statusText: {
        fontSize: 14,
        fontWeight: '600',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#212529',
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        color: '#495057',
        lineHeight: 24,
        marginBottom: 30,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#f8f9fa',
        padding: 15,
        borderRadius: 10,
    },
    infoTextContainer: {
        marginLeft: 15,
    },
    infoLabel: {
        fontSize: 12,
        color: '#6c757d',
    },
    infoValue: {
        fontSize: 14,
        color: '#212529',
        fontWeight: '500',
    },
    actionBtn: {
        padding: 18,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    completeBtn: {
        backgroundColor: '#28a745',
    },
    undoBtn: {
        backgroundColor: '#6c757d',
    },
    actionBtnText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default TaskDetailScreen;
