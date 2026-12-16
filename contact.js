
// Initialize EmailJS
emailjs.init({
    publicKey: "Vw4WEkzDE33Jyky0L"
});


// Get HTML elements
const contactForm = document.getElementById("contactForm");

const sendBtn = document.getElementById("sendBtn");

const formStatus = document.getElementById("formStatus");


// Handle form submission
contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Disable button during submission
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";

    formStatus.textContent = "";

    try {

        const response = await emailjs.sendForm(
            "service_75j9h7o",
            "template_c3uxghn",
            contactForm
        );

        console.log("Email sent:", response);

        formStatus.textContent = "Message sent successfully!";

        contactForm.reset();

    } catch (error) {

        console.error("Email sending failed:", error);

        formStatus.textContent = "Unable to send message. Please try again.";

    } finally {

        sendBtn.disabled = false;
        sendBtn.textContent = "Send Message";

    }

});
