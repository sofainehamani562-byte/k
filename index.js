function checkPassword() {
    const password = document.getElementById("memberPassword").value;
    const wrongPass = document.getElementById("wrongPass");
    const hiddenContent = document.getElementById("hiddenContent");

    if (password === "1234") {
        hiddenContent.style.display = "block";
        wrongPass.style.display = "none";
    } else {
        wrongPass.style.display = "inline";
        hiddenContent.style.display = "none";
    }
}