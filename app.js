import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvasHost = document.querySelector('#battery-canvas');
const fallback = document.querySelector('.webgl-fallback');
const stageVoltage = document.querySelector('#stage-voltage');
const stageModel = document.querySelector('#stage-model');
const spinToggle = document.querySelector('#spin-toggle');
const presetButtons = document.querySelectorAll('.preset-btn');

const stagePresets = {
    car: {
        voltage: '12V • 50Ah',
        model: 'EXIDE MLDIN50',
        badge: '12V PRO',
        scale: [1, 1, 1]
    },
    bike: {
        voltage: '12V • 5Ah',
        model: 'AMARON PRO BIKE',
        badge: 'AGM 2W',
        scale: [0.74, 0.72, 0.7]
    },
    inverter: {
        voltage: '12V • 150Ah',
        model: 'LUMINOUS RED CHARGE',
        badge: 'TALL TUBULAR',
        scale: [0.92, 1.24, 0.94]
    }
};

let targetScale = new THREE.Vector3(1, 1, 1);
let drawPlateTexture = null;

function createBatteryScene() {
    if (!canvasHost || !window.WebGLRenderingContext) {
        if (fallback) fallback.hidden = false;
        return;
    }

    try {
        const scene = new THREE.Scene();
        const width = Math.max(canvasHost.clientWidth, 240);
        const height = Math.max(canvasHost.clientHeight, 240);
        const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);

        const updateCameraDistance = (w, h) => {
            const aspect = w / Math.max(h, 1);
            const dist = aspect < 1.05 ? 7.6 : 6.7;
            camera.aspect = aspect;
            camera.position.set(dist * 0.62, dist * 0.34, dist * 0.88);
            camera.updateProjectionMatrix();
        };
        updateCameraDistance(width, height);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        canvasHost.appendChild(renderer.domElement);

        const root = new THREE.Group();
        scene.add(root);

        const group = new THREE.Group();
        group.rotation.y = -0.32;
        root.add(group);

        const shellMaterial = new THREE.MeshStandardMaterial({
            color: 0x1e2c26,
            roughness: 0.34,
            metalness: 0.28
        });
        const topMaterial = new THREE.MeshStandardMaterial({
            color: 0x45564b,
            roughness: 0.25,
            metalness: 0.5
        });
        const darkMaterial = new THREE.MeshStandardMaterial({
            color: 0x0d1312,
            roughness: 0.32,
            metalness: 0.22
        });
        const limeMaterial = new THREE.MeshStandardMaterial({
            color: 0xd5f442,
            emissive: 0x6f8a0f,
            emissiveIntensity: 1.25,
            roughness: 0.24
        });
        const steelMaterial = new THREE.MeshStandardMaterial({
            color: 0xb7c0b8,
            roughness: 0.2,
            metalness: 0.82
        });

        const shell = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.55, 1.6), shellMaterial);
        shell.position.y = 0.02;
        group.add(shell);

        const topLid = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.26, 1.66), topMaterial);
        topLid.position.y = 1.4;
        group.add(topLid);

        const manifold = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.1, 0.92), darkMaterial);
        manifold.position.set(0, 1.56, 0);
        group.add(manifold);

        const band = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.13, 1.66), limeMaterial);
        band.position.y = 0.82;
        group.add(band);

        // 6 recessed cell caps along the top manifold
        for (let i = 0; i < 6; i += 1) {
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 18), topMaterial);
            cap.position.set(-0.75 + i * 0.3, 1.61, 0);
            group.add(cap);
        }

        // Front nameplate
        const labelBacking = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.82, 0.03), darkMaterial);
        labelBacking.position.set(0, 0.12, 0.815);
        group.add(labelBacking);

        const labelCanvas = document.createElement('canvas');
        labelCanvas.width = 640;
        labelCanvas.height = 290;
        const ctx = labelCanvas.getContext('2d');
        const labelTexture = new THREE.CanvasTexture(labelCanvas);
        labelTexture.colorSpace = THREE.SRGBColorSpace;

        let currentBadge = stagePresets.car.badge;
        const logoImg = new Image();
        logoImg.src = 'assets/logo.png';

        drawPlateTexture = (badgeText) => {
            currentBadge = badgeText;
            ctx.fillStyle = '#0d1312';
            ctx.fillRect(0, 0, labelCanvas.width, labelCanvas.height);
            ctx.strokeStyle = '#d5f442';
            ctx.lineWidth = 6;
            ctx.strokeRect(16, 16, labelCanvas.width - 32, labelCanvas.height - 32);

            const hasLogo = logoImg.complete && logoImg.naturalWidth > 0;
            if (hasLogo) {
                ctx.drawImage(logoImg, 44, 55, 180, 180);
            }

            const textX = hasLogo ? 425 : labelCanvas.width / 2;

            ctx.fillStyle = '#d5f442';
            ctx.font = `700 ${hasLogo ? 54 : 58}px Arial, sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('BHAVANI', textX, 110);

            ctx.fillStyle = '#e9e8e1';
            ctx.font = `500 ${hasLogo ? 30 : 32}px Arial, sans-serif`;
            ctx.fillText('BATTERIES', textX, 155);

            ctx.fillStyle = '#d5f442';
            ctx.fillRect(textX - 115, 188, 230, 42);
            ctx.fillStyle = '#0d1312';
            ctx.font = '700 22px Arial, sans-serif';
            ctx.fillText(badgeText, textX, 217);

            labelTexture.needsUpdate = true;
        };
        logoImg.addEventListener('load', () => drawPlateTexture(currentBadge));
        drawPlateTexture(currentBadge);

        const brandPlate = new THREE.Mesh(
            new THREE.PlaneGeometry(1.7, 0.77),
            new THREE.MeshBasicMaterial({ map: labelTexture })
        );
        brandPlate.position.set(0, 0.12, 0.832);
        group.add(brandPlate);

        // Terminals (+ lime collar, - brushed steel)
        [-0.84, 0.84].forEach((x, index) => {
            const post = new THREE.Mesh(
                new THREE.CylinderGeometry(0.16, 0.19, 0.24, 24),
                index === 1 ? limeMaterial : steelMaterial
            );
            post.position.set(x, 1.65, 0.44);
            group.add(post);

            const collar = new THREE.Mesh(
                new THREE.TorusGeometry(0.19, 0.032, 10, 24),
                index === 1 ? limeMaterial : topMaterial
            );
            collar.rotation.x = Math.PI / 2;
            collar.position.set(x, 1.56, 0.44);
            group.add(collar);
        });

        // Subtle base pulse rings kept compact inside viewport
        const pulseGroup = new THREE.Group();
        for (let i = 0; i < 3; i += 1) {
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(1.5 + i * 0.2, 0.01, 8, 72),
                new THREE.MeshBasicMaterial({
                    color: 0xd5f442,
                    transparent: true,
                    opacity: 0.26 - i * 0.06
                })
            );
            ring.rotation.x = Math.PI / 2;
            ring.position.y = -1.45;
            pulseGroup.add(ring);
        }
        root.add(pulseGroup);

        // Ambient particles
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(90 * 3);
        for (let i = 0; i < positions.length; i += 3) {
            positions[i] = (Math.random() - 0.5) * 4.6;
            positions[i + 1] = (Math.random() - 0.5) * 3.8;
            positions[i + 2] = (Math.random() - 0.5) * 3.2;
        }
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleField = new THREE.Points(
            particles,
            new THREE.PointsMaterial({ color: 0xd5f442, size: 0.028, transparent: true, opacity: 0.65 })
        );
        scene.add(particleField);

        scene.add(new THREE.HemisphereLight(0xe5f8da, 0x0d1514, 2.3));
        const keyLight = new THREE.DirectionalLight(0xd5f442, 3.2);
        keyLight.position.set(3.2, 5, 4.2);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xffffff, 1.2);
        fillLight.position.set(-3.5, 2.2, 3.2);
        scene.add(fillLight);

        const rimLight = new THREE.PointLight(0x8ab5a0, 5, 10);
        rimLight.position.set(-3.8, 1.4, -2.5);
        scene.add(rimLight);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.minPolarAngle = Math.PI * 0.34;
        controls.maxPolarAngle = Math.PI * 0.6;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.75;
        renderer.domElement.style.touchAction = 'pan-y';

        spinToggle?.addEventListener('click', () => {
            controls.autoRotate = !controls.autoRotate;
            spinToggle.setAttribute('aria-pressed', String(controls.autoRotate));
            spinToggle.textContent = controls.autoRotate ? 'Pause' : 'Spin';
        });

        const handleResize = () => {
            const w = Math.max(canvasHost.clientWidth, 200);
            const h = Math.max(canvasHost.clientHeight, 200);
            updateCameraDistance(w, h);
            renderer.setSize(w, h);
        };

        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(handleResize).observe(canvasHost);
        } else {
            window.addEventListener('resize', handleResize);
        }

        const animate = (time) => {
            const seconds = time * 0.001;
            group.scale.lerp(targetScale, 0.1);
            pulseGroup.rotation.z = seconds * 0.18;
            pulseGroup.children.forEach((ring, index) => {
                ring.scale.setScalar(1 + Math.sin(seconds * 1.6 + index) * 0.03);
            });
            particleField.rotation.y = seconds * 0.03;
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

// 3D Stage Preset Switcher
presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const key = btn.dataset.preset;
        const preset = stagePresets[key];
        if (!preset) return;

        presetButtons.forEach((item) => item.classList.remove('active'));
        btn.classList.add('active');

        if (stageVoltage) stageVoltage.textContent = preset.voltage;
        if (stageModel) stageModel.textContent = preset.model;
        targetScale.set(...preset.scale);
        drawPlateTexture?.(preset.badge);
    });
});

// Interactive Hotspots
const hotspots = document.querySelectorAll('.hotspot');
const popover = document.querySelector('#hotspot-popover');
const popoverTitle = document.querySelector('#hotspot-title');
const popoverDesc = document.querySelector('#hotspot-desc');

function closeHotspots() {
    hotspots.forEach((h) => h.setAttribute('aria-expanded', 'false'));
    if (popover) popover.hidden = true;
}

hotspots.forEach((hotspot) => {
    hotspot.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = hotspot.getAttribute('aria-expanded') === 'true';
        closeHotspots();
        if (!isOpen && popover && popoverTitle && popoverDesc) {
            hotspot.setAttribute('aria-expanded', 'true');
            popoverTitle.textContent = hotspot.querySelector('strong')?.textContent || 'Detail';
            popoverDesc.textContent = hotspot.dataset.detail || '';
            popover.hidden = false;
        }
    });
});

document.addEventListener('click', (event) => {
    if (popover && !popover.hidden && !popover.contains(event.target)) {
        closeHotspots();
    }
});

// Mobile Navigation Drawer
const menuToggle = document.querySelector('.menu-toggle');
const mobileDrawer = document.querySelector('#mobile-drawer');

function setMenuOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileDrawer.hidden = !open;
}

menuToggle?.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
});

mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        setMenuOpen(false);
        closeHotspots();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setMenuOpen(false);
});

// Smart Battery Finder
const usageConfig = {
    Car: {
        label: 'Fuel type',
        options: ['Petrol', 'Diesel', 'CNG / Hybrid']
    },
    '2-wheeler': {
        label: 'Vehicle style',
        options: ['Scooter', 'Commuter Bike', 'Cruiser / Sports']
    },
    Commercial: {
        label: 'Usage class',
        options: ['Cab / Pickup', 'LCV / Van', 'Heavy Truck / Bus']
    },
    'Home inverter': {
        label: 'Backup load',
        options: ['1–2 BHK Home', '3+ BHK Home', 'Shop / Office']
    }
};

const recommendationCatalog = {
    Car: {
        Exide: { model: 'Exide MLDIN50', specs: ['12V • 50Ah', '55M Warranty', 'Free Fitment'] },
        Amaron: { model: 'Amaron Flo DIN50', specs: ['12V • 50Ah', '55M Warranty', 'Zero Maintenance'] },
        'SF Sonic': { model: 'SF Sonic Flash Start', specs: ['12V • 45Ah', '48M Warranty', 'Free Fitment'] },
        'Tata Green': { model: 'Tata Green Velocity DIN', specs: ['12V • 50Ah', '48M Warranty', 'Free Fitment'] },
        Luminous: { model: 'Exide MLDIN50 (Top Car Fit)', specs: ['12V • 50Ah', '55M Warranty', 'Free Fitment'] },
        default: { model: 'Exide MLDIN50', specs: ['12V • 50Ah', '55M Warranty', 'Free Fitment'] },
        dieselBoost: 'High cold-cranking power tuned for diesel compression and AC load in Hyderabad summers.',
        baseCopy: 'A dependable 12V choice for smooth city ignition, with free doorstep fitting and instant old-battery buyback.'
    },
    '2-wheeler': {
        Exide: { model: 'Exide Xplore XLTZ5', specs: ['12V • 5Ah', '48M Warranty', 'VRLA Sealed'] },
        Amaron: { model: 'Amaron Pro Rider AP-BTZ5L', specs: ['12V • 5Ah', '48M Warranty', 'Spill-Proof'] },
        'SF Sonic': { model: 'SF Sonic Mobiker', specs: ['12V • 5Ah', '48M Warranty', 'Free Fitment'] },
        'Tata Green': { model: 'Tata Green Moto Z5', specs: ['12V • 5Ah', '48M Warranty', 'AGM Tech'] },
        Luminous: { model: 'Amaron Pro Rider AP-BTZ5L', specs: ['12V • 5Ah', '48M Warranty', 'Spill-Proof'] },
        default: { model: 'Amaron Pro Rider AP-BTZ5L', specs: ['12V • 5Ah', '48M Warranty', 'Spill-Proof'] },
        cruiserSpecs: ['12V • 9Ah', '48M Warranty', 'High Crank'],
        baseCopy: 'Factory-charged, vibration-resistant VRLA power for crisp electric starts on every daily ride.'
    },
    Commercial: {
        Exide: { model: 'Exide Xpress XP1000', specs: ['12V • 100Ah', '36M Warranty', 'Heavy Duty'] },
        Amaron: { model: 'Amaron HiWay 100Ah', specs: ['12V • 100Ah', '42M Warranty', 'High Endurance'] },
        'SF Sonic': { model: 'SF Sonic Trucker', specs: ['12V • 100Ah', '36M Warranty', 'High Crank'] },
        'Tata Green': { model: 'Tata Green Commercial Volt', specs: ['12V • 100Ah', '42M Warranty', 'Vibration Shield'] },
        Luminous: { model: 'Exide Xpress XP1000', specs: ['12V • 100Ah', '36M Warranty', 'Heavy Duty'] },
        default: { model: 'Tata Green Commercial Volt', specs: ['12V • 100Ah', '42M Warranty', 'Vibration Shield'] },
        heavySpecs: ['12V • 150Ah', '42M Warranty', 'Fleet Grade'],
        baseCopy: 'Reinforced thick plates built for high mileage, long highway runs, and reliable fleet uptime.'
    },
    'Home inverter': {
        Exide: { model: 'Exide InvaTubular IT500', specs: ['12V • 150Ah', '60M Warranty', 'Tall Tubular'] },
        Amaron: { model: 'Amaron Current CR1500', specs: ['12V • 150Ah', '60M Warranty', 'Low Water Loss'] },
        Luminous: { model: 'Luminous Red Charge RC 18000', specs: ['12V • 150Ah', '48M Warranty', 'Deep Cycle'] },
        'SF Sonic': { model: 'SF Sonic PowerBox Tubular', specs: ['12V • 150Ah', '48M Warranty', 'Fast Recharge'] },
        'Tata Green': { model: 'Luminous Red Charge RC 18000', specs: ['12V • 150Ah', '48M Warranty', 'Deep Cycle'] },
        default: { model: 'Luminous Red Charge RC 18000', specs: ['12V • 150Ah', '48M Warranty', 'Deep Cycle'] },
        largeSpecs: ['12V • 200Ah', '60M Warranty', 'Long Backup'],
        baseCopy: 'Deep-cycle tall tubular backup engineered for fast recharging and steady power during long outages.'
    }
};

const vehicleButtons = document.querySelectorAll('[data-choice-group="vehicle"] .choice');
const usageLabelEl = document.querySelector('#usage-label');
const usageSelect = document.querySelector('#fuel');
const brandSelect = document.querySelector('#brand');
const finderForm = document.querySelector('#finder-form');
const recommendationEl = document.querySelector('#recommendation');
const panel = document.querySelector('.finder-panel');
const step1Badge = document.querySelector('.finder-step[data-step="1"]');
const step2Badge = document.querySelector('.finder-step[data-step="2"]');

function syncUsageOptions(vehicle) {
    const config = usageConfig[vehicle] || usageConfig.Car;
    if (usageLabelEl) usageLabelEl.textContent = config.label;
    if (usageSelect) {
        usageSelect.innerHTML = config.options
            .map((opt) => `<option value="${opt}">${opt}</option>`)
            .join('');
    }
}

vehicleButtons.forEach((choice) => {
    choice.addEventListener('click', () => {
        vehicleButtons.forEach((item) => item.classList.remove('active'));
        choice.classList.add('active');
        syncUsageOptions(choice.dataset.value);
    });
});

finderForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const vehicle = document.querySelector('[data-choice-group="vehicle"] .choice.active')?.dataset.value || 'Car';
    const usage = usageSelect?.value || '';
    const brand = brandSelect?.value || 'Any trusted brand';

    const category = recommendationCatalog[vehicle] || recommendationCatalog.Car;
    const entry = category[brand] || category.default;
    let specs = [...entry.specs];
    let copy = category.baseCopy;

    if (vehicle === 'Car' && usage === 'Diesel') {
        specs = ['12V • 65Ah', specs[1], specs[2]];
        copy = category.dieselBoost;
    } else if (vehicle === '2-wheeler' && usage === 'Cruiser / Sports') {
        specs = category.cruiserSpecs;
    } else if (vehicle === 'Commercial' && usage === 'Heavy Truck / Bus') {
        specs = category.heavySpecs;
    } else if (vehicle === 'Home inverter' && (usage === '3+ BHK Home' || usage === 'Shop / Office')) {
        specs = category.largeSpecs;
    }

    const titleEl = document.querySelector('#recommendation-title');
    const contextEl = document.querySelector('#recommendation-context');
    const specsEl = document.querySelector('#recommendation-specs');
    const copyEl = document.querySelector('#recommendation-copy');
    const waLinkEl = document.querySelector('#recommendation-link');

    if (titleEl) titleEl.textContent = entry.model;
    if (contextEl) contextEl.textContent = `${vehicle} • ${usage}`;
    if (specsEl) specsEl.innerHTML = specs.map((item) => `<span>${item}</span>`).join('');
    if (copyEl) copyEl.textContent = copy;

    if (waLinkEl) {
        const message = `Hi Bhavani Batteries, I need a quote for ${entry.model} (${vehicle} - ${usage}, Brand preference: ${brand}).`;
        waLinkEl.href = `https://wa.me/917095240140?text=${encodeURIComponent(message)}`;
    }

    if (recommendationEl) recommendationEl.hidden = false;
    finderForm.hidden = true;
    panel?.querySelector('.progress span')?.style.setProperty('width', '100%');
    step1Badge?.classList.remove('active');
    step2Badge?.classList.add('active');
});

