
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    query,
    where,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// HTML elements
const studentGrid = document.getElementById("studentGrid");
const searchInput = document.getElementById("searchInput");
const skillFilter = document.getElementById("skillFilter");
const studentCount = document.getElementById("studentCount");
const emptyMessage = document.getElementById("emptyMessage");

let students = [];
let currentUserData = {};
let currentUser = null;

// Authentication check
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    currentUser = user;

    try {
        // Get current student's private profile
        const currentSnap = await getDoc(doc(db, "users", user.uid));

        if (currentSnap.exists()) {
            currentUserData = currentSnap.data();
        }

        // Fetch public student profiles
        const snapshot = await getDocs(collection(db, "publicProfiles"));

        // Remove current user and prevent duplicate profiles
const uniqueStudents = new Map();

snapshot.docs.forEach(document => {
    const data = document.data();

    if (document.id === user.uid || data.uid === user.uid) {
        return;
    }

    const studentId = data.uid || document.id;

    if (!uniqueStudents.has(studentId)) {
        uniqueStudents.set(studentId, {
            id: studentId,
            ...data
        });
    }
});

students = Array.from(uniqueStudents.values());

        // Populate skill filter
        const allSkills = [
            ...new Set(
                students.flatMap(student => student.teachSkills || [])
            )
        ];

        allSkills.sort((a, b) => a.localeCompare(b));

        skillFilter.innerHTML = '<option value="">All Skills</option>';

        allSkills.forEach(skill => {
            const option = document.createElement("option");
            option.value = skill;
            option.textContent = skill;
            skillFilter.appendChild(option);
        });

        renderStudents();

    } catch (error) {
        console.error("Explore error:", error);
        studentCount.textContent =
            "Unable to load students: " + error.message;
    }
});

// Check whether two students can exchange skills
function isMatch(student) {
    const myTeach = currentUserData.teachSkills || [];
    const myLearn = currentUserData.learnSkills || [];

    const theirTeach = student.teachSkills || [];
    const theirLearn = student.learnSkills || [];

    const canLearnFromThem = myLearn.some(skill =>
        theirTeach.some(item =>
            item.toLowerCase() === skill.toLowerCase()
        )
    );

    const canTeachThem = myTeach.some(skill =>
        theirLearn.some(item =>
            item.toLowerCase() === skill.toLowerCase()
        )
    );

    return canLearnFromThem && canTeachThem;
}

// Send exchange request
async function sendRequest(student, button) {
    if (!currentUser) return;

    button.disabled = true;
    button.textContent = "Sending...";

    try {
        // Prevent duplicate pending requests
        const existingQuery = query(
            collection(db, "exchangeRequests"),
            where("senderId", "==", currentUser.uid),
            where("receiverId", "==", student.id),
            where("status", "==", "pending")
        );

        const existingRequests = await getDocs(existingQuery);

        if (!existingRequests.empty) {
            button.textContent = "Request Already Sent";
            return;
        }

        await addDoc(collection(db, "exchangeRequests"), {
            senderId: currentUser.uid,
            senderName: currentUserData.fullName || currentUser.displayName || "Student",
            receiverId: student.id,
            receiverName: student.fullName || "Student",
            senderTeachSkills: currentUserData.teachSkills || [],
            senderLearnSkills: currentUserData.learnSkills || [],
            receiverTeachSkills: student.teachSkills || [],
            receiverLearnSkills: student.learnSkills || [],
            status: "pending",
            createdAt: serverTimestamp()
        });

        button.textContent = "Request Sent ✓";
        button.classList.add("request-sent");

    } catch (error) {
        console.error("Request error:", error);
        button.disabled = false;
        button.textContent = "Try Again";

        alert("Unable to send request: " + error.message);
    }
}

// Render student cards
function renderStudents() {
    studentGrid.replaceChildren();

    const search = searchInput.value.trim().toLowerCase();
    const selectedSkill = skillFilter.value.toLowerCase();

    const filtered = students.filter(student => {
        const nameMatch = (student.fullName || "")
            .toLowerCase()
            .includes(search);

        const skillMatch = !selectedSkill ||
            (student.teachSkills || []).some(skill =>
                skill.toLowerCase() === selectedSkill
            );

        return nameMatch && skillMatch;
    });

    studentCount.textContent = `${filtered.length} student(s) found`;
    emptyMessage.hidden = filtered.length !== 0;

    filtered.forEach(student => {
        const card = document.createElement("article");
        card.className = "student-card";

        const name = document.createElement("h3");
        name.textContent = student.fullName || "Student";

        const college = document.createElement("p");
        college.textContent = student.college || "College not provided";

        const teachTitle = document.createElement("h4");
        teachTitle.textContent = "Skills I Can Teach";

        const teach = document.createElement("p");
        teach.textContent =
            (student.teachSkills || []).join(", ") || "Not specified";

        const learnTitle = document.createElement("h4");
        learnTitle.textContent = "Skills I Want to Learn";

        const learn = document.createElement("p");
        learn.textContent =
            (student.learnSkills || []).join(", ") || "Not specified";

        card.append(
            name,
            college,
            teachTitle,
            teach,
            learnTitle,
            learn
        );

        if (isMatch(student)) {
            const matchBadge = document.createElement("span");
            matchBadge.className = "match-badge";
            matchBadge.textContent = "✓ Potential Skill Match";
            card.appendChild(matchBadge);
        }

        const requestButton = document.createElement("button");
        requestButton.type = "button";
        requestButton.className = "btn btn-primary request-btn";
        requestButton.textContent = "Send Exchange Request";

        requestButton.addEventListener("click", () => {
            sendRequest(student, requestButton);
        });

        card.appendChild(requestButton);
        studentGrid.appendChild(card);
    });
}

// Search and filter events
searchInput.addEventListener("input", renderStudents);
skillFilter.addEventListener("change", renderStudents);
