import { createContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../../../Firebase/firebase.config';

export const AuthContext = createContext(null);
const STORAGE_KEY = 'authUser';

const AuthProvider = ({ children }) => {
    const storedAuth = sessionStorage.getItem(STORAGE_KEY);

    let initialUser = null;
    if (storedAuth && storedAuth !== 'loggedOut') {
        initialUser = JSON.parse(storedAuth);
    }

    const [user, setUser] = useState(initialUser);
    const [userId, setUserId] = useState(initialUser?.uid || null);
    const [loading, setLoading] = useState(!storedAuth);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                const userData = {
                    uid: currentUser.uid,
                    displayName: currentUser.displayName || null,
                    phoneNumber: currentUser.phoneNumber || null,
                    photoURL: currentUser.photoURL || null,
                };
                
                setUser(userData);
                setUserId(currentUser.uid);
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
            } else {
                setUser(null);
                setUserId(null);
                sessionStorage.setItem(STORAGE_KEY, 'loggedOut');
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const authInfo = {
        user,
        userId,
        loading
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;