
const caseInput = document.getElementById("caseInput");

const caseMessage = document.getElementById("caseMessage");


// UPPERCASE

document.getElementById("uppercaseBtn").addEventListener("click", function() {

    caseInput.value = caseInput.value.toUpperCase();

    caseMessage.textContent = "Converted to UPPERCASE!";

});


// lowercase

document.getElementById("lowercaseBtn").addEventListener("click", function() {

    caseInput.value = caseInput.value.toLowerCase();

    caseMessage.textContent = "Converted to lowercase!";

});


// Title Case

document.getElementById("titlecaseBtn").addEventListener("click", function() {

    caseInput.value = caseInput.value.toLowerCase().replace(/\b\w/g, function(letter) {

        return letter.toUpperCase();

    });

    caseMessage.textContent = "Converted to Title Case!";

});


// Sentence Case

document.getElementById("sentencecaseBtn").addEventListener("click", function() {

    caseInput.value = caseInput.value.toLowerCase().replace(
        /(^\s*\S|[.!?]\s*\S)/g,
        function(letter) {
            return letter.toUpperCase();
        }
    );

    caseMessage.textContent = "Converted to Sentence case!";

});


// Copy Text

document.getElementById("copyCaseBtn").addEventListener("click", async function() {

    if (caseInput.value === "") {

        caseMessage.textContent = "Please enter some text first!";

        return;

    }

    try {

        await navigator.clipboard.writeText(caseInput.value);

        caseMessage.textContent = "Text copied successfully!";

    } catch (error) {

        caseMessage.textContent = "Copy failed. Please use Ctrl + C.";

    }

});


// Clear Text

document.getElementById("clearCaseBtn").addEventListener("click", function() {

    caseInput.value = "";

    caseMessage.textContent = "Text cleared!";

});
