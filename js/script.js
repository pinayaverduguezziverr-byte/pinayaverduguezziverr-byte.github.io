// --- CONFIGURACIÓN DE ESCENA THREE.JS ---
let scene, camera, renderer;
let mainMesh, shieldMesh, particleSystem;
let mouseX = 0, mouseY = 0;

const container = document.getElementById('canvas-container');

function init3D() {
    // 1. Escena y Cámara
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // 2. Renderizador Hiperrealista
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 3. Luces de Estudio Tecnológico
    const ambientLight = new THREE.AmbientLight(0x0b1a30, 1.5);
    scene.add(ambientLight);

    const pointLightBlue = new THREE.PointLight(0x00a8ff, 3, 50);
    pointLightBlue.position.set(5, 5, 5);
    scene.add(pointLightBlue);

    const pointLightSilver = new THREE.PointLight(0xffffff, 2, 30);
    pointLightSilver.position.set(-5, -5, 3);
    scene.add(pointLightSilver);

    // 4. OBJETO 1: El Triángulo Metálico de AndesTech (Logo)
    const coneGeo = new THREE.ConeGeometry(1.6, 2.2, 3); // Pirámide triangular de 3 caras
    const metalMaterial = new THREE.MeshStandardMaterial({
        color: 0xc0c0c0,
        metalness: 0.9,
        roughness: 0.2,
        wireframe: false
    });
    mainMesh = new THREE.Mesh(coneGeo, metalMaterial);
    mainMesh.position.x = 1.5; // Desplazado a la derecha para dejar ver el texto
    scene.add(mainMesh);

    // 5. OBJETO 2: Escudo Digital de Ciberseguridad (Orbital)
    const shieldGeo = new THREE.TorusGeometry(1.8, 0.05, 8, 4); // Forma abstracta geométrica
    const shieldMat = new THREE.MeshBasicMaterial({
        color: 0x00a8ff,
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    shieldMesh.position.x = 1.5;
    scene.add(shieldMesh);

    // 6. SISTEMA DE PARTÍCULAS DINÁMICAS (Fondo Vivo)
    const particleCount = 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 12;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
        color: 0x00a8ff,
        size: 0.03,
        transparent: true,
        opacity: 0.6
    });

    particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // Eventos
    window.addEventListener('resize', onWindowResize);
    document.addEventListener('mousemove', onMouseMove);

    animate();
}

// --- BUCLE DE ANIMACIÓN (60 FPS) ---
function animate() {
    requestAnimationFrame(animate);

    // Rotación orgánica de los modelos 3D
    if (mainMesh) {
        mainMesh.rotation.y += 0.01;
        mainMesh.rotation.x += 0.005;
    }
    if (shieldMesh) {
        shieldMesh.rotation.z -= 0.005;
        shieldMesh.rotation.y += 0.002;
    }

    // El sistema de partículas sigue de forma suave los movimientos del mouse
    particleSystem.rotation.x += (mouseY * 0.05 - particleSystem.rotation.x) * 0.05;
    particleSystem.rotation.y += (mouseX * 0.05 - particleSystem.rotation.y) * 0.05;

    renderer.render(scene, camera);
}

// --- INTERACTIVIDAD Y EVENTOS ---
function onMouseMove(event) {
    // Normalizamos las coordenadas del mouse
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Lógica para cambiar de pestañas en la interfaz
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => sec.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');

    // Cambios dinámicos de posición de la cámara según la sección
    if (sectionId === 'contacto' || sectionId === 'pilares') {
        mainMesh.position.x = -1.8; // Mover objeto a la izquierda
        shieldMesh.position.x = -1.8;
    } else {
        mainMesh.position.x = 1.5;  // Regresar objeto a la derecha
        shieldMesh.position.x = 1.5;
    }
}

// Cambiar propiedades de los objetos cuando el usuario explora los pilares
function change3DObject(type) {
    if (type === 'seguridad') {
        mainMesh.material.color.setHex(0x00a8ff); // Se ilumina en azul de alerta ciberseguridad
        shieldMesh.material.opacity = 0.9;       // El escudo se vuelve sólido
    } else if (type === 'software') {
        mainMesh.material.color.setHex(0xffffff); // Cambia a plata pulida brillante
        shieldMesh.material.opacity = 0.2;
    } else {
        mainMesh.material.color.setHex(0xc0c0c0); // Color por defecto
        shieldMesh.material.opacity = 0.4;
    }
}

// Inicializar al cargar la página
window.onload = init3D;