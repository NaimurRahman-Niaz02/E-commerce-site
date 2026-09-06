import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
// import {  } from "../fir.ebase/firebase.config";
import { login, register, logout } from "../AuthService/AuthService";
import { auth } from "../../../../Firebase/firebase.config";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const unsubscribe = onAuthStateChanged( auth, (currentUser) => {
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


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


export default AuthProvider;