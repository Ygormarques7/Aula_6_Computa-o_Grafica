const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

let rotationIncrementX = 0;
let rotationIncrementY = 0;
const ROTATION_SPEED = 0.02; 

const geometry = new THREE.BoxGeometry();
const textureLoader = new THREE.TextureLoader();
const materials = [
    new THREE.MeshStandardMaterial({ color: 0xff0000 }), 
    new THREE.MeshStandardMaterial({ color: 0xff0000 }),
    new THREE.MeshStandardMaterial({ color: 0xff0000 }),
    new THREE.MeshStandardMaterial({ color: 0xff0000 }),
    new THREE.MeshStandardMaterial({ color: 0xff0000 }),
    new THREE.MeshStandardMaterial({ color: 0xff0000 })
];
const cube = new THREE.Mesh(geometry, materials);
scene.add(cube);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); 
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 3.0); 
directionalLight.position.set(10, 20, 15);
directionalLight.castShadow = true; 
scene.add(directionalLight);

window.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowUp':
            rotationIncrementX = -ROTATION_SPEED;
            break;
        case 'ArrowDown':
            rotationIncrementX = ROTATION_SPEED;
            break;
        case 'ArrowLeft':
            rotationIncrementY = ROTATION_SPEED;
            break;
        case 'ArrowRight':
            rotationIncrementY = -ROTATION_SPEED;
            break;
    }
});

window.addEventListener('keyup', (event) => {
    switch (event.key) {
        case 'ArrowUp':
        case 'ArrowDown':
            rotationIncrementX = 0;
            break;
        case 'ArrowLeft':
        case 'ArrowRight':
            rotationIncrementY = 0;
            break;
    }
});

function animate() {
    requestAnimationFrame(animate);
    
    cube.rotation.x += rotationIncrementX;
    cube.rotation.y += rotationIncrementY;
    
    renderer.render(scene, camera);
}

animate();

camera.position.z = 5;