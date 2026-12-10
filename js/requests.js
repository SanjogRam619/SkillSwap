
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    collection,
    query,
    where,
    getDocs,
    doc,
    updateDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// HTML containers
const incomingContainer = document.getElementById("incomingRequests");
const outgoingContainer = document.getElementById("outgoingRequests");

// Authentication check
onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    await loadRequests(user);

});

// =====================================
// LOAD INCOMING AND OUTGOING REQUESTS
// =====================================

async function loadRequests(user) {

    incomingContainer.textContent = "Loading requests...";
    outgoingContainer.textContent = "Loading requests...";

    try {

        const requestsRef = collection(db, "exchangeRequests");

        const incomingQuery = query(
            requestsRef,
            where("receiverId", "==", user.uid)
        );

        const outgoingQuery = query(
            requestsRef,
            where("senderId", "==", user.uid)
        );

        const [incomingSnap, outgoingSnap] = await Promise.all([
            getDocs(incomingQuery),
            getDocs(outgoingQuery)
        ]);

        incomingContainer.replaceChildren();
        outgoingContainer.replaceChildren();

        // Incoming requests
        if (incomingSnap.empty) {

            incomingContainer.textContent =
                "No incoming requests yet.";

        } else {

            incomingSnap.forEach(requestDoc => {
                renderRequest(
                    requestDoc,
                    incomingContainer,
                    true
                );
            });

        }

        // Outgoing requests
        if (outgoingSnap.empty) {

            outgoingContainer.textContent =
                "You haven't sent any requests.";

        } else {

            outgoingSnap.forEach(requestDoc => {
                renderRequest(
                    requestDoc,
                    outgoingContainer,
                    false
                );
            });

        }

    } catch (error) {

        console.error("Loading requests error:", error);

        incomingContainer.textContent =
            "Unable to load requests: " + error.message;

        outgoingContainer.textContent =
            "Unable to load requests.";

    }

}

// =====================================
// RENDER REQUEST CARDS
// =====================================

function renderRequest(requestDoc, container, incoming) {

    const data = requestDoc.data();

    const card = document.createElement("article");
    card.className = "request-card";

    // Student name
    const heading = document.createElement("h3");

    heading.textContent = incoming
        ? `Request from ${data.senderName || "Student"}`
        : `Request to ${data.receiverName || "Student"}`;

    // Skills information
    const skills = document.createElement("p");

    skills.textContent = incoming
        ? `They can teach: ${(data.senderTeachSkills || []).join(", ")}`
        : `Your teaching skills: ${(data.senderTeachSkills || []).join(", ")}`;

    // Status badge
    const status = document.createElement("span");

    const currentStatus = (data.status || "pending").toLowerCase();

    status.className = `request-status ${currentStatus}`;

    status.textContent =
        `Status: ${currentStatus.toUpperCase()}`;

    card.append(heading, skills, status);

    // =====================================
    // ACCEPT / REJECT BUTTONS
    // =====================================

    if (incoming && currentStatus === "pending") {

        const actions = document.createElement("div");
        actions.className = "request-actions";

        const acceptButton = document.createElement("button");
        acceptButton.className = "accept-btn";
        acceptButton.textContent = "Accept";

        const rejectButton = document.createElement("button");
        rejectButton.className = "reject-btn";
        rejectButton.textContent = "Reject";

        acceptButton.addEventListener("click", () => {

            updateRequest(
                requestDoc.id,
                "accepted",
                acceptButton,
                rejectButton
            );

        });

        rejectButton.addEventListener("click", () => {

            updateRequest(
                requestDoc.id,
                "rejected",
                acceptButton,
                rejectButton
            );

        });

        actions.append(acceptButton, rejectButton);

        card.appendChild(actions);

    }

    container.appendChild(card);

}

// =====================================
// UPDATE REQUEST STATUS
// =====================================

async function updateRequest(
    requestId,
    newStatus,
    acceptButton,
    rejectButton
) {

    acceptButton.disabled = true;
    rejectButton.disabled = true;

    try {

        await updateDoc(
            doc(db, "exchangeRequests", requestId),
            {
                status: newStatus,
                respondedAt: serverTimestamp()
            }
        );

        alert(`Request ${newStatus} successfully!`);

        const user = auth.currentUser;

        if (user) {
            await loadRequests(user);
        }

    } catch (error) {

        console.error("Update request error:", error);

        alert("Unable to update request: " + error.message);

        acceptButton.disabled = false;
        rejectButton.disabled = false;

    }

}
