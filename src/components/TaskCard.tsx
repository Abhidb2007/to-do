import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task } from '../context/TaskContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { format } from 'date-fns';

interface Props {
    task: Task;
    onToggle: () => void;
    onDelete: () => void;
    onPress: () => void;
}

const TaskCard: React.FC<Props> = ({ task, onToggle, onDelete, onPress }) => {
    const priorityColors = {
        High: '#dc3545',
        Medium: '#ffc107',
        Low: '#28a745',
    };

    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <TouchableOpacity style={styles.checkbox} onPress={onToggle}>
                <Icon
                    name={task.isCompleted ? 'check-circle' : 'radio-button-unchecked'}
                    size={24}
                    color={task.isCompleted ? '#28a745' : '#6c757d'}
                />
            </TouchableOpacity>

            <View style={styles.content}>
                <Text style={[styles.title, task.isCompleted && styles.completedText]}>
                    {task.title}
                </Text>
                <Text style={styles.deadline} numberOfLines={1}>
                    Due: {format(new Date(task.deadline), 'MMM d, h:mm a')}
                </Text>
            </View>

            <View style={[styles.priorityBadge, { backgroundColor: priorityColors[task.priority] }]}>
                <Text style={styles.priorityText}>{task.priority}</Text>
            </View>

            <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
                <Icon name="delete-outline" size={24} color="#dc3545" />
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
    },
    checkbox: {
        marginRight: 12,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#212529',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#adb5bd',
    },
    deadline: {
        fontSize: 12,
        color: '#6c757d',
        marginTop: 4,
    },
    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
        marginRight: 10,
    },
    priorityText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    deleteBtn: {
        padding: 5,
    },
});

export default TaskCard;
