// Initialize Three.js Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// Ferrari Model Construction (Stylized using Primitives)
const carGroup = new THREE.Group();

// Material
const redMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xff0000, 
    roughness: 0.3, 
    metalness: 0.7 
});
const blackMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x111111, 
    roughness: 0.8 
});
const glassMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x222244, 
    roughness: 0.1, 
    metalness: 0.9,
    transparent: true,
    opacity: 0.7
});

// 1. Car Body (Main Chassis)
const bodyGeometry = new THREE.BoxGeometry(4, 0.8, 2);
const body = new THREE.Mesh(bodyGeometry, redMaterial);
body.position.y = 0.5;
carGroup.add(body);

// 2. Cabin (Roof and Windshield)
const cabinGeometry = new THREE.BoxGeometry(2, 0.6, 1.8);
const cabin = new THREE.Mesh(cabinGeometry, redMaterial);
cabin.position.set(-0.2, 1.1, 0);
carGroup.add(cabin);

// Windshield
const windshieldGeometry = new THREE.BoxGeometry(1.8, 0.5, 0.1);
const windshield = new THREE.Mesh(windshieldGeometry, glassMaterial);
windshield.position.set(-0.3, 1.2, 0.9);
windshield.rotation.x = -0.2;
carGroup.add(windshield);

// 3. Wheels (Simplified)
const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });

function createWheel(x, z) {
    const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, 0.4, z);
    return wheel;
}

// Front wheels
carGroup.add(createWheel(1.2, 1));
carGroup.add(createWheel(1.2, -1));
// Rear wheels
carGroup.add(createWheel(-1.2, 1));
carGroup.add(createWheel(-1.2, -1));

// 4. Details: Headlights and Grille
const headlightGeometry = new THREE.BoxGeometry(0.1, 0.2, 0.3);
const headlightMaterial = new THREE.MeshStandardMaterial({ color: 0xffffcc, emissive: 0xffffcc, emissiveIntensity: 0.5 });
const headlightL = new THREE.Mesh(headlightGeometry, headlightMaterial);
headlightL.position.set(2.0, 0.6, 0.8);
const headlightR = new THREE.Mesh(headlightGeometry, headlightMaterial);
headlightR.position.set(2.0, 0.6, -0.8);
carGroup.add(headlightL);
carGroup.add(headlightR);

// Grille
const grilleGeometry = new THREE.BoxGeometry(0.1, 0.3, 1.5);
const grille = new THREE.Mesh(grilleGeometry, blackMaterial);
grille.position.set(2.05, 0.5, 0);
carGroup.add(grille);

// Position the car in the scene
carGroup.position.y = -0.5;
scene.add(carGroup);

// Camera Position
camera.position.z = 6;
camera.position.y = 2;

// GSAP Scroll Animation
gsap.registerPlugin(ScrollTrigger);

// Timeline for scroll-based animation
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".content",
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrubbing effect
    }
});

// Animate car rotation and position based on scroll
tl.to(carGroup.rotation, {
    y: Math.PI * 2, // Full 360-degree rotation
    x: 0.5,         // Slight tilt
    duration: 1
}, 0);

tl.to(carGroup.position, {
    y: 1,           // Move car up as you scroll
    x: -2,          // Move car left
    duration: 1
}, 0);

// Camera movement for parallax effect
tl.to(camera.position, {
    y: 3,
    z: 8,
    duration: 1
}, 0);

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();
