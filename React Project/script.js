// ================== ELEMENTS ==================
const modal = document.getElementById("authModal");
const loginBtn = document.getElementById("loginBtn");
const signInBtns = document.querySelectorAll(".openSignInBtn");
const signUpBtns = document.querySelectorAll(".openSignUpBtn");
const tabButtons = document.querySelectorAll('.tab-btn');
const forms = document.querySelectorAll('.auth-form');
const switchLinks = document.querySelectorAll('.switch-tab');
const getStartedBtns = document.querySelectorAll("#openSignUpHero, #openSignUpCTA");
const registrationFormSection = document.querySelector(".form-section");

// ================== MODAL ==================
// Hide modal by default
modal.style.display = "none";

// Open modal and show specific tab/form
function openModal(tab = "signin") {
    modal.style.display = "flex";

    // Activate proper tab button
    tabButtons.forEach(b => b.classList.remove('active'));
    document.querySelector(`.tab-btn[data-tab="${tab}"]`).classList.add('active');

    // Show proper form
    forms.forEach(f => f.classList.remove('active'));
    document.getElementById(`${tab}-form`).classList.add('active');
}

// Close modal if clicking outside the card
window.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
});

// ================== NAVBAR / DROPDOWN BUTTONS ==================
loginBtn.addEventListener("click", () => openModal("signin"));

// Sign In buttons (dropdown)
signInBtns.forEach(btn => {
    btn.addEventListener("click", e => {
        e.stopPropagation();
        openModal("signin");
    });
});

// Sign Up buttons (dropdown, hero, CTA)
signUpBtns.forEach(btn => {
    btn.addEventListener("click", e => {
        e.stopPropagation();
        openModal("signup");
    });
});

// ================== TAB BUTTONS ==================
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;

        // Activate tab button
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show form
        forms.forEach(f => f.classList.remove('active'));
        document.getElementById(`${tab}-form`).classList.add('active');
    });
});

// ================== SWITCH LINKS INSIDE FORMS ==================
switchLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const tab = link.dataset.tab;
        openModal(tab);
    });
});
// Close button
const modalClose = document.getElementById("modalClose");
modalClose.addEventListener("click", () => {
    modal.style.display = "none";
});

// ================== GET STARTED BUTTONS ==================
getStartedBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        registrationFormSection.scrollIntoView({ behavior: "smooth" });
    });
});
