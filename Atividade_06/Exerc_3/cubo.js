const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 }); 

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const ambientLight = new THREE.AmbientLight(0xadd8e6, 0.8); 
scene.add(ambientLight);


const directionalLight = new THREE.DirectionalLight(0xf08080, 1.5); 
directionalLight.position.set(5, -10, -7.5); 
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0xffffff, 0.5, 100);
pointLight.position.set(-10, 5, 10);
scene.add(pointLight);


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
    
    pointLight.position.x = 10 * Math.sin(Date.now() * 0.001);
    pointLight.position.z = 10 * Math.cos(Date.now() * 0.001);
    
    renderer.render(scene, camera);
}

animate();

camera.position.z = 5;


window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});