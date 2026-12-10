
import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Logging in...";

    try {
        await signInWithEmailAndPassword(auth, email, password);

        loginMessage.textContent = "Login successful!";
        loginMessage.style.color = "green";

        window.location.href = "dashboard.html";

    } catch (error) {
        console.error("Login error:", error);

        loginMessage.style.color = "red";

        if (error.code === "auth/invalid-credential") {
            loginMessage.textContent = "Incorrect email or password.";
        } else if (error.code === "auth/invalid-email") {
            loginMessage.textContent = "Please enter a valid email.";
        } else {
            loginMessage.textContent = error.message;
        }
    }
});