function resetFinder() {
    if (recommendationEl) recommendationEl.hidden = true;
    if (finderForm) finderForm.hidden = false;
    panel?.querySelector('.progress span')?.style.setProperty('width', '50%');
    step2Badge?.classList.remove('active');
    step1Badge?.classList.add('active');
}

document.querySelector('#reset-finder')?.addEventListener('click', resetFinder);

// Brand Quick-Select into Finder
document.querySelectorAll('.brand-item').forEach((item) => {
    item.addEventListener('click', () => {
        const chosenBrand = item.dataset.brand;
        if (brandSelect && chosenBrand) {
            brandSelect.value = chosenBrand;
        }
        resetFinder();
        document.querySelector('#find')?.scrollIntoView({ behavior: 'smooth' });
    });
});

// Interactive Service Cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card) => {
    const activate = () => {
        serviceCards.forEach((other) => other.classList.remove('active'));
        card.classList.add('active');
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activate();
        }
    });
});

// Live Hyderabad Showroom Open/Closed Indicator
function updateShowroomStatus() {
    const pill = document.querySelector('#open-status');
    if (!pill) return;

    try {
        const parts = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Kolkata',
            weekday: 'short',
            hour: 'numeric',
            minute: 'numeric',
            hour12: false
        }).formatToParts(new Date());

        const weekday = parts.find((p) => p.type === 'weekday')?.value;
        const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
        const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
        const totalMinutes = hour * 60 + minute;

        const isSunday = weekday === 'Sun';
        const openMinutes = isSunday ? 9 * 60 : 8 * 60 + 30;
        const closeMinutes = isSunday ? 14 * 60 : 20 * 60 + 30;
        const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

        let statusText;
        if (isOpen) {
            statusText = `Open now • Closes ${isSunday ? '2:00 PM' : '8:30 PM'}`;
        } else if (totalMinutes < openMinutes) {
            statusText = `Closed • Opens ${isSunday ? '9:00 AM' : '8:30 AM'}`;
        } else if (weekday === 'Sat') {
            statusText = 'Closed • Opens Sun 9:00 AM';
        } else {
            statusText = 'Closed • Opens tomorrow 8:30 AM';
        }

        pill.classList.toggle('closed', !isOpen);
        pill.innerHTML = `<span class="status-dot"></span> ${statusText}`;
    } catch {
        pill.innerHTML = '<span class="status-dot"></span> Open Mon–Sun';
    }
}

updateShowroomStatus();

// Scroll Reveal Observer
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
    },
    { threshold: 0.1 }
);
document.querySelectorAll('.reveal, .reveal-delay').forEach((element) => observer.observe(element));
