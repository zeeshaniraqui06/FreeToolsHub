
const passwordOutput = document.getElementById("passwordOutput");

const passwordLength = document.getElementById("passwordLength");

const lengthValue = document.getElementById("lengthValue");

const generateButton = document.getElementById("generatePassword");

const copyButton = document.getElementById("copyPassword");

const message = document.getElementById("passwordMessage");


// Password length update

passwordLength.addEventListener("input", function() {

    lengthValue.textContent = passwordLength.value;

});


// Random number function

function randomNumber(max) {

    const randomArray = new Uint32Array(1);

    const limit = Math.floor(4294967296 / max) * max;

    let number;

    do {
        crypto.getRandomValues(randomArray);
        number = randomArray[0];

    } while (number >= limit);

    return number % max;

}


// Generate Password

function generatePassword() {

    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const lowercase = "abcdefghijklmnopqrstuvwxyz";

    const numbers = "0123456789";

    const symbols = "@#$%&*!?";


    let characters = "";

    const selectedGroups = [];


    if (document.getElementById("uppercase").checked) {
        characters += uppercase;
        selectedGroups.push(uppercase);
    }

    if (document.getElementById("lowercase").checked) {
        characters += lowercase;
        selectedGroups.push(lowercase);
    }

    if (document.getElementById("numbers").checked) {
        characters += numbers;
        selectedGroups.push(numbers);
    }

    if (document.getElementById("symbols").checked) {
        characters += symbols;
        selectedGroups.push(symbols);
    }


    if (characters === "") {

        message.textContent = "Please select at least one option!";

        passwordOutput.value = "";

        return;
    }


    const length = Number(passwordLength.value);

    let password = "";


    // At least one character from each selected group

    selectedGroups.forEach(function(group) {

        password += group[randomNumber(group.length)];

    });


    // Fill remaining password length

    while (password.length < length) {

        password += characters[randomNumber(characters.length)];

    }


    // Shuffle password characters

    const passwordArray = password.split("");

    for (let i = passwordArray.length - 1; i > 0; i--) {

        const j = randomNumber(i + 1);

        [passwordArray[i], passwordArray[j]] =
            [passwordArray[j], passwordArray[i]];

    }


    passwordOutput.value = passwordArray.join("");

    message.textContent = "Password generated successfully!";

}


// Generate button click

generateButton.addEventListener("click", generatePassword);


// Copy password

copyButton.addEventListener("click", async function() {

    if (passwordOutput.value === "") {

        message.textContent = "Generate a password first!";

        return;
    }

    try {

        await navigator.clipboard.writeText(passwordOutput.value);

        message.textContent = "Password copied successfully!";

    } catch (error) {

        message.textContent = "Copy failed. Please copy it manually.";

    }

});


// Generate first password automatically

generatePassword();
