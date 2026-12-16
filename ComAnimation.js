// Section Reveal Animation

// Section Reveal Animation using IntersectionObserver
(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;

                element.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(60px) scale(0.95)",
                            filter: "blur(10px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0) scale(1)",
                            filter: "blur(0px)"
                        }
                    ],
                    {
                        duration: 900,
                        easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                        fill: "forwards"
                    }
                );

                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    elements.forEach(element => {
        observer.observe(element);
    });
})();



// Hover Details Toggle
const details = document.getElementById("Hover-Details");

details.addEventListener("mouseenter", () => {
    details.setAttribute("open", true);
});
document.addEventListener("mousedown", (event) => {
    if (!details.contains(event.target)) {
    details.open = false;
    }
});


// Service Page Button Navigation
const serviceIDs = ["SP1", "SP2", "SP3", "SP4", "SP5", "SP6", "SP7"];

serviceIDs.forEach(id => {
    const element = document.getElementById(id);

    if (element) {
        element.addEventListener("click", () => {
            window.location.href = "Service.html";
        });
    }
});