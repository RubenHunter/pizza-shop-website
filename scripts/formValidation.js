window.addEventListener("load", () => {
    let form = document.getElementById("form");
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let name_error = document.getElementById("name-error");
    let email_error = document.getElementById("email-error");
    let submit_error = document.getElementById("submit_error")
    let nameCheck = false;
    let emailCheck = false;

    name.addEventListener('blur', () => {
        const nameValue = name.value;
        if (nameValue === '') {
            nameCheck = false;
            invalidInput(name)
            return;
        }

        if (nameValue.split(" ").length < 2) {
            name_error.textContent = "Please put in your first and last name";
            nameCheck = false;
            invalidInput(name)
            return;
        }

        if (nameValue !== nameValue.trim()) {
            name_error.textContent = "Please remove the spaces around your name";
            nameCheck = false;
            invalidInput(name)
            return;
        }

        name_error.textContent = "";
        console.log(name_error)
        nameCheck = true;
        validInput(name);
    });

    email.addEventListener('blur', () => {
        const emailValue = email.value;
        const emailSplitArray = emailValue.split("@");

        if (emailSplitArray[0].startsWith(".") || emailSplitArray[0].endsWith(".")) {
            email_error.textContent = "Please remove the . at the start or end of email";
            emailCheck = false;
            invalidInput(email);
            return;
        }

        const nameCheck = emailSplitArray[0].split(".");

        if (nameCheck.length === 1) {
            email_error.textContent = "Please use your first and last name only";
            emailCheck = false;
            invalidInput(email);
            return;
        }

        if (nameCheck.length !== 2) {
            email_error.textContent = "Please only use your first and last name";
            emailCheck = false;
            invalidInput(email);
            return;
        }

        if (emailSplitArray[0].includes("..")) {
            email_error.textContent = "Please remove the ..";
            emailCheck = false;
            invalidInput(email);
            return;
        }

        if (!emailSplitArray[1].includes("kdg.be") && !emailSplitArray[1].includes("student.kdg.be")) {
            email_error.textContent = "Please only use kdg.be or student.kdg.be";
            emailCheck = false;
            invalidInput(email);
            return;
        }

        email_error.textContent = " ";
        emailCheck = true;
        validInput(email);
    });

    function validInput(id) {
        id.className = "valid_bg";
    }

    function invalidInput(id) {
        id.className = "";
    }

    form.addEventListener('submit', (e) => {
        if (!nameCheck || !emailCheck) {
            submit_error.textContent = "Please check your input";
            e.preventDefault();
        }
    });
});