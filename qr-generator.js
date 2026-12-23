
const qrInput = document.getElementById("qrInput");

const generateButton = document.getElementById("generateQR");

const downloadButton = document.getElementById("downloadQR");

const qrResult = document.getElementById("qrResult");

const qrMessage = document.getElementById("qrMessage");


// Generate QR Code

generateButton.addEventListener("click", function() {

    const text = qrInput.value.trim();

    // Check empty input

    if (text === "") {

        qrMessage.textContent = "Please enter some text or URL!";

        qrResult.innerHTML = "";

        downloadButton.hidden = true;

        return;

    }


    // Check QR library

    if (typeof QRCode === "undefined") {

        qrMessage.textContent = "QR library load nahi hui. Internet check karo.";

        return;

    }


    // Clear previous QR code

    qrResult.innerHTML = "";

    qrMessage.textContent = "";


    // Generate new QR code

    new QRCode(qrResult, {

        text: text,

        width: 200,

        height: 200,

        colorDark: "#000000",

        colorLight: "#ffffff",

        correctLevel: QRCode.CorrectLevel.H

    });


    downloadButton.hidden = false;

    qrMessage.textContent = "QR Code generated successfully!";

});


// Download QR Code

downloadButton.addEventListener("click", function() {

    const canvas = qrResult.querySelector("canvas");

    if (!canvas) {

        qrMessage.textContent = "Please generate a QR code first!";

        return;

    }


    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;

    link.download = "freetoolshub-qr-code.png";

    link.click();

    qrMessage.textContent = "QR Code downloaded successfully!";

});
