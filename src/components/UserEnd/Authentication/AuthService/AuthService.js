import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, signOut, sendPasswordResetEmail, updateProfile, sendSignInLinkToEmail } from "firebase/auth";
import { auth, facebookProvider, googleProvider } from "../../../../Firebase/firebase.config";


const getAuthErrorMessage = (error) => {
    switch (error.code) {
        case "auth/invalid-credential":
            return "Invalid email or password.";

        case "auth/user-not-found":
            return "No account found with this email.";

        case "auth/wrong-password":
            return "Incorrect password.";

        case "auth/email-already-in-use":
            return "An account already exists with this email.";

        case "auth/weak-password":
            return "Password should be at least 6 characters.";

        case "auth/invalid-email":
            return "Please enter a valid email address.";

        case "auth/popup-closed-by-user":
            return "The sign-in popup was closed.";

        case "auth/popup-blocked":
            return "The sign-in popup was blocked by your browser.";

        case "auth/cancelled-popup-request":
            return "Another sign-in request is already in progress.";

        case "auth/account-exists-with-different-credential":
            return "An account already exists with this email using a different sign-in method.";

        case "auth/network-request-failed":
            return "Network error. Please check your internet connection.";

        case "auth/too-many-requests":
            return "Too many attempts. Please try again later.";

        default:
            return "Something went wrong. Please try again.";
    }
};


export const login = async ({ method, email, password }) => {
    try {
        let result;

        switch (method) {
            case "email":
                result = await signInWithEmailAndPassword(auth, email, password);
                break;

            case "google":
                result = await signInWithPopup(auth, googleProvider);
                break;

            case "facebook":
                result = await signInWithPopup(auth, facebookProvider);
                break;

            default:
                throw new Error("Invalid authentication method.");
        }

        return {
            success: true,
            user: result.user,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            user: null,
            error: {
                code: error.code,
                message: getAuthErrorMessage(error),
                credential: error.credential ?? null
            }
        };
    }
};

export const sendLoginLink = async (email) => {
    try {
        const actionCodeSettings = {
            url: 'http://localhost:3000/home',
            handleCodeInApp: true
        };

        await sendSignInLinkToEmail(
            auth,
            email,
            actionCodeSettings
        );

        localStorage.setItem(
            'emailForSignIn',
            email
        );

        return {
            success: true,
            error: null
        };

    } catch (error) {
        console.error('sendLoginLink:', error);

        return {
            success: false,
            error: {
                code: error.code,
                message: error.message
            }
        };
    }
};

export const register = async ({ email, password, displayName }) => {

    try {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(result.user, { displayName });

        return {
            success: true,
            user: result.user,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            user: null,
            error: {
                code: error.code,
                message: getAuthErrorMessage(error)
            }
        };
    }
};

// export const sendResetEmail = async (email) => {
//     try {
//         const actionCodeSettings = {
//             url: "http://localhost:3000/signin",
//             handleCodeInApp: false
//         };

//         await sendPasswordResetEmail(
//             auth,
//             email,
//             actionCodeSettings
//         );
//         console.log('no error found')
//         return {
//             success: true,
//             error: null
//         };

//     } catch (error) {

//         console.log('error found')
//         return {
//             success: false,
//             error: {
//                 code: error.code,
//                 message: getAuthErrorMessage(error)
//             }
//         };
//     }
// };


export const sendResetEmail = async (email) => {
    try {
        const actionCodeSettings = {
            url: 'http://localhost:3000/reset-password',
            handleCodeInApp: false
        };
        const result = await sendPasswordResetEmail(auth, email, actionCodeSettings);
        console.log(result)
        return {
            success: true,
            error: null
        };
    } catch (error) {
        return {
            success: false,
            error: {
                code: error.code,
                message: getAuthErrorMessage(error)
            }
        };
    }
};



export const logout = async () => {
    try {
        await signOut(auth);

        return {
            success: true,
            error: null
        };

    } catch (error) {
        return {
            success: false,
            error: {
                code: error.code,
                message: getAuthErrorMessage(error)
            }
        };
    }
};