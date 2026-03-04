import React, { createContext, useState, useEffect, useContext } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

interface AuthContextType {
    user: FirebaseAuthTypes.User | null;
    loading: boolean;
    login: (email: string, pass: string) => Promise<void>;
    register: (email: string, pass: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen for auth state changes
        const subscriber = auth().onAuthStateChanged(userState => {
            setUser(userState);
            setLoading(false);
        });
        return subscriber; // Unsubscribe on unmount
    }, []);

    const login = async (email: string, pass: string) => {
        try {
            await auth().signInWithEmailAndPassword(email, pass);
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    const register = async (email: string, pass: string) => {
        try {
            await auth().createUserWithEmailAndPassword(email, pass);
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    const logout = async () => {
        await auth().signOut();
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
