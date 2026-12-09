let form = document.getElementById("registrationForm");
let nameField = document.getElementById("name");
let emailField = document.getElementById("email");
let phoneField = document.getElementById("phone");
let activityField = document.getElementById("activity");
let progressBar = document.getElementById("progressBar");
let progressText = document.getElementById("progressText");
let message = document.getElementById("message");

let fields = [
    nameField,
    emailField,
    phoneField,
    activityField
];

/* Update Progress Bar */
function updateProgress() {

    let completedFields = 0;

    // Check how many fields are filled
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Each field represents 25%
    let progress = completedFields * 25;

    // Update progress bar
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "%";

    // Display message at 100%
    if (progress === 100) {
        message.textContent = "Ready to submit!";
    } else {
        message.textContent = "";
    }
}

/* Add Event Listener to All Fields */
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});

/* Form Submit Event */
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (form.checkValidity()) {

        alert("Registration submitted successfully!");

        form.reset();

        updateProgress();
    }

});

