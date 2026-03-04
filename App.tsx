import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { TaskProvider } from './src/context/TaskContext';

const App = () => {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <TaskProvider>
                    <NavigationContainer>
                        <AppNavigator />
                    </NavigationContainer>
                </TaskProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
};

export default App;
