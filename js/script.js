
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {

        const open = navLinks.classList.toggle("open");

        menuToggle.textContent = open ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(open));

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // =====================================
    // 2. THREE.JS 3D HERO SCENE
    // =====================================

    async function createThreeScene() {

        const canvas = document.getElementById("heroCanvas");

        if (!canvas) return;

        try {

            const THREE = await import(
                "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
            );

            // SCENE

            const scene = new THREE.Scene();

            // CAMERA

            const camera = new THREE.PerspectiveCamera(
                45,
                1,
                0.1,
                100
            );

            camera.position.z = 7;

            // RENDERER

            const renderer = new THREE.WebGLRenderer({
                canvas: canvas,
                alpha: true,
                antialias: true,
                powerPreference: "low-power"
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 1.5)
            );

            renderer.outputColorSpace = THREE.SRGBColorSpace;

            renderer.toneMapping = THREE.ACESFilmicToneMapping;

            renderer.toneMappingExposure = 1.2;


            // LIGHTING

            const ambientLight = new THREE.AmbientLight(
                0x8099c9,
                1.5
            );

            scene.add(ambientLight);

            const blueLight = new THREE.PointLight(
                0x448aff,
                45,
                12
            );

            blueLight.position.set(3, 3, 4);

            scene.add(blueLight);


            const cyanLight = new THREE.PointLight(
                0x56dfff,
                35,
                10
            );

            cyanLight.position.set(-3, -2, 3);

            scene.add(cyanLight);


            const purpleLight = new THREE.PointLight(
                0x9274ff,
                30,
                10
            );

            purpleLight.position.set(0, 3, -3);

            scene.add(purpleLight);


            // MAIN 3D OBJECT

            const mainGroup = new THREE.Group();

            scene.add(mainGroup);

            // OUTER GEOMETRY

            const geometry = new THREE.IcosahedronGeometry(
                1.55,
                2
            );

            const material = new THREE.MeshPhysicalMaterial({

                color: 0x6b9cff,

                metalness: 0.75,

                roughness: 0.2,

                transmission: 0.15,

                transparent: true,

                opacity: 0.8,

                clearcoat: 1,

                clearcoatRoughness: 0.1,

                wireframe: true

            });

            const mainObject = new THREE.Mesh(
                geometry,
                material
            );

            mainGroup.add(mainObject);


            // INNER GLASS SPHERE

            const innerGeometry = new THREE.SphereGeometry(
                0.85,
                32,
                32
            );

            const innerMaterial = new THREE.MeshPhysicalMaterial({

                color: 0x659dff,

                metalness: 0.45,

                roughness: 0.15,

                transparent: true,

                opacity: 0.16,

                transmission: 0.65,

                thickness: 1.2,

                clearcoat: 1

            });

            const innerSphere = new THREE.Mesh(
                innerGeometry,
                innerMaterial
            );

            mainGroup.add(innerSphere);


            // OUTER RINGS

            const ringMaterial = new THREE.MeshBasicMaterial({

                color: 0x75cfff,

                transparent: true,

                opacity: 0.5

            });

            const ringGeometry = new THREE.TorusGeometry(
                2.05,
                0.008,
                12,
                120
            );

            const ringOne = new THREE.Mesh(
                ringGeometry,
                ringMaterial
            );

            ringOne.rotation.x = Math.PI / 2.7;

            mainGroup.add(ringOne);


            const ringTwo = new THREE.Mesh(
                ringGeometry,
                new THREE.MeshBasicMaterial({

                    color: 0x927cff,

                    transparent: true,

                    opacity: 0.4

                })
            );

            ringTwo.rotation.y = Math.PI / 2.5;

            ringTwo.scale.set(0.8, 1.2, 1);

            mainGroup.add(ringTwo);


            // SMALL FLOATING OBJECTS

            const smallObjects = [];

            for (let i = 0; i < 6; i++) {

                const smallGeometry = new THREE.OctahedronGeometry(
                    0.12,
                    0
                );

                const smallMaterial = new THREE.MeshStandardMaterial({

                    color: i % 2 === 0 ? 0x71dfff : 0x9b8cff,

                    metalness: 0.8,

                    roughness: 0.2,

                    emissive: i % 2 === 0 ? 0x123b66 : 0x30205c,

                    emissiveIntensity: 1

                });

                const smallObject = new THREE.Mesh(
                    smallGeometry,
                    smallMaterial
                );

                smallObject.position.set(
                    (Math.random() - 0.5) * 5,
                    (Math.random() - 0.5) * 5,
                    (Math.random() - 0.5) * 2
                );

                mainGroup.add(smallObject);

                smallObjects.push(smallObject);

            }


            // PARTICLES

            const particleCount = 500;

            const particlePositions = new Float32Array(
                particleCount * 3
            );

            for (let i = 0; i < particleCount * 3; i++) {

                particlePositions[i] =
                    (Math.random() - 0.5) * 10;

            }

            const particleGeometry = new THREE.BufferGeometry();

            particleGeometry.setAttribute(
                "position",
                new THREE.BufferAttribute(
                    particlePositions,
                    3
                )
            );

            const particleMaterial = new THREE.PointsMaterial({

                color: 0x80bfff,

                size: 0.025,

                transparent: true,

                opacity: 0.65,

                sizeAttenuation: true

            });

            const particles = new THREE.Points(
                particleGeometry,
                particleMaterial
            );

            scene.add(particles);


            // MOUSE MOVEMENT

            let mouseX = 0;
            let mouseY = 0;

            const hero = document.getElementById("home");

            hero.addEventListener("pointermove", event => {

                const rect = hero.getBoundingClientRect();

                mouseX =
                    ((event.clientX - rect.left) / rect.width - 0.5);

                mouseY =
                    ((event.clientY - rect.top) / rect.height - 0.5);

            });

            hero.addEventListener("pointerleave", () => {

                mouseX = 0;
                mouseY = 0;

            });


            // RESPONSIVE SIZE

            function resizeScene() {

                const width = canvas.clientWidth;

                const height = canvas.clientHeight;

                if (!width || !height) return;

                camera.aspect = width / height;

                camera.updateProjectionMatrix();

                renderer.setSize(width, height, false);

            }

            const resizeObserver = new ResizeObserver(resizeScene);

            resizeObserver.observe(canvas);

            resizeScene();


            // ANIMATION

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            const clock = new THREE.Clock();

            let animationFrame;

            let running = true;

            function animate() {

                if (!running) return;

                animationFrame = requestAnimationFrame(animate);

                const time = clock.getElapsedTime();

                if (!reducedMotion) {

                    // MAIN OBJECT ROTATION

                    mainGroup.rotation.y += 0.0025;

                    mainGroup.rotation.x += 0.0008;

                    // SMOOTH MOUSE RESPONSE

                    mainGroup.rotation.y +=
                        (mouseX * 0.3 - mainGroup.rotation.y * 0.12) * 0.015;

                    mainGroup.rotation.x +=
                        (-mouseY * 0.25 - mainGroup.rotation.x * 0.12) * 0.015;

                    // FLOATING MOVEMENT

                    mainGroup.position.y =
                        Math.sin(time * 0.7) * 0.12;

                    // RING ROTATION

                    ringOne.rotation.z += 0.002;

                    ringTwo.rotation.x += 0.0015;

                    // PARTICLE MOVEMENT

                    particles.rotation.y = time * 0.015;

                    particles.rotation.x = time * 0.008;

                    // SMALL OBJECT MOVEMENT

                    smallObjects.forEach((object, index) => {

                        object.rotation.x += 0.006;

                        object.rotation.y += 0.008;

                        object.position.y +=
                            Math.sin(time + index) * 0.001;

                    });

                }

                renderer.render(scene, camera);

            }

            animate();


            // STOP ANIMATION WHEN PAGE IS HIDDEN

            document.addEventListener("visibilitychange", () => {

                if (document.hidden) {

                    running = false;

                    cancelAnimationFrame(animationFrame);

                } else if (!running) {

                    running = true;

                    clock.getDelta();

                    animate();

                }

            });


        } catch (error) {

            console.error("Three.js could not load:", error);

            canvas.style.display = "none";

        }

    }

    createThreeScene();


    // =====================================
    // 3. SCROLL REVEAL
    // =====================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-description, " +
        ".education-card, .skill-card, .concepts-card, " +
        ".project-card, .experience-card, " +
        ".certificate-card, .contact-link, .contact-message"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    // =====================================
    // 4. ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll("section[id]");

    const navItems = document.querySelectorAll(".nav-links a");

    const navObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navItems.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-30% 0px -60% 0px"
        }
    );

    sections.forEach(section => {

        navObserver.observe(section);

    });


    // =====================================
    // 5. BACK TO TOP
    // =====================================

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 450) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });


    // =====================================
    // 6. COPYRIGHT YEAR
    // =====================================

    document.getElementById("year").textContent =
        new Date().getFullYear();


});
