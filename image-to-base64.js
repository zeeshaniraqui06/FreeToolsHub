
const imageInput = document.getElementById("imageInput");

const imagePreview = document.getElementById("imagePreview");

const base64Output = document.getElementById("base64Output");

const message = document.getElementById("base64Message");

const copyButton = document.getElementById("copyBase64");

const downloadButton = document.getElementById("downloadBase64");


// Image upload

imageInput.addEventListener("change", function() {

    const file = imageInput.files[0];

    if (!file) {
        return;
    }


    // Check image type

    if (!file.type.startsWith("image/")) {

        message.textContent = "Please select a valid image!";

        return;
    }


    // Check image size (5 MB maximum)

    if (file.size > 5 * 1024 * 1024) {

        message.textContent = "Image size must be under 5 MB!";

        imageInput.value = "";

        return;
    }


    // Convert image into Base64

    const reader = new FileReader();


    reader.onload = function(event) {

        const base64 = event.target.result;

        // Show Base64 text

        base64Output.value = base64;


        // Show image preview

        imagePreview.innerHTML = "";

        const img = document.createElement("img");

        img.src = base64;

        img.alt = "Uploaded image preview";

        imagePreview.appendChild(img);


        message.textContent = "Image converted successfully!";

    };


    reader.onerror = function() {

        message.textContent = "Unable to read this image!";

    };


    reader.readAsDataURL(file);

});


// Copy Base64

copyButton.addEventListener("click", async function() {

    if (base64Output.value === "") {

        message.textContent = "Please upload an image first!";

        return;
    }


    try {

        await navigator.clipboard.writeText(base64Output.value);

        message.textContent = "Base64 copied successfully!";

    } catch (error) {

        message.textContent = "Copy failed. Please try again.";

    }

});


// Download Base64 as TXT

downloadButton.addEventListener("click", function() {

    if (base64Output.value === "") {

        message.textContent = "Please upload an image first!";

        return;
    }


    const blob = new Blob(
        [base64Output.value],
        { type: "text/plain" }
    );


    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "image-base64.txt";

    link.click();

    URL.revokeObjectURL(link.href);


    message.textContent = "Base64 file downloaded!";

});
