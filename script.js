// Change this to the email address where you want to receive customer inquiries.
const RECEIVER_EMAIL = "YOUR_EMAIL@example.com";

const form = document.getElementById("inquiryForm");
const serviceBoxes = [...document.querySelectorAll('input[name="services"]')];
const testingFields = document.getElementById("testingFields");
const serviceError = document.getElementById("serviceError");

function updateConditionalFields() {
  const testingSelected = serviceBoxes.some(box => box.checked && box.value.toLowerCase().includes("testing"));
  testingFields.hidden = !testingSelected;
}
serviceBoxes.forEach(box => box.addEventListener("change", updateConditionalFields));

document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedServices = serviceBoxes.filter(box => box.checked).map(box => box.value);
  if (!selectedServices.length) {
    serviceError.classList.add("visible");
    document.querySelector(".service-grid").scrollIntoView({behavior:"smooth", block:"center"});
    return;
  }
  serviceError.classList.remove("visible");
  if (RECEIVER_EMAIL === "YOUR_EMAIL@example.com") {
    alert("Before using this form, open script.js and replace YOUR_EMAIL@example.com with your email address.");
    return;
  }

  const data = new FormData(form);
  const lines = [
    "NEW SOFTWARE SERVICE INQUIRY",
    "================================",
    "",
    "SERVICES REQUESTED",
    selectedServices.map(s => "- " + s).join("\n"),
    "",
    "PROJECT DETAILS",
    "Project name: " + (data.get("projectTitle") || "Not provided"),
    "Description: " + data.get("description"),
    "Platform: " + (data.get("platform") || "Not specified"),
    "Project stage: " + (data.get("stage") || "Not specified"),
    "Testing type: " + (data.get("testingType") || "Not applicable / not specified"),
    "Testing target: " + (data.get("testTarget") || "Not provided"),
    "Budget: " + (data.get("budget") || "Not specified"),
    "Timeline: " + (data.get("timeline") || "Not specified"),
    "Reference links: " + (data.get("reference") || "Not provided"),
    "",
    "CONTACT DETAILS",
    "Name: " + data.get("name"),
    "Company: " + (data.get("company") || "Not provided"),
    "Email: " + data.get("email"),
    "Phone / WhatsApp: " + (data.get("phone") || "Not provided"),
    "Preferred contact: " + data.get("contactMethod")
  ];
  const subject = encodeURIComponent("New project inquiry - " + (data.get("projectTitle") || data.get("name")));
  const body = encodeURIComponent(lines.join("\n"));
  document.getElementById("successMessage").hidden = false;
  window.location.href = `mailto:${RECEIVER_EMAIL}?subject=${subject}&body=${body}`;
});