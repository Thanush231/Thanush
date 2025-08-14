const API_KEY = "AIzaSyBC6zzMqoZi_cyc8HeZF4AZ1S27TZOt_7E";
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";

const chatMessages = document.getElementById("chat-messages");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

// Chat history
let chatHistory = [];

function addMessageToHistory(sender, text) {
    chatHistory.push({ sender, text, time: getCurrentTime() });
    return chatHistory.length - 1; // return the index of the new message
}

function deleteMessageFromHistory(index) {
    if (index >= 0 && index < chatHistory.length) {
        chatHistory.splice(index, 1);

        // Remove from DOM
        const messageEl = chatMessages.querySelector(`[data-index="${index}"]`);
        if (messageEl) messageEl.remove();

        // Reassign correct indices to DOM elements
        Array.from(chatMessages.children).forEach((el, i) => {
            el.setAttribute("data-index", i);
        });
    }
}

function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    return `${hours}:${minutes} ${ampm}`;
}

function createMessageElement(text, sender) {
    const index = addMessageToHistory(sender, text);

    const messageEl = document.createElement("div");
    messageEl.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    messageEl.setAttribute("data-index", index);

    const messageText = document.createElement("div");
    messageText.textContent = text;
    messageEl.appendChild(messageText);

    const timestamp = document.createElement("div");
    timestamp.classList.add("timestamp");
    timestamp.textContent = getCurrentTime();
    messageEl.appendChild(timestamp);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => deleteMessageFromHistory(index);
    messageEl.appendChild(deleteBtn);

    chatMessages.appendChild(messageEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    createMessageElement(message, "user");
    userInput.value = "";

    const typingEl = document.createElement("div");
    typingEl.classList.add("message", "bot-message");
    typingEl.textContent = "Typing...";
    chatMessages.appendChild(typingEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
        // Prepare conversation context for the AI
        const contents = chatHistory.map(m => ({
            role: m.sender === "user" ? "user" : "model",
            parts: [{ text: m.text }]
        }));

        const response = await fetch(`${API_URL}?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents })
        });

        const data = await response.json();
        chatMessages.removeChild(typingEl);

        // Safely extract bot's reply
        let botReply = "No response from AI.";
        if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
            botReply = data.candidates[0].content.parts[0].text;
        }

        createMessageElement(botReply, "bot");

    } catch (error) {
        chatMessages.removeChild(typingEl);
        createMessageElement("Error connecting to the server.", "bot");
        console.error(error);
    }
}

// ----------------------
// SEARCH FEATURE
// ----------------------
function searchMessages() {
    const keyword = searchInput.value.trim().toLowerCase();

    Array.from(chatMessages.children).forEach(el => {
        const textContent = el.querySelector("div:first-child")?.textContent.toLowerCase() || "";
        if (textContent.includes(keyword) || keyword === "") {
            el.style.display = "flex";
            if (keyword && textContent.includes(keyword)) {
                el.style.backgroundColor = "#fff59d";
            } else {
                el.style.backgroundColor = "";
            }
        } else {
            el.style.display = "none";
        }
    });
}

// ----------------------
// Event Listeners
// ----------------------
sendButton.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});
searchButton.addEventListener("click", searchMessages);
searchInput.addEventListener("input", searchMessages);
