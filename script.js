
document.addEventListener("DOMContentLoaded", () => {

    // Active navigation
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("nav a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // Scroll animations
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

   document.querySelectorAll(
    ".card, .stat, .image-card, .split-section").forEach(element => {
        element.classList.add("fade-in");
        observer.observe(element);
    });

    // Animated statistics
    document.querySelectorAll(".stat h3").forEach(stat => {
        const original = stat.textContent.trim();
        const target = parseInt(original.replace(/,/g, ""), 10);

        if (isNaN(target)) return;

        const suffix = original.includes("%") ? "%" : "";
        const duration = 1500;

        const statObserver = new IntersectionObserver(entries => {
            if (!entries[0].isIntersecting) return;

            const start = performance.now();

            function animate(now) {
                const progress = Math.min((now - start) / duration, 1);
                const value = Math.floor(progress * target);

                stat.textContent = value.toLocaleString() + suffix;

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            }

            requestAnimationFrame(animate);
            statObserver.disconnect();

        });

        statObserver.observe(stat);
    });

    // Back-to-top button
    const button = document.createElement("button");

    button.innerHTML = "↑";
    button.id = "backToTop";
    button.setAttribute("aria-label", "Back to top");

    document.body.appendChild(button);

    window.addEventListener("scroll", () => {
        button.classList.toggle("show", window.scrollY > 300);
    });

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
