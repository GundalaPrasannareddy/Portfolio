/* =========================
   DARK / LIGHT MODE
========================= */

function toggleTheme() {

    document.body.classList.toggle("dark");

    let button =
        document.getElementById("themeButton");

    if (
        document.body.classList.contains("dark")
    ) {

        button.innerText = "☀️";

    } else {

        button.innerText = "🌙";

    }

}


/* =========================
   CONTACT FORM
========================= */

function sendMessage(event) {

    event.preventDefault();

    let name =
        document.getElementById("name").value;

    document.getElementById("messageStatus")
        .innerText =
        "Thank you, " + name +
        "! Your message has been received.";

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("message").value = "";

}