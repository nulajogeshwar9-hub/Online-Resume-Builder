// ================================
// BASIC FORM VALIDATION
// ================================
function validateForm() {
    let inputs = document.querySelectorAll("input[required]");
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === "") {
            alert("Please fill all required fields");
            return false;
        }
    }
    return true;
}

// ================================
// LIVE PREVIEW (OPTIONAL FEATURE)
// ================================
// If you later add preview in steps

function updatePreview() {
    // Personal Info
    let name = document.querySelector("[name='name']");
    let email = document.querySelector("[name='email']");
    let phone = document.querySelector("[name='phone']");

    if (name && document.getElementById("p_name")) {
        document.getElementById("p_name").innerText = name.value;
    }

    if (email && phone && document.getElementById("p_contact")) {
        document.getElementById("p_contact").innerText =
            email.value + " | " + phone.value;
    }

    // Education
    let tenth = document.querySelector("[name='tenth_school']");
    if (tenth && document.getElementById("p_10th")) {
        document.getElementById("p_10th").innerText = tenth.value;
    }

    let inter = document.querySelector("[name='inter_college']");
    if (inter && document.getElementById("p_inter")) {
        document.getElementById("p_inter").innerText = inter.value;
    }

    let btech = document.querySelector("[name='btech_college']");
    if (btech && document.getElementById("p_btech")) {
        document.getElementById("p_btech").innerText = btech.value;
    }
}

// ================================
// AUTO ATTACH EVENTS
// ================================
document.addEventListener("DOMContentLoaded", function () {
    let inputs = document.querySelectorAll("input, textarea");

    inputs.forEach(input => {
        input.addEventListener("keyup", updatePreview);
    });
});