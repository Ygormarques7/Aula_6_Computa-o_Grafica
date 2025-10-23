const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


const cubeGeometry = new THREE.BoxGeometry(1, 1, 1); 
const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 }); 
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.position.x = -2; 
scene.add(cube);

const sphereGeometry = new THREE.SphereGeometry(0.75, 32, 32); 
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 }); 
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.x = 0; 
scene.add(sphere);

const cylinderGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1.5, 32); 
const cylinderMaterial = new THREE.MeshStandardMaterial({ color: 0x0000ff }); 
const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
cylinder.position.x = 2; 
scene.add(cylinder);

const ambientLight = new THREE.AmbientLight(0x404040, 0.5); 
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0); 
directionalLight.position.set(5, 10, 7.5); 
scene.add(directionalLight);

let rotationSpeedX = 0.01; 
let rotationSpeedY = 0.01;
const SPEED_STEP = 0.005;

window.addEventListener('keydown', (event) => {

    switch (event.key) {
        case 'ArrowUp':
            rotationSpeedX = rotationSpeedX + SPEED_STEP;
            rotationSpeedY = rotationSpeedY + SPEED_STEP;      
            break;

        case 'ArrowDown':
            let newAbsX = rotationSpeedX - SPEED_STEP;
            let newAbsY = rotationSpeedY - SPEED_STEP;
            
            rotationSpeedX = newAbsX ;
            rotationSpeedY = newAbsY ;
            break;
            
        case 'ArrowLeft':
            rotationSpeedX *= -1;
            break;

        case 'ArrowRight':
            rotationSpeedY *= -1;
            break;
    }
});

function animate() {
    requestAnimationFrame(animate);
    
    cube.rotation.x -= rotationSpeedX; 
    cube.rotation.y -= rotationSpeedY;
    
    sphere.rotation.z += 0.005;
    
    cylinder.rotation.y += 0.02;
    cylinder.position.y = Math.sin(Date.now() * 0.001) * 0.5; 
    
    renderer.render(scene, camera);
}

animate();

camera.position.z = 5;

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});