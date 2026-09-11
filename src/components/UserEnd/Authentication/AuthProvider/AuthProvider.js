import { createContext, useEffect, useState } from "react";
import { isSignInWithEmailLink, onAuthStateChanged, signInWithEmailLink } from "firebase/auth";
// import {  } from "../fir.ebase/firebase.config";
import { login, register, logout } from "../AuthService/AuthService";
import { auth } from "../../../../Firebase/firebase.config";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const completeEmailLinkSignIn = async () => {

            // Is this URL a Firebase email sign-in link?
            if (!isSignInWithEmailLink(auth, window.location.href)) {
                return;
            }

            let email = localStorage.getItem(
                'emailForSignIn'
            );

            // Different browser/device:
            // localStorage from the original browser won't exist.
            if (!email) {
                email = window.prompt(
                    'Please enter your email address'
                );
            }

            if (!email) {
                console.error(
                    'Email is required to complete sign-in.'
                );
                return;
            }

            try {

                const result = await signInWithEmailLink(
                    auth,
                    email,
                    window.location.href
                );

                console.log(
                    'Email link sign-in successful:',
                    result.user
                );

                localStorage.removeItem(
                    'emailForSignIn'
                );

                // Remove Firebase parameters from URL.
                window.history.replaceState(
                    {},
                    document.title,
                    '/home'
                );

            } catch (error) {

                console.error(
                    'Email link sign-in failed:',
                    error
                );
            }
        };

        completeEmailLinkSignIn();

        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        }
        );

        return unsubscribe;
    }, []);


    const value = {
        user,
        loading,

        login,
        register,
        logout
    };

    console.log('after sign in ', value.user)
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};


export default AuthProvider;