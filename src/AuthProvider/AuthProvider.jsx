import { createContext, useContext, useEffect, useState } from "react";
import PropTypes from 'prop-types'
import { GithubAuthProvider, GoogleAuthProvider, createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";
export const AuthContext = createContext(null);
const AuthProvider = ({children}) => {


const [user,setUser] = useState(null);
const [backURL,setBackURL] = useState();
const [loading, setLoading] = useState(true);

// Initialized Google and Github Authenticators


const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();



// Create users by Email and Password
const createUser = (email,password) =>{
    setLoading(true);
return createUserWithEmailAndPassword(auth,email,password);
}


// Update Users data while register using Email and Password
const updateUserData = (userData)=>{
    setLoading(true);
    return updateProfile(auth.currentUser,userData);
}


// Create Login with Google Authenticator

const googleLogin = () => {
    return signInWithPopup(auth,googleProvider);
}

// Create Login with Google Authenticator

const githubLogin= () =>{
    return signInWithPopup(auth,githubProvider)
}


// Handling User Login

const login = (email,password) =>{
    setLoading(true);
    return signInWithEmailAndPassword(auth,email,password);
}


// Handling User Logout
const logout = () => {
    setLoading(true);
    return signOut(auth);
}


const contextData = {
    user,
    createUser,
    updateUserData,
    login,
    googleLogin,
    githubLogin,
    logout,
    backURL,
    setBackURL,
    loading
}

useEffect(()=>{
    const unSubscribed = onAuthStateChanged(auth,user=>{
        console.log('observing',user);
        setUser(user);
        setLoading(false);
    });
    return ()=>unSubscribed();
},[])


    return (
        <AuthContext.Provider value={contextData}>
            {children}
        </AuthContext.Provider>
    );
};

AuthProvider.propTypes = {
    children: PropTypes.node
}

export default AuthProvider;