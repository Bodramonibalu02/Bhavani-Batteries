import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvasHost = document.querySelector('#battery-canvas');
const fallback = document.querySelector('.webgl-fallback');

function createBatteryScene() {
    if (!canvasHost || !window.WebGLRenderingContext) {
        if (fallback) fallback.hidden = false;
        return;
    }
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, canvasHost.clientWidth / canvasHost.clientHeight, 0.1, 100);
        camera.position.set(4.4, 2.4, 6.6);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(canvasHost.clientWidth, canvasHost.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        canvasHost.appendChild(renderer.domElement);

        const group = new THREE.Group();
        group.rotation.y = -0.28;
        scene.add(group);
        const shellMaterial = new THREE.MeshStandardMaterial({ color: 0x24342c, roughness: .3, metalness: .35 });
        const topMaterial = new THREE.MeshStandardMaterial({ color: 0x59695b, roughness: .24, metalness: .55 });
        const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x111817, roughness: .3, metalness: .2 });
        const limeMaterial = new THREE.MeshStandardMaterial({ color: 0xd5f442, emissive: 0x718a10, emissiveIntensity: 1.5, roughness: .25 });

        const shell = new THREE.Mesh(new THREE.BoxGeometry(2.65, 2.85, 1.7), shellMaterial);
        shell.position.y = 0.05;
        group.add(shell);
        const top = new THREE.Mesh(new THREE.BoxGeometry(2.7, .28, 1.75), topMaterial);
        top.position.y = 1.58;
        group.add(top);
        const band = new THREE.Mesh(new THREE.BoxGeometry(2.72, .16, 1.78), limeMaterial);
        band.position.y = .88;
        group.add(band);
        const label = new THREE.Mesh(new THREE.BoxGeometry(1.75, .78, .025), darkMaterial);
        label.position.set(0, .2, .865);
        group.add(label);
        const labelCanvas = document.createElement('canvas');
        labelCanvas.width = 640;
        labelCanvas.height = 280;
        const labelContext = labelCanvas.getContext('2d');
        labelContext.fillStyle = '#111817';
        labelContext.fillRect(0, 0, labelCanvas.width, labelCanvas.height);
        labelContext.strokeStyle = '#d5f442';
        labelContext.lineWidth = 5;
        labelContext.strokeRect(14, 14, labelCanvas.width - 28, labelCanvas.height - 28);
        labelContext.fillStyle = '#d5f442';
        labelContext.font = '700 58px Arial, sans-serif';
        labelContext.textAlign = 'center';
        labelContext.fillText('BHAVANI', labelCanvas.width / 2, 120);
        labelContext.fillStyle = '#e9e8e1';
        labelContext.font = '500 34px Arial, sans-serif';
        labelContext.fillText('BATTERIES', labelCanvas.width / 2, 174);
        labelContext.fillStyle = '#d5f442';
        labelContext.fillRect(288, 207, 64, 24);
        labelContext.fillStyle = '#111817';
        labelContext.fillRect(352, 214, 8, 10);
        const labelTexture = new THREE.CanvasTexture(labelCanvas);
        labelTexture.colorSpace = THREE.SRGBColorSpace;
        const brandPlate = new THREE.Mesh(new THREE.PlaneGeometry(1.68, .735), new THREE.MeshBasicMaterial({ map: labelTexture }));
        brandPlate.position.set(0, .2, .881);
        group.add(brandPlate);

        [-.78, .78].forEach((x, index) => {
            const terminal = new THREE.Mesh(new THREE.CylinderGeometry(.19, .22, .22, 24), index === 0 ? limeMaterial : topMaterial);
            terminal.rotation.z = Math.PI / 2;
            terminal.position.set(x, 1.82, 0);
            group.add(terminal);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(.21, .035, 10, 24), limeMaterial);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(x, 1.83, 0);
            group.add(ring);
        });

        const pulseGroup = new THREE.Group();
        for (let i = 0; i < 4; i += 1) {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9 + i * .18, .012, 8, 80), new THREE.MeshBasicMaterial({ color: 0xd5f442, transparent: true, opacity: .34 - i * .06 }));
            ring.rotation.x = Math.PI / 2;
            ring.position.y = -1.55;
            pulseGroup.add(ring);
        }
        group.add(pulseGroup);

        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(150 * 3);
        for (let i = 0; i < positions.length; i += 3) {
            positions[i] = (Math.random() - .5) * 5.5;
            positions[i + 1] = (Math.random() - .5) * 5;
            positions[i + 2] = (Math.random() - .5) * 3.5;
        }
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleField = new THREE.Points(particles, new THREE.PointsMaterial({ color: 0xd5f442, size: .025, transparent: true, opacity: .75 }));
        scene.add(particleField);

        scene.add(new THREE.HemisphereLight(0xd9f6d1, 0x101918, 2.2));
        const keyLight = new THREE.DirectionalLight(0xd5f442, 3.5);
        keyLight.position.set(3, 5, 4);
        scene.add(keyLight);
        const rimLight = new THREE.PointLight(0x8ab5a0, 6, 10);
        rimLight.position.set(-4, 1, -2);
        scene.add(rimLight);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enableZoom = false;
        controls.minPolarAngle = Math.PI * .32;
        controls.maxPolarAngle = Math.PI * .65;
        controls.autoRotate = true;
        controls.autoRotateSpeed = .7;

        const resize = () => {
            camera.aspect = canvasHost.clientWidth / canvasHost.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvasHost.clientWidth, canvasHost.clientHeight);
        };
        window.addEventListener('resize', resize);
        const animate = (time) => {
            const seconds = time * .001;
            pulseGroup.rotation.z = seconds * .2;
            pulseGroup.children.forEach((ring, index) => { ring.scale.setScalar(1 + Math.sin(seconds * 1.7 + index) * .035); });
            particleField.rotation.y = seconds * .035;
            controls.update();
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    } catch (error) {
        canvasHost.innerHTML = '';
        if (fallback) fallback.hidden = false;
    }
}

