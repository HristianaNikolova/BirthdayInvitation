
import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const rsvpForm = document.getElementById("rsvpForm");
const rsvpSuccess = document.getElementById("rsvpSuccess");

rsvpForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const submitButton = rsvpForm.querySelector(".submit-button");

    const guestName = document.getElementById("guestName").value.trim();

    const attendance = document.querySelector(
        'input[name="attendance"]:checked'
    ).value;

    const drinks = Array.from(
        document.querySelectorAll('input[name="drinks"]:checked')
    ).map(drink => drink.value);

    submitButton.disabled = true;
    submitButton.textContent = "SENDING...";

    try {
        await addDoc(collection(db, "rsvps"), {
            name: guestName,
            attendance: attendance,
            drinks: drinks,
            createdAt: serverTimestamp()
        });

        rsvpForm.hidden = true;
        rsvpSuccess.hidden = false;

    } catch (error) {
        console.error("RSVP error:", error);

        alert("Something went wrong. Please try again.");

        submitButton.disabled = false;
        submitButton.textContent = "SEND RSVP";
    }
});
