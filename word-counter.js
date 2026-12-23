const textInput = document.getElementById("textInput");

const wordCount = document.getElementById("wordCount");

const charCount = document.getElementById("charCount");

const noSpaceCount = document.getElementById("noSpaceCount");

const sentenceCount = document.getElementById("sentenceCount");

const paragraphCount = document.getElementById("paragraphCount");


// Count function

function countText() {

    const text = textInput.value;

    // Word Count
    const words = text.trim().split(/\s+/).filter(Boolean);

    wordCount.textContent = words.length;

    // Character Count
    charCount.textContent = text.length;

    // Characters without spaces
    noSpaceCount.textContent = text.replace(/\s/g, "").length;

    // Sentence Count
    const sentences = text.match(/[.!?]+(?=\s|$)/g) || [];

    sentenceCount.textContent = sentences.length;

    // Paragraph Count
    const paragraphs = text.trim()
        ? text.trim().split(/\n\s*\n/).length
        : 0;

    paragraphCount.textContent = paragraphs;

}


// Live counting
textInput.addEventListener("input", countText);


// Copy button

document.getElementById("copyButton").addEventListener("click", async function() {

    const message = document.getElementById("copyMessage");

    if (!textInput.value) {
        message.textContent = "Please enter some text first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(textInput.value);
        message.textContent = "Text copied successfully!";
    } catch (error) {
        message.textContent = "Copy failed. Please use Ctrl + C.";
    }

});