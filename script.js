// Contact form handler
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const action = form.getAttribute("action");

    try {
        const response = await fetch(action, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" },
        });

        if (response.ok) {
            status.textContent = "Message sent! I'll get back to you soon.";
            status.className = "form-status success";
            status.hidden = false;
            form.reset();
        } else {
            throw new Error("Form submission failed");
        }
    } catch {
        status.textContent = "Something went wrong. Please try again or email me directly.";
        status.className = "form-status error";
        status.hidden = false;
    }
});
