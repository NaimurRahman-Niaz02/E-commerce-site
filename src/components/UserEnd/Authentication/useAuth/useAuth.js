import { useContext } from "react";
// import {  } from "../context/AuthContext";
import { AuthContext } from "../AuthProvider/AuthProvider";


const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider"
    );
  }

  return context;
};


export default useAuth;