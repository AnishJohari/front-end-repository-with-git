function submit() {
    let input = document.getElementById("email_input").value;
    let password = document.getElementById("password_input").value;
    console.log("Email:", input);
    console.log("Password:", password);
}

function reset() {
    document.getElementById("email_input").value = "";
    document.getElementById("password_input").value = "";
}
