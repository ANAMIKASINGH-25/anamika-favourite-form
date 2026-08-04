// ================= LOGIN =================

function login() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {

        alert("Please fill all details");
        return;

    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);

    window.location.href = "form.html";

}

// ================= PROGRESS BAR =================

let inputs = document.querySelectorAll("input,select,textarea");

inputs.forEach(item => {

    item.addEventListener("input", updateProgress);

});

function updateProgress() {

    let filled = 0;

    inputs.forEach(item => {

        if (item.value.trim() !== "") {

            filled++;

        }

    });

    let progress = document.getElementById("progress");

    if (progress) {

        progress.value = (filled / inputs.length) * 100;

    }

}

// ================= SUBMIT FORM =================

async function submitForm(event) {

    event.preventDefault();

    const data = {

        name: document.querySelector('input[placeholder="Full Name"]').value,

        email: localStorage.getItem("email"),

        age: document.querySelector('input[placeholder="Age"]').value,

        gender: document.querySelectorAll("select")[0].value,

        city: document.querySelector('input[placeholder="City"]').value,

        colour: document.querySelectorAll("select")[1].value,

        food: document.querySelectorAll("select")[2].value,

        actor: document.querySelectorAll("select")[3].value,

        actress: document.querySelectorAll("select")[4].value,

        place: document.querySelectorAll("select")[5].value,

        message: document.querySelector("textarea").value

    };

    try {

        await fetch("https://script.google.com/macros/s/AKfycbwv7eRQgqkvNAJ1PtXBY8XhjAZNBNrLUPwsNN5CrexztZZwkRaSYnE_GYM6H0vzIjXbJA/exec", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(data)

        });

        window.location.href = "thankyou.html";

    }

    catch (error) {

        console.log(error);
        alert("Error while submitting form.");

    }

}

// ================= THANK YOU PAGE =================

let thankUser = document.getElementById("thankUser");

if (thankUser) {

    let name = localStorage.getItem("name");

    thankUser.innerHTML = "Dear " + name + " ❤️";

}

function goHome() {

    localStorage.clear();

    window.location.href = "index.html";

}

// ================= FLOATING HEARTS =================

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "bg-heart";

    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

    heart.style.fontSize = (Math.random() * 20 + 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 7000);

}

setInterval(createHeart, 500);