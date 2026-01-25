// use this script in index.html
// Copied from firebase website project overview -> create web app

// Firstly, initialize the firebase app firstly, then
// Import the functions you need from the SDKs you need like auth and firestore


import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const signInButton = document.getElementById("signInButton");


const firebaseConfig = {
    apiKey: "AIzaSyBZNa-12Cj1EQKGSfDVactKKPe5uaruwnw",
    authDomain: "recipe-and-meal-planner-70b6e.firebaseapp.com",
    projectId: "recipe-and-meal-planner-70b6e",
    storageBucket: "recipe-and-meal-planner-70b6e.firebasestorage.app",
    messagingSenderId: "290154095094",
    appId: "1:290154095094:web:c9f69ae1bdf675d80e67d7",
    measurementId: "G-ZJS6BM1QWQ"
};

// Initialize Firebase and services that are going to be used
const app = initializeApp(firebaseConfig);
const fireStore = getFirestore(app);
const provider = new GoogleAuthProvider();

// Authentication with google pop up, happens when user clicks button top right to sign in/out
// Maybe have a variable that tracks the state of whether the user is signed in or not, then change text
const auth = getAuth();

signInButton.onclick = function() {
    signInWithPopup(auth, provider)
    .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        // The signed-in user info.
        const user = result.user;
        // IdP data available using getAdditionalUserInfo(result)
        // ...
        console.log("hello")
    }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
    });
}

// If the user is authenticated then we can access their data in firestore
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const uid = user.uid;
        // ...
    } else {
        // User is signed out
        // ...
    }
});