document.addEventListener("DOMContentLoaded", function () {
    // === THREE.JS SETUP ===
    let scene = new THREE.Scene();
    let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    let renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("threejs-background"), alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    
    // Create Moving Particles
    let particles = [];
    let particleGeometry = new THREE.SphereGeometry(0.1, 16, 16);
    let particleMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });

    for (let i = 0; i < 100; i++) {
        let particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.position.set(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10
        );
        scene.add(particle);
        particles.push(particle);
    }

    camera.position.z = 5;

    function animateParticles() {
        requestAnimationFrame(animateParticles);
        particles.forEach(p => {
            p.position.x += (Math.random() - 0.5) * 0.01;
            p.position.y += (Math.random() - 0.5) * 0.01;
            p.position.z += (Math.random() - 0.5) * 0.01;
        });
        renderer.render(scene, camera);
    }
    animateParticles();

    // === LANDING PAGE ANIMATION ===
    gsap.fromTo(".animate-text", 
        { opacity: 0, y: -50 }, 
        { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo(".fade-in", 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 1.5, delay: 1, ease: "elastic.out(1, 0.5)" }
    );
});

// === HANDLE WINDOW RESIZE ===
window.addEventListener("resize", () => {
    let canvas = document.getElementById("threejs-background");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
