
const volunteerModal = document.getElementById("volunteerModal");

const openButton = document.getElementById("openVolunteerForm");

const closeButton = document.getElementById("closeVolunteerForm");

// Open the volunteer form
openButton.addEventListener("click", () => {
    volunteerModal.showModal();
});

// Close the volunteer form
closeButton.addEventListener("click", () => {
    volunteerModal.close();
});

// Close when clicking outside the form
volunteerModal.addEventListener("click", (event) => {
    if (event.target === volunteerModal) {
        volunteerModal.close();
    }
});
