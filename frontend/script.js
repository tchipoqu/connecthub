const API = "http://127.0.0.1:5000";

let currentUser = "";

async function signup() {

    const username =
        document.getElementById("signupUser").value;

    const password =
        document.getElementById("signupPass").value;

    const response = await fetch(
        API + "/signup",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        }
    );

    const result = await response.json();

    alert(result.message);
}

async function login() {

    const username =
        document.getElementById("loginUser").value;

    const password =
        document.getElementById("loginPass").value;

    const response = await fetch(
        API + "/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        }
    );

    const result = await response.json();

    currentUser = username;

    alert(result.message);
}

async function saveProfile() {

    const profile =
        document.getElementById("profileText").value;

    const response = await fetch(
        API + "/profile",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: currentUser,
                profile
            })
        }
    );

    const result = await response.json();

    alert(result.message);
}

async function createPost() {

    const text =
        document.getElementById("postText").value;

    const response = await fetch(
        API + "/post",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: currentUser,
                text
            })
        }
    );

    const result = await response.json();

    alert(result.message);
}

async function loadUsers() {

    const response =
        await fetch(API + "/users");

    const users =
        await response.json();

    const list =
        document.getElementById("usersList");

    list.innerHTML = "";

    Object.keys(users).forEach(user => {

        const li =
            document.createElement("li");

        li.textContent = user;

        list.appendChild(li);
    });
}

async function sendMessage() {

    const receiver =
        document.getElementById("receiver").value;

    const text =
        document.getElementById("messageText").value;

    const response = await fetch(
        API + "/message",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: currentUser,
                to: receiver,
                text
            })
        }
    );

    const result = await response.json();

    alert(result.message);
}