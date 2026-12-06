// Sends every completed inquiry to Girish Jagroop using FormSubmit's AJAX endpoint.
const RECEIVER_EMAIL = "girishjagroop@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${RECEIVER_EMAIL}`;

const form = document.getElementById("inquiryForm");
const submitButton = form.querySelector('button[type="submit"]');
const serviceBoxes = [...document.querySelectorAll('input[name="services"]')];
const testingFields = document.getElementById("testingFields");
const serviceError = document.getElementById("serviceError");
const statusMessage = document.getElementById("successMessage");

function updateConditionalFields() {
  const testingSelected = serviceBoxes.some(box => box.checked && box.value.toLowerCase().includes("testing"));
  testingFields.hidden = !testingSelected;
}
serviceBoxes.forEach(box => box.addEventListener("change", updateConditionalFields));
document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const selectedServices = serviceBoxes.filter(box => box.checked).map(box => box.value);
  if (!selectedServices.length) {
    serviceError.classList.add("visible");
    document.querySelector(".service-grid").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  serviceError.classList.remove("visible");
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const submission = {
    _subject: `New project inquiry - ${data.get("projectTitle") || data.get("name")}`,
    _replyto: data.get("email"),
    _template: "table",
    _honey: data.get("_honey") || "",
    "Services requested": selectedServices.join(", "),
    "Project or product name": data.get("projectTitle") || "Not provided",
    "Project description": data.get("description"),
    "Platform / environment": data.get("platform") || "Not specified",
    "Project stage": data.get("stage") || "Not specified",
    "Testing type": data.get("testingType") || "Not applicable / not specified",
    "Testing target": data.get("testTarget") || "Not provided",
    "Estimated budget": data.get("budget") || "Not specified",
    "Timeline": data.get("timeline") || "Not specified",
    "Reference links": data.get("reference") || "Not provided",
    "Client name": data.get("name"),
    "Company / organisation": data.get("company") || "Not provided",
    "Client email": data.get("email"),
    "Phone / WhatsApp": data.get("phone") || "Not provided",
    "Preferred contact method": data.get("contactMethod")
  };

  submitButton.disabled = true;
  submitButton.textContent = "Sending inquiry…";
  statusMessage.hidden = false;
  statusMessage.textContent = "Sending your inquiry. Please wait…";
  statusMessage.style.background = "#eef5fb";
  statusMessage.style.color = "#355b7a";

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(submission)
    });

    const responseText = await response.text();
    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error(`The form service returned an unexpected response (HTTP ${response.status}).`);
    }

    if (!response.ok || result.success !== "true" && result.success !== true) {
      throw new Error(result.message || `The form service rejected the inquiry (HTTP ${response.status}).`);
    }

    statusMessage.textContent = "Thank you! Your inquiry has been submitted successfully. Girish will receive your request by email.";
    statusMessage.style.background = "#edf9f5";
    statusMessage.style.color = "#177e6d";
    form.reset();
    updateConditionalFields();
  } catch (error) {
    console.error("Inquiry submission failed:", error);
    const detail = error instanceof TypeError
      ? "A network or browser security error prevented the request. Please try again or contact Girish directly."
      : error.message;
    statusMessage.textContent = `Your inquiry was not sent: ${detail} If this is your first submission, check girishjagroop@gmail.com (including Spam) for FormSubmit's activation email.`;
    statusMessage.style.background = "#fff3f1";
    statusMessage.style.color = "#b4473f";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Submit project inquiry <span>→</span>';
  }
});
