import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
} from 'react-native';
import { useTasks, Priority } from '../context/TaskContext';
import { StackNavigationProp } from '@react-navigation/stack';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { format } from 'date-fns';
import Icon from 'react-native-vector-icons/MaterialIcons';

type Props = {
    navigation: StackNavigationProp<any>;
};

const AddTaskScreen: React.FC<Props> = ({ navigation }) => {
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<Priority>('Medium');
    const [deadline, setDeadline] = useState<Date>(new Date(Date.now() + 86400000));
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

    const handleConfirm = (date: Date) => {
        setDeadline(date);
        setDatePickerVisibility(false);
    };

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Please enter a task title');
            return;
        }
        try {
            await addTask({
                title,
                description,
                priority,
                deadline: deadline.getTime(),
                isCompleted: false,
            });
            navigation.goBack();
        } catch (error: any) {
            Alert.alert('Error', 'Failed to add task');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={24} color="#212529" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Add New Task</Text>
                <TouchableOpacity onPress={handleSave}>
                    <Text style={styles.saveBtn}>Save</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.form}>
                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    placeholder="What needs to be done?"
                    value={title}
                    onChangeText={setTitle}
                />

                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Add details (optional)"
                    multiline
                    numberOfLines={4}
                    value={description}
                    onChangeText={setDescription}
                />

                <Text style={styles.label}>Priority</Text>
                <View style={styles.priorityContainer}>
                    {(['Low', 'Medium', 'High'] as Priority[]).map(p => (
                        <TouchableOpacity
                            key={p}
                            style={[styles.priorityBtn, priority === p && styles.priorityBtnActive, styles[`priority${p}`]]}
                            onPress={() => setPriority(p)}>
                            <Text style={[styles.priorityBtnText, priority === p && styles.priorityBtnTextActive]}>
                                {p}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Deadline</Text>
                <TouchableOpacity style={styles.datePickerBtn} onPress={() => setDatePickerVisibility(true)}>
                    <Icon name="event" size={20} color="#6c757d" />
                    <Text style={styles.dateText}>{format(deadline, 'PPPP p')}</Text>
                </TouchableOpacity>

                <DateTimePickerModal
                    isVisible={isDatePickerVisible}
                    mode="datetime"
                    onConfirm={handleConfirm}
                    onCancel={() => setDatePickerVisibility(false)}
                    date={deadline}
                />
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
    saveBtn: {
        fontSize: 18,
        color: '#007bff',
        fontWeight: '600',
    },
    form: {
        padding: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#495057',
        marginBottom: 8,
        marginTop: 15,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ced4da',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: '#212529',
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    priorityContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    priorityBtn: {
        flex: 1,
        paddingVertical: 10,
        marginHorizontal: 4,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ced4da',
    },
    priorityBtnActive: {
        borderColor: 'transparent',
    },
    priorityBtnText: {
        fontWeight: '600',
        color: '#495057',
    },
    priorityBtnTextActive: {
        color: '#fff',
    },
    priorityLow: {
        backgroundColor: '#fff',
    },
    priorityMedium: {
        backgroundColor: '#fff',
    },
    priorityHigh: {
        backgroundColor: '#fff',
    },
    datePickerBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderWidth: 1,
        borderColor: '#ced4da',
        borderRadius: 8,
    },
    dateText: {
        marginLeft: 10,
        fontSize: 16,
        color: '#212529',
    },
});

export default AddTaskScreen;
