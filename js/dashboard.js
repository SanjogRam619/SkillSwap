
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// =====================================
// DASHBOARD HTML ELEMENTS
// =====================================
const profileName = document.getElementById("profileName");
const welcomeName = document.getElementById("welcomeName");
const studentEmail = document.getElementById("studentEmail");
const collegeName = document.getElementById("collegeName");
const teachSkills = document.getElementById("teachSkills");
const learnSkills = document.getElementById("learnSkills");
const logoutBtn = document.getElementById("logoutBtn");

// =====================================
// CHECK AUTHENTICATION STATUS
// =====================================

onAuthStateChanged(auth, async (user) => {

    // Redirect if student is not logged in
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    try {

        // =====================================
        // FETCH PRIVATE STUDENT PROFILE
        // =====================================

        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {

            welcomeName.textContent = "Profile not found";
            studentEmail.textContent = user.email || "Not available";
            collegeName.textContent = "Not available";
            teachSkills.textContent = "Not available";
            learnSkills.textContent = "Not available";

            return;
        }

        const data = userSnap.data();
profileName.textContent =
    `${data.fullName || "Student"}'s Profile`;
        // =====================================
        // DISPLAY STUDENT INFORMATION
        // =====================================

        welcomeName.textContent = data.fullName || "Student";

        studentEmail.textContent =
            data.email || user.email || "Not available";

        collegeName.textContent =
            data.college || "Not available";

        teachSkills.textContent =
            (data.teachSkills || []).join(", ") || "Not added";

        learnSkills.textContent =
            (data.learnSkills || []).join(", ") || "Not added";

        // =====================================
        // CREATE OR UPDATE PUBLIC PROFILE
        // =====================================

        const publicProfileRef = doc(
            db,
            "publicProfiles",
            user.uid
        );

        await setDoc(publicProfileRef, {

            uid: user.uid,

            fullName: data.fullName || "Student",

            college: data.college || "",

            teachSkills: data.teachSkills || [],

            learnSkills: data.learnSkills || [],

            createdAt: data.createdAt || serverTimestamp()

        }, { merge: true });

        console.log(
            "Public student profile synced successfully!"
        );

    } catch (error) {

        console.error("Dashboard error:", error);

        alert(
            "Unable to load or sync your profile. Please try again."
        );

    }

});

// =====================================
// LOGOUT FUNCTIONALITY
// =====================================

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        try {

            await signOut(auth);

            window.location.href = "index.html";

        } catch (error) {

            console.error("Logout error:", error);

            alert("Unable to log out. Please try again.");

        }

    });

}