createBatteryScene();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => nav?.classList.toggle('open'));

document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => nav?.classList.remove('open')));

document.querySelectorAll('[data-choice-group] .choice').forEach((choice) => {
    choice.addEventListener('click', () => {
        choice.parentElement.querySelectorAll('.choice').forEach((item) => item.classList.remove('active'));
        choice.classList.add('active');
    });
});

const recommendations = {
    Car: { title: 'Exide MLDIN50', copy: 'A dependable 12V choice for everyday city driving, with free fitment included.' },
    '2-wheeler': { title: 'Amaron Go 2W', copy: 'A compact, maintenance-free battery with strong starts for daily rides.' },
    Commercial: { title: 'Tata Green Volt', copy: 'Heavy-duty starting power and vibration resistance for demanding routes.' },
    'Home inverter': { title: 'Luminous Red Charge', copy: 'Long backup and reliable deep-cycle performance for home essentials.' }
};
const finderForm = document.querySelector('#finder-form');
const panel = document.querySelector('.finder-panel');
finderForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const vehicle = document.querySelector('.choice.active')?.dataset.value || 'Car';
    const brand = document.querySelector('#brand').value;
    const match = recommendations[vehicle];
    const brandTitle = brand !== 'Any trusted brand' ? `${brand} ${vehicle === '2-wheeler' ? '2W' : 'Power Cell'}` : match.title;
    document.querySelector('#recommendation-title').textContent = brand === 'Any trusted brand' ? match.title : brandTitle;
    document.querySelector('#recommendation-copy').textContent = match.copy;
    document.querySelector('#recommendation').hidden = false;
    finderForm.hidden = true;
    panel.querySelector('.progress span').style.width = '100%';
});
document.querySelector('#reset-finder')?.addEventListener('click', () => {
    document.querySelector('#recommendation').hidden = true;
    finderForm.hidden = false;
    panel.querySelector('.progress span').style.width = '50%';
});

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('revealed');
}), { threshold: .12 });
document.querySelectorAll('.reveal,.reveal-delay').forEach((element) => observer.observe(element));
