
const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const userId = document.getElementById("userId").value.trim();
    const facility = document.getElementById("facility").value;
    const reservationDate = document.getElementById("reservationDate").value;
    const startTime = document.getElementById("startTime").value;
    const endTime = document.getElementById("endTime").value;
    const purpose = document.getElementById("purpose").value.trim();

    formMessage.textContent = "";
    formMessage.className = "message";

    if (endTime <= startTime) {

        formMessage.textContent =
            "Invalid reservation time!\n" +
            "The end time must be later than the start time. Please correct your schedule.";

        formMessage.classList.add("error");

        document.getElementById("endTime").focus();

        return;
    }

    const dateObject = new Date(reservationDate + "T00:00:00");

    const formattedDate = dateObject.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    function formatTime(timeValue) {

        const [hours, minutes] = timeValue.split(":").map(Number);

        const timeObject = new Date();
        timeObject.setHours(hours, minutes, 0, 0);

        return timeObject.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit"
        });
    }

    const formattedStartTime = formatTime(startTime);
    const formattedEndTime = formatTime(endTime);

    formMessage.textContent =
        "Reservation Request Submitted Successfully!\n\n" +
        "Thank you, " + fullName + "!\n\n" +
        "Student ID: " + userId + "\n" +
        "Facility: " + facility + "\n" +
        "Reservation Date: " + formattedDate + "\n" +
        "Schedule: " + formattedStartTime + " - " + formattedEndTime + "\n" +
        "Purpose: " + purpose + "\n\n" +
        "Your request has been recorded and is awaiting approval.";

    formMessage.classList.add("success");

    formMessage.setAttribute("role", "status");

});
