document.addEventListener("DOMContentLoaded", function () {
    const cursor = document.querySelector(".custom-cursor");
    const follower = document.querySelector(".cursor-follower");
    const canvas = document.getElementById("cursor-trails");
    const ctx = canvas.getContext("2d");

    let particles = [];

    // Set Canvas Size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Mouse Move Listener
    document.addEventListener("mousemove", (e) => {
        gsap.to(cursor, {
            duration: 0.2,
            x: e.clientX,
            y: e.clientY,
            ease: "power3.out",
        });

        gsap.to(follower, {
            duration: 0.4,
            x: e.clientX,
            y: e.clientY,
            ease: "power3.out",
        });

        createParticle(e.clientX, e.clientY);
    });

    // Particle Effect
    function createParticle(x, y) {
        let particle = {
            x: x,
            y: y,
            size: Math.random() * 4 + 1,
            alpha: 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
        };
        particles.push(particle);
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];

            p.x += p.speedX;
            p.y += p.speedY;
            p.alpha -= 0.02;

            ctx.fillStyle = `rgba(255, 0, 100, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            if (p.alpha <= 0) {
                particles.splice(i, 1);
                i--;
            }
        }

        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // Magnetic Hover Effect
    document.querySelectorAll("a, button, .interactive").forEach((element) => {
        element.addEventListener("mouseenter", () => {
            gsap.to(cursor, { scale: 1.5 });
            gsap.to(follower, { scale: 2, background: "rgba(255, 255, 255, 0.2)" });
        });

        element.addEventListener("mouseleave", () => {
            gsap.to(cursor, { scale: 1 });
            gsap.to(follower, { scale: 1, background: "rgba(255, 0, 100, 0.3)" });
        });
    });
});
