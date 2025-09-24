document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const alertDiv = document.getElementById("formAlert");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alertDiv.textContent = "Por favor completa todos los campos.";
            alertDiv.style.color = "red";
            return;
        }

        // Simulación de envío
        alertDiv.textContent = "¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.";
        alertDiv.style.color = "green";

        // Limpiar formulario
        form.reset();
    });
});
