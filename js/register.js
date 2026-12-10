
import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    doc,
    writeBatch,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const collegeInput = document.getElementById("college");
const teachSkillsInput = document.getElementById("teachSkills");
const learnSkillsInput = document.getElementById("learnSkills");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");

function showMessage(message, success = false) {
    if (registerMessage) {
        registerMessage.textContent = message;
        registerMessage.style.color = success ? "green" : "red";
    } else {
        alert(message);
    }
}

function getSkills(value) {
    return value
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0);
}

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const college = collegeInput.value.trim();
    const teachSkills = getSkills(teachSkillsInput.value);
    const learnSkills = getSkills(learnSkillsInput.value);
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!fullName || !email || !college) {
        showMessage("Please complete all personal information fields.");
        return;
    }

    if (teachSkills.length === 0 || learnSkills.length === 0) {
        showMessage("Please enter skills you can teach and want to learn.");
        return;
    }

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.");
        return;
    }

    if (!termsInput.checked) {
        showMessage("Please accept the terms and conditions.");
        return;
    }

    const submitButton = registerForm.querySelector(
        'button[type="submit"]'
    );

    try {
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Creating Account...";
        }

        showMessage("Creating your account...", true);

        // Create Firebase Authentication account
        const credential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = credential.user;

        // Prepare both Firestore documents
        const batch = writeBatch(db);

        const privateProfileRef = doc(db, "users", user.uid);
        const publicProfileRef = doc(db, "publicProfiles", user.uid);

        const profileData = {
            uid: user.uid,
            fullName,
            college,
            teachSkills,
            learnSkills
        };

        batch.set(privateProfileRef, {
            ...profileData,
            email,
            createdAt: serverTimestamp()
        });

        batch.set(publicProfileRef, {
            ...profileData,
            createdAt: serverTimestamp()
        });

        // Save both documents together
        await batch.commit();

        showMessage("Account created successfully! Redirecting...", true);

        window.location.href = "dashboard.html";

    } catch (error) {
        console.error("Registration error:", error);

        let message = "Registration failed. Please try again.";

        if (error.code === "auth/email-already-in-use") {
            message = "This email is already registered. Please log in.";
        } else if (error.code === "auth/invalid-email") {
            message = "Please enter a valid email address.";
        } else if (error.code === "auth/weak-password") {
            message = "Your password is too weak.";
        } else if (error.code === "permission-denied" ||
                   error.code === "firestore/permission-denied") {
            message = "Firestore permission denied. Please check Firebase rules.";
        } else if (error.message) {
            message = error.message;
        }

        showMessage(message);

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Create Account →";
        }
    }
});
