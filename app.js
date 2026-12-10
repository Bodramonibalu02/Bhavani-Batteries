import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { vehicleCatalog, quickPickIds } from './fitment-data.js';

const canvasHost = document.querySelector('#battery-canvas');
const fallback = document.querySelector('.webgl-fallback');
const stageVoltage = document.querySelector('#stage-voltage');
const stageModel = document.querySelector('#stage-model');
const spinToggle = document.querySelector('#spin-toggle');
const presetButtons = document.querySelectorAll('.preset-btn');
const hotspotOne = document.querySelector('.hotspot-one');
const hotspotTwo = document.querySelector('.hotspot-two');

const stagePresets = {
    car: {
        voltage: '12V • 50Ah',
        model: 'EXIDE MLDIN50',
        desktopDist: 6.1,
        mobileDist: 7.4,
        hotspots: [
            {
                title: 'Magic-eye + DIN posts',
                detail: 'Built-in hydrometer charge indicator with corrosion-resistant forged DIN lead terminals.'
            },
            {
                title: 'High-crank calcium plates',
                detail: '50Ah heavy-duty grid alloy engineered for instant starts and full AC load in city traffic.'
            }
        ]
    },
    bike: {
        voltage: '12V • 5Ah',
        model: 'AMARON PRO BIKE',
        desktopDist: 5.1,
        mobileDist: 6.2,
        hotspots: [
            {
                title: 'Bolt-on brass terminals',
                detail: 'L-shaped nut-and-bolt brass terminals lock securely against scooter and bike vibration.'
            },
            {
                title: 'Sealed VRLA / AGM cells',
                detail: 'Factory-activated spill-proof design with zero distilled water top-up needed.'
            }
        ]
    },
    inverter: {
        voltage: '12V • 150Ah + UPS',
        model: 'LUMINOUS INVERTER + TUBULAR',
        desktopDist: 7.3,
        mobileDist: 8.9,
        hotspots: [
            {
                title: 'Pure sine-wave UPS',
                detail: 'Smart digital inverter with LCD mains/backup status, rear cooling fan, and heavy DC cables.'
            },
            {
                title: 'Tubular + 6 float caps',
                detail: '150Ah tall tubular deep-cycle tank with 6 water-level float indicators and acid sight window.'
            }
        ]
    }
};

let activePresetKey = 'car';
let switchPresetVisual = null;
let targetCameraDist = 6.1;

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

        const getPresetDistance = (presetKey, w, h) => {
            const preset = stagePresets[presetKey] || stagePresets.car;
            const aspect = w / Math.max(h, 1);
            return aspect < 1.05 ? preset.mobileDist : preset.desktopDist;
        };

        targetCameraDist = getPresetDistance(activePresetKey, width, height);
        let currentCameraDist = targetCameraDist;

        camera.aspect = width / Math.max(height, 1);
        camera.position.set(
            currentCameraDist * 0.56,
            currentCameraDist * 0.28,
            currentCameraDist * 0.88
        );
        camera.updateProjectionMatrix();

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

        const stageGroup = new THREE.Group();
        stageGroup.rotation.y = -0.32;
        root.add(stageGroup);

        // Shared brand emblem image for dynamic decals
        const logoImg = new Image();
        logoImg.src = 'assets/logo.png';
        const decalRedrawFns = [];

        // Shared realistic materials
        const matCharcoalBody = new THREE.MeshStandardMaterial({ color: 0x1a2023, roughness: 0.44, metalness: 0.18 });
        const matDarkTrim = new THREE.MeshStandardMaterial({ color: 0x0e1214, roughness: 0.36, metalness: 0.24 });
        const matGunmetal = new THREE.MeshStandardMaterial({ color: 0x2d3539, roughness: 0.32, metalness: 0.52 });
        const matSteel = new THREE.MeshStandardMaterial({ color: 0xc2c8c4, roughness: 0.22, metalness: 0.86 });
        const matBrass = new THREE.MeshStandardMaterial({ color: 0xd9b24c, roughness: 0.28, metalness: 0.85 });
        const matCrimson = new THREE.MeshStandardMaterial({ color: 0xc82623, roughness: 0.34, metalness: 0.12 });
        const matLime = new THREE.MeshStandardMaterial({ color: 0xd5f442, emissive: 0x5b7208, emissiveIntensity: 0.75, roughness: 0.28 });
        const matAmaronGreen = new THREE.MeshStandardMaterial({ color: 0x62b829, roughness: 0.32, metalness: 0.1 });
        const matPearlTank = new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.36, metalness: 0.08 });
        const matClearDome = new THREE.MeshStandardMaterial({ color: 0xdff2ec, transparent: true, opacity: 0.45, roughness: 0.12, metalness: 0.1 });
        const matRedCable = new THREE.MeshStandardMaterial({ color: 0xd92b24, roughness: 0.45, metalness: 0.08 });
        const matBlackCable = new THREE.MeshStandardMaterial({ color: 0x171a1c, roughness: 0.52, metalness: 0.1 });
        const matBlueCap = new THREE.MeshStandardMaterial({ color: 0x24569e, roughness: 0.35, metalness: 0.1 });
        const matWhitePlastic = new THREE.MeshStandardMaterial({ color: 0xf4f4ee, roughness: 0.35, metalness: 0.05 });

        function makeStickerTexture({ bg, accent, title, subtitle, specs, code }) {
            const c = document.createElement('canvas');
            c.width = 640;
            c.height = 300;
            const ctx = c.getContext('2d');
            const tex = new THREE.CanvasTexture(c);
            tex.colorSpace = THREE.SRGBColorSpace;

            const draw = () => {
                ctx.fillStyle = bg;
                ctx.fillRect(0, 0, c.width, c.height);

                // Top accent bar
                ctx.fillStyle = accent;
                ctx.fillRect(0, 0, c.width, 54);
                ctx.fillStyle = '#0d1114';
                ctx.font = '700 24px Arial, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(code, 24, 36);

                ctx.textAlign = 'right';
                ctx.fillText(specs, c.width - 24, 36);

                // Border
                ctx.strokeStyle = accent;
                ctx.lineWidth = 4;
                ctx.strokeRect(8, 8, c.width - 16, c.height - 16);

                const hasLogo = logoImg.complete && logoImg.naturalWidth > 0;
                if (hasLogo) {
                    ctx.drawImage(logoImg, 28, 76, 162, 162);
                }

                const textX = hasLogo ? 405 : c.width / 2;
                ctx.textAlign = 'center';
                ctx.fillStyle = '#ffffff';
                ctx.font = `800 ${hasLogo ? 44 : 50}px Arial, sans-serif`;
                ctx.fillText(title, textX, 136);

                ctx.fillStyle = accent;
                ctx.font = '600 24px Arial, sans-serif';
                ctx.fillText(subtitle, textX, 178);

                // Bottom spec strip
                ctx.fillStyle = 'rgba(255,255,255,0.1)';
                ctx.fillRect(hasLogo ? 215 : 80, 206, hasLogo ? 385 : 480, 48);
                ctx.fillStyle = '#e9e8e1';
                ctx.font = '700 20px Arial, sans-serif';
                ctx.fillText('BHAVANI BATTERIES • GENUINE', textX, 237);

                tex.needsUpdate = true;
            };

            draw();
            decalRedrawFns.push(draw);
            return tex;
        }

        // ============================================================
        // 1. REALISTIC CAR BATTERY (Wide DIN Automotive Form Factor)
        // ============================================================
        const carGroup = new THREE.Group();
        stageGroup.add(carGroup);

        // Hold-down bottom flange
        const carBaseLip = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.1, 1.62), matDarkTrim);
        carBaseLip.position.y = -0.78;
        carGroup.add(carBaseLip);

        // Main polypropylene container
        const carBody = new THREE.Mesh(new THREE.BoxGeometry(2.46, 1.38, 1.48), matCharcoalBody);
        carBody.position.y = -0.06;
        carGroup.add(carBody);

        // Vertical structural ribs on front/back & sides
        [-0.95, -0.62, 0.62, 0.95].forEach((x) => {
            const rib = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.24, 1.52), matDarkTrim);
            rib.position.set(x, -0.08, 0);
            carGroup.add(rib);
        });
        [-0.45, 0, 0.45].forEach((z) => {
            const sideRib = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.22, 0.055), matDarkTrim);
            sideRib.position.set(0, -0.08, z);
            carGroup.add(sideRib);
        });

        // Crimson-red automotive top cover lid
        const carLid = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.2, 1.54), matCrimson);
        carLid.position.y = 0.7;
        carGroup.add(carLid);

        // Recessed upper manifold bar + 6 coin-slot vent plugs
        const carManifold = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.07, 0.64), matDarkTrim);
        carManifold.position.set(0, 0.82, -0.14);
        carGroup.add(carManifold);

        for (let i = 0; i < 6; i += 1) {
            const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.04, 20), matCrimson);
            plug.position.set(-0.675 + i * 0.27, 0.86, -0.14);
            carGroup.add(plug);

            const slot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.025), matDarkTrim);
            slot.position.set(-0.675 + i * 0.27, 0.88, -0.14);
            carGroup.add(slot);
        }

        // Magic-eye hydrometer charge indicator
        const magicRim = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 20), matDarkTrim);
        magicRim.position.set(0.55, 0.82, 0.36);
        carGroup.add(magicRim);
        const magicEye = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.05, 18), matLime);
        magicEye.position.set(0.55, 0.83, 0.36);
        carGroup.add(magicEye);

        // Recessed side carry handle grips
        [-1.25, 1.25].forEach((x) => {
            const handle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.82), matDarkTrim);
            handle.position.set(x, 0.56, 0);
            carGroup.add(handle);
        });

        // Forged DIN lead terminals (+ red boot, - blue/steel boot)
        [-0.86, 0.86].forEach((x, idx) => {
            const isPos = idx === 1;
            const boot = new THREE.Mesh(
                new THREE.CylinderGeometry(0.17, 0.19, 0.08, 24),
                isPos ? matCrimson : matBlueCap
            );
            boot.position.set(x, 0.83, 0.44);
            carGroup.add(boot);

            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.22, 24), matSteel);
            post.position.set(x, 0.94, 0.44);
            carGroup.add(post);

            const polarityBadge = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 0.02, 0.14),
                isPos ? matCrimson : matBlueCap
            );
            polarityBadge.position.set(x, 0.81, 0.64);
            carGroup.add(polarityBadge);
        });

        // Front automotive sticker
        const carTex = makeStickerTexture({
            bg: '#13171a',
            accent: '#d5f442',
            title: 'EXIDE MLDIN50',
            subtitle: 'HEAVY DUTY CALCIUM • 55M WARRANTY',
            specs: '12V • 50Ah',
            code: 'DIN50 PRO'
        });
        const carLabel = new THREE.Mesh(
            new THREE.PlaneGeometry(1.76, 0.82),
            new THREE.MeshBasicMaterial({ map: carTex })
        );
        carLabel.position.set(0, -0.02, 0.766);
        carGroup.add(carLabel);

        // ============================================================
        // 2. REALISTIC 2-WHEELER BATTERY (Sealed VRLA / AGM)
        // ============================================================
        const bikeGroup = new THREE.Group();
        bikeGroup.visible = false;
        stageGroup.add(bikeGroup);

        const bikeBody = new THREE.Mesh(new THREE.BoxGeometry(1.76, 1.34, 1.06), matCharcoalBody);
        bikeBody.position.y = -0.14;
        bikeGroup.add(bikeBody);

        // Molded fine side ribs
        [-0.64, -0.32, 0.32, 0.64].forEach((x) => {
            const rib = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.18, 1.09), matDarkTrim);
            rib.position.set(x, -0.15, 0);
            bikeGroup.add(rib);
        });

        // Signature bright green/lime upper sealed VRLA cover
        const bikeLid = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.2, 1.1), matAmaronGreen);
        bikeLid.position.y = 0.61;
        bikeGroup.add(bikeLid);

        // Flush sealed VRLA top manifold strip
        const bikeSealStrip = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.44), matDarkTrim);
        bikeSealStrip.position.set(0, 0.72, -0.08);
        bikeGroup.add(bikeSealStrip);

        // Recessed L-shaped brass nut-and-bolt bike terminals in front corners
        [-0.68, 0.68].forEach((x, idx) => {
            const isPos = idx === 1;
            const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.28), matDarkTrim);
            pocket.position.set(x, 0.68, 0.38);
            bikeGroup.add(pocket);

            const lBracketV = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.04), matBrass);
            lBracketV.position.set(x, 0.77, 0.31);
            bikeGroup.add(lBracketV);

            const lBracketH = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.18), matBrass);
            lBracketH.position.set(x, 0.84, 0.38);
            bikeGroup.add(lBracketH);

            const hexBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 6), matSteel);
            hexBolt.position.set(x, 0.87, 0.38);
            bikeGroup.add(hexBolt);

            const marker = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, 0.03, 0.08),
                isPos ? matCrimson : matCharcoalBody
            );
            marker.position.set(x, 0.72, 0.54);
            bikeGroup.add(marker);
        });

        const bikeTex = makeStickerTexture({
            bg: '#101614',
            accent: '#78d936',
            title: 'AMARON PRO BIKE',
            subtitle: 'SEALED AGM • ZERO MAINTENANCE',
            specs: '12V • 5Ah',
            code: 'AP-BTZ5L'
        });
        const bikeLabel = new THREE.Mesh(
            new THREE.PlaneGeometry(1.48, 0.72),
            new THREE.MeshBasicMaterial({ map: bikeTex })
        );
        bikeLabel.position.set(0, -0.1, 0.552);
        bikeGroup.add(bikeLabel);

        // ============================================================
        // 3. REALISTIC HOME INVERTER + TALL TUBULAR BATTERY SETUP
        // ============================================================
        const inverterGroup = new THREE.Group();
        inverterGroup.visible = false;
        stageGroup.add(inverterGroup);

        // Grounded rubberized floor tray / plinth
        const tray = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.07, 1.72), matDarkTrim);
        tray.position.set(-0.08, -1.24, 0);
        inverterGroup.add(tray);

        // --- A) HOME PURE SINE-WAVE INVERTER (UPS) on Left ---
        const upsUnit = new THREE.Group();
        upsUnit.position.set(-0.96, -0.68, 0.04);
        inverterGroup.add(upsUnit);

        // 4 rubber feet
        [[-0.64, -0.52], [0.64, -0.52], [-0.64, 0.52], [0.64, 0.52]].forEach(([fx, fz]) => {
            const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.06, 16), matDarkTrim);
            foot.position.set(fx, -0.5, fz);
            upsUnit.add(foot);
        });

        // Powder-coated metal UPS cabinet
        const upsBody = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.96, 1.38), matGunmetal);
        upsBody.position.y = 0.01;
        upsUnit.add(upsBody);

        // Sleek dark angled front control fascia
        const upsFascia = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.9, 0.08), matDarkTrim);
        upsFascia.position.set(0, 0.01, 0.7);
        upsUnit.add(upsFascia);

        // Accent lime/red bezel strip on top edge of UPS fascia
        const upsTrim = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.05, 0.09), matLime);
        upsTrim.position.set(0, 0.45, 0.7);
        upsUnit.add(upsTrim);

        // Glowing Digital Inverter Display Texture
        const lcdCanvas = document.createElement('canvas');
        lcdCanvas.width = 512;
        lcdCanvas.height = 300;
        const lctx = lcdCanvas.getContext('2d');
        const lcdTex = new THREE.CanvasTexture(lcdCanvas);
        lcdTex.colorSpace = THREE.SRGBColorSpace;

        const drawUpsDisplay = () => {
            lctx.fillStyle = '#0e1316';
            lctx.fillRect(0, 0, 512, 300);

            // Brand header
            lctx.fillStyle = '#e9e8e1';
            lctx.font = '700 26px Arial, sans-serif';
            lctx.textAlign = 'left';
            lctx.fillText('LUMINOUS', 28, 46);
            lctx.fillStyle = '#d5f442';
            lctx.font = '600 18px Arial, sans-serif';
            lctx.textAlign = 'right';
            lctx.fillText('PURE SINE WAVE', 484, 46);

            // Backlit digital LCD screen
            lctx.fillStyle = '#142c24';
            lctx.fillRect(28, 72, 290, 148);
            lctx.strokeStyle = '#d5f442';
            lctx.lineWidth = 3;
            lctx.strokeRect(28, 72, 290, 148);

            lctx.fillStyle = '#d5f442';
            lctx.textAlign = 'left';
            lctx.font = '700 22px monospace';
            lctx.fillText('MAINS ON  •  UPS', 44, 108);
            lctx.fillStyle = '#ffffff';
            lctx.font = '700 34px monospace';
            lctx.fillText('230V  100%', 44, 156);
            lctx.fillStyle = '#8ce08a';
            lctx.font = '600 18px monospace';
            lctx.fillText('CHARGING  14.2V', 44, 196);

            // Status LED column
            const leds = [
                { label: 'MAINS', color: '#d5f442' },
                { label: 'CHARGING', color: '#58e36d' },
                { label: 'ECO MODE', color: '#3bc4ff' },
                { label: 'BATTERY', color: '#4c575c' },
                { label: 'OVERLOAD', color: '#4c575c' }
            ];
            leds.forEach((led, idx) => {
                const y = 86 + idx * 32;
                lctx.fillStyle = led.color;
                lctx.beginPath();
                lctx.arc(356, y, 7, 0, Math.PI * 2);
                lctx.fill();
                lctx.fillStyle = '#cfd4cf';
                lctx.font = '600 15px Arial, sans-serif';
                lctx.fillText(led.label, 376, y + 5);
            });

            // Power switch icon bottom
            lctx.fillStyle = '#1d252a';
            lctx.fillRect(28, 240, 456, 36);
            lctx.fillStyle = '#d5f442';
            lctx.font = '700 16px Arial, sans-serif';
            lctx.textAlign = 'center';
            lctx.fillText('900VA  HOME INVERTER  •  SMART OVERLOAD PROTECTION', 256, 264);
            lcdTex.needsUpdate = true;
        };
        drawUpsDisplay();

        const upsScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(1.38, 0.8),
            new THREE.MeshBasicMaterial({ map: lcdTex })
        );
        upsScreen.position.set(0, -0.01, 0.746);
        upsUnit.add(upsScreen);

        // Side cooling louver slots
        [-0.785, 0.785].forEach((sx) => {
            for (let i = 0; i < 6; i += 1) {
                const louver = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.88), matDarkTrim);
                louver.position.set(sx, -0.2 + i * 0.09, 0);
                upsUnit.add(louver);
            }
        });

        // Rear cooling fan + AC socket + DC terminal grommets
        const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 10, 28), matDarkTrim);
        fanRing.position.set(-0.34, 0.04, -0.695);
        upsUnit.add(fanRing);

        const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 16), matSteel);
        fanHub.rotation.x = Math.PI / 2;
        fanHub.position.set(-0.34, 0.04, -0.695);
        upsUnit.add(fanHub);

        const acSocket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.05), matDarkTrim);
        acSocket.position.set(0.38, 0.14, -0.695);
        upsUnit.add(acSocket);

        // --- B) TALL TUBULAR BATTERY on Right ---
        const tubularUnit = new THREE.Group();
        tubularUnit.position.set(0.92, -0.04, 0);
        inverterGroup.add(tubularUnit);

        // Tall pearl-ivory polypropylene tower tank
        const tubularTank = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.16, 1.32), matPearlTank);
        tubularTank.position.y = -0.1;
        tubularUnit.add(tubularTank);

        // Tank vertical structural side ribs
        [-0.36, 0, 0.36].forEach((z) => {
            const sideRib = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.96, 0.05), matWhitePlastic);
            sideRib.position.set(0, -0.1, z);
            tubularUnit.add(sideRib);
        });

        // Translucent electrolyte acid-level window strip on side
        const acidWindow = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.25, 0.14), matGunmetal);
        acidWindow.position.set(0.59, -0.12, 0.42);
        tubularUnit.add(acidWindow);

        // Molded red top cover hood
        const tubularHood = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.22, 1.38), matCrimson);
        tubularHood.position.y = 1.06;
        tubularUnit.add(tubularHood);

        // Recessed side handles
        [-0.62, 0.62].forEach((hx) => {
            const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.68), matDarkTrim);
            handle.position.set(hx, 0.85, 0);
            tubularUnit.add(handle);
        });

        // 6 Signature Tall Tubular Water-Level Float Indicators!
        // Placed in a 2x3 or 1x6 array along the top lid (1x6 along depth or 2x3 across top)
        for (let row = 0; row < 2; row += 1) {
            for (let col = 0; col < 3; col += 1) {
                const fx = -0.3 + col * 0.3;
                const fz = -0.16 + row * 0.34;

                // White threaded collar
                const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.07, 20), matWhitePlastic);
                collar.position.set(fx, 1.19, fz);
                tubularUnit.add(collar);

                // Clear cylindrical float dome
                const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.16, 18), matClearDome);
                dome.position.set(fx, 1.29, fz);
                tubularUnit.add(dome);

                // Red level cap & green float indicator inside
                const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 12), matLime);
                stem.position.set(fx, 1.29, fz);
                tubularUnit.add(stem);

                const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 14), matCrimson);
                tip.position.set(fx, 1.36, fz);
                tubularUnit.add(tip);
            }
        }

        // Tall Tubular Battery Terminals (+ Red Lug, - Black Lug) facing left/front
        const tubPosTermPos = new THREE.Vector3(-0.36, 1.22, 0.46);
        const tubNegTermPos = new THREE.Vector3(0.36, 1.22, -0.46);

        [
            { pos: tubPosTermPos, mat: matRedCable },
            { pos: tubNegTermPos, mat: matBlackCable }
        ].forEach(({ pos, mat }) => {
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.07, 18), mat);
            base.position.set(pos.x, 1.19, pos.z);
            tubularUnit.add(base);

            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.14, 18), matBrass);
            post.position.set(pos.x, 1.26, pos.z);
            tubularUnit.add(post);
        });

        // Tall Tubular Front Product Decal (Portrait 480x560 matching 0.98x1.15 plane)
        const tubCanvas = document.createElement('canvas');
        tubCanvas.width = 480;
        tubCanvas.height = 560;
        const tctx = tubCanvas.getContext('2d');
        const tubularTex = new THREE.CanvasTexture(tubCanvas);
        tubularTex.colorSpace = THREE.SRGBColorSpace;

        const drawTubularSticker = () => {
            tctx.fillStyle = '#14181b';
            tctx.fillRect(0, 0, 480, 560);

            tctx.fillStyle = '#e0312b';
            tctx.fillRect(0, 0, 480, 68);
            tctx.fillStyle = '#ffffff';
            tctx.font = '800 26px Arial, sans-serif';
            tctx.textAlign = 'left';
            tctx.fillText('LUMINOUS', 24, 44);
            tctx.textAlign = 'right';
            tctx.fillStyle = '#d5f442';
            tctx.fillText('12V • 150Ah', 456, 44);

            tctx.strokeStyle = '#e0312b';
            tctx.lineWidth = 6;
            tctx.strokeRect(10, 10, 460, 540);

            const hasLogo = logoImg.complete && logoImg.naturalWidth > 0;
            if (hasLogo) {
                tctx.drawImage(logoImg, 155, 92, 170, 170);
            }

            tctx.textAlign = 'center';
            tctx.fillStyle = '#ffffff';
            tctx.font = '800 42px Arial, sans-serif';
            tctx.fillText('RED CHARGE', 240, hasLogo ? 320 : 210);

            tctx.fillStyle = '#d5f442';
            tctx.font = '700 30px Arial, sans-serif';
            tctx.fillText('RC 18000', 240, hasLogo ? 364 : 260);

            tctx.fillStyle = '#e0312b';
            tctx.fillRect(40, 396, 400, 48);
            tctx.fillStyle = '#ffffff';
            tctx.font = '700 22px Arial, sans-serif';
            tctx.fillText('TALL TUBULAR • 48M WARRANTY', 240, 428);

            tctx.fillStyle = '#cfd4cf';
            tctx.font = '600 20px Arial, sans-serif';
            tctx.fillText('BHAVANI BATTERIES • DEEP CYCLE', 240, 496);

            tubularTex.needsUpdate = true;
        };
        drawTubularSticker();
        decalRedrawFns.push(drawTubularSticker);

        const tubularLabel = new THREE.Mesh(
            new THREE.PlaneGeometry(0.98, 1.15),
            new THREE.MeshBasicMaterial({ map: tubularTex })
        );
        tubularLabel.position.set(0, 0.04, 0.675);
        tubularUnit.add(tubularLabel);

        // --- C) HEAVY-GAUGE DC CABLES CONNECTING INVERTER <-> TUBULAR BATTERY ---
        const posCableCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.62, -0.58, -0.66),
            new THREE.Vector3(-0.2, -0.45, -0.94),
            new THREE.Vector3(0.08, 0.55, -0.68),
            new THREE.Vector3(0.18, 1.32, 0.14),
            new THREE.Vector3(0.92 + tubPosTermPos.x, -0.04 + 1.25, tubPosTermPos.z)
        ]);
        const posCable = new THREE.Mesh(
            new THREE.TubeGeometry(posCableCurve, 40, 0.036, 12, false),
            matRedCable
        );
        inverterGroup.add(posCable);

        const negCableCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.88, -0.74, -0.66),
            new THREE.Vector3(-0.34, -0.82, -0.98),
            new THREE.Vector3(0.55, -0.15, -0.92),
            new THREE.Vector3(1.12, 0.85, -0.74),
            new THREE.Vector3(0.92 + tubNegTermPos.x, -0.04 + 1.24, tubNegTermPos.z)
        ]);
        const negCable = new THREE.Mesh(
            new THREE.TubeGeometry(negCableCurve, 40, 0.036, 12, false),
            matBlackCable
        );
        inverterGroup.add(negCable);

        logoImg.addEventListener('load', () => {
            decalRedrawFns.forEach((fn) => fn());
        });

        const modelGroups = {
            car: carGroup,
            bike: bikeGroup,
            inverter: inverterGroup
        };

        switchPresetVisual = (presetKey) => {
            activePresetKey = presetKey;
            Object.entries(modelGroups).forEach(([key, grp]) => {
                grp.visible = key === presetKey;
            });
            stageGroup.scale.setScalar(0.9);
            const w = Math.max(canvasHost.clientWidth, 200);
            const h = Math.max(canvasHost.clientHeight, 200);
            targetCameraDist = getPresetDistance(presetKey, w, h);
        };

        // Subtle base pulse rings kept compact inside viewport
        const pulseGroup = new THREE.Group();
        for (let i = 0; i < 3; i += 1) {
            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(1.65 + i * 0.22, 0.01, 8, 72),
                new THREE.MeshBasicMaterial({
                    color: 0xd5f442,
                    transparent: true,
                    opacity: 0.22 - i * 0.05
                })
            );
            ring.rotation.x = Math.PI / 2;
            ring.position.y = -1.36;
            pulseGroup.add(ring);
        }
        root.add(pulseGroup);

        // Ambient particles
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(80 * 3);
        for (let i = 0; i < positions.length; i += 3) {
            positions[i] = (Math.random() - 0.5) * 4.8;
            positions[i + 1] = (Math.random() - 0.5) * 3.8;
            positions[i + 2] = (Math.random() - 0.5) * 3.2;
        }
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleField = new THREE.Points(
            particles,
            new THREE.PointsMaterial({ color: 0xd5f442, size: 0.026, transparent: true, opacity: 0.6 })
        );
        scene.add(particleField);

        // Studio product lighting
        scene.add(new THREE.HemisphereLight(0xf3faee, 0x101818, 2.2));
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
        keyLight.position.set(3.5, 5.2, 4.5);
        scene.add(keyLight);

        const limeRim = new THREE.DirectionalLight(0xd5f442, 1.3);
        limeRim.position.set(-4, 3.2, -3);
        scene.add(limeRim);

        const frontFill = new THREE.DirectionalLight(0xffffff, 1.1);
        frontFill.position.set(0, 1.5, 5);
        scene.add(frontFill);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.minPolarAngle = Math.PI * 0.34;
        controls.maxPolarAngle = Math.PI * 0.6;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.72;
        renderer.domElement.style.touchAction = 'pan-y';

        spinToggle?.addEventListener('click', () => {
            controls.autoRotate = !controls.autoRotate;
            spinToggle.setAttribute('aria-pressed', String(controls.autoRotate));
            spinToggle.textContent = controls.autoRotate ? 'Pause' : 'Spin';
        });

        const handleResize = () => {
            const w = Math.max(canvasHost.clientWidth, 200);
            const h = Math.max(canvasHost.clientHeight, 200);
            camera.aspect = w / Math.max(h, 1);
            camera.updateProjectionMatrix();
            targetCameraDist = getPresetDistance(activePresetKey, w, h);
            renderer.setSize(w, h);
        };

        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(handleResize).observe(canvasHost);
        } else {
            window.addEventListener('resize', handleResize);
        }

        const unitScale = new THREE.Vector3(1, 1, 1);
        const orbitDir = new THREE.Vector3();

        const animate = (time) => {
            const seconds = time * 0.001;
            stageGroup.scale.lerp(unitScale, 0.12);

            if (Math.abs(currentCameraDist - targetCameraDist) > 0.01) {
                currentCameraDist += (targetCameraDist - currentCameraDist) * 0.1;
                orbitDir.copy(camera.position).sub(controls.target).normalize();
                camera.position.copy(controls.target).addScaledVector(orbitDir, currentCameraDist);
            }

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

// Interactive Hotspots
const hotspots = document.querySelectorAll('.hotspot');
const popover = document.querySelector('#hotspot-popover');
const popoverTitle = document.querySelector('#hotspot-title');
const popoverDesc = document.querySelector('#hotspot-desc');

function closeHotspots() {
    hotspots.forEach((h) => h.setAttribute('aria-expanded', 'false'));
    if (popover) popover.hidden = true;
}

function syncHotspotsForPreset(presetKey) {
    const preset = stagePresets[presetKey];
    if (!preset) return;
    closeHotspots();

    [hotspotOne, hotspotTwo].forEach((btn, index) => {
        const info = preset.hotspots[index];
        if (!btn || !info) return;
        const label = btn.querySelector('strong');
        if (label) label.textContent = info.title;
        btn.dataset.detail = info.detail;
    });
}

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

        switchPresetVisual?.(key);
        syncHotspotsForPreset(key);
    });
});

syncHotspotsForPreset('car');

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

// Smart Vehicle Search & Battery Finder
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
        Exide: { model: 'Exide Xplore XLTZ5A', specs: ['12V • 5Ah', '48M Warranty', 'VRLA Sealed'] },
        Amaron: { model: 'Amaron Pro Rider APBTZ5L', specs: ['12V • 5Ah', '48M Warranty', 'Spill-Proof'] },
        'SF Sonic': { model: 'SF Sonic Mobiker', specs: ['12V • 5Ah', '48M Warranty', 'Free Fitment'] },
        'Tata Green': { model: 'Tata Green Moto Z5', specs: ['12V • 5Ah', '48M Warranty', 'AGM Tech'] },
        Luminous: { model: 'Amaron Pro Rider APBTZ5L', specs: ['12V • 5Ah', '48M Warranty', 'Spill-Proof'] },
        default: { model: 'Amaron Pro Rider APBTZ5L', specs: ['12V • 5Ah', '48M Warranty', 'Spill-Proof'] },
        cruiserSpecs: ['12V • 9Ah', '48M Warranty', 'High Crank'],
        baseCopy: 'Factory-charged, vibration-resistant VRLA power for crisp electric starts on every daily ride.'
    },
    Commercial: {
        Exide: { model: 'Exide Xpress XP1000', specs: ['12V • 100Ah', '36M Warranty', 'Heavy Duty'] },
        Amaron: { model: 'Amaron Hi-Way 100Ah', specs: ['12V • 100Ah', '42M Warranty', 'High Endurance'] },
        'SF Sonic': { model: 'SF Sonic Trucker', specs: ['12V • 100Ah', '36M Warranty', 'High Crank'] },
        'Tata Green': { model: 'Tata Green Commercial Volt', specs: ['12V • 100Ah', '42M Warranty', 'Vibration Shield'] },
        Luminous: { model: 'Exide Xpress XP1000', specs: ['12V • 100Ah', '36M Warranty', 'Heavy Duty'] },
        default: { model: 'Tata Green Commercial Volt', specs: ['12V • 100Ah', '42M Warranty', 'Vibration Shield'] },
        heavySpecs: ['12V • 150Ah', '42M Warranty', 'Fleet Grade'],
        baseCopy: 'Reinforced thick plates built for high mileage, long highway runs, and reliable fleet uptime.'
    },
    'Home inverter': {
        Exide: { model: 'Exide InvaTubular IT500', specs: ['12V • 150Ah', '60M Warranty', 'Tall Tubular'] },
        Amaron: { model: 'Amaron Current CR 1500', specs: ['12V • 150Ah', '60M Warranty', 'Low Water Loss'] },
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

const searchInput = document.querySelector('#vehicle-search');
const clearSearchBtn = document.querySelector('#clear-search');
const searchDropdown = document.querySelector('#search-results');
const matchedHint = document.querySelector('#matched-hint');
const quickPicksHost = document.querySelector('#quick-picks');
const fitmentCompareEl = document.querySelector('#fitment-compare');
const recImgEl = document.querySelector('#recommendation-img');
const recImgCodeEl = document.querySelector('#rec-img-code');
const recImgTypeEl = document.querySelector('#rec-img-type');
const exchangeToggleEl = document.querySelector('#exchange-toggle');
const exchangeNoteEl = document.querySelector('#exchange-note');
const copyMatchBtn = document.querySelector('#copy-match');

const exchangeEstimates = {
    Car: 'Estimated ₹450–₹1,100 instant scrap value deducted on fitment.',
    '2-wheeler': 'Estimated ₹150–₹300 instant scrap value deducted on fitment.',
    Commercial: 'Estimated ₹900–₹2,200 instant scrap value deducted on fitment.',
    'Home inverter': 'Estimated ₹1,800–₹3,500 instant scrap value for old tubular batteries.'
};

let lastRecommendation = {
    category: 'Car',
    baseWaMessage: 'Hi Bhavani Batteries, please help me with my battery recommendation.',
    summaryText: 'Bhavani Batteries recommendation'
};

function syncExchangeState() {
    const waLinkEl = document.querySelector('#recommendation-link');
    const withExchange = Boolean(exchangeToggleEl?.checked);
    if (exchangeNoteEl) {
        exchangeNoteEl.textContent = withExchange
            ? (exchangeEstimates[lastRecommendation.category] || exchangeEstimates.Car)
            : 'Fresh battery price quote without old battery exchange.';
    }
    if (waLinkEl) {
        const suffix = withExchange ? ' With old battery exchange.' : ' Without old battery exchange.';
        waLinkEl.href = `https://wa.me/917981392848?text=${encodeURIComponent(lastRecommendation.baseWaMessage + suffix)}`;
    }
}

exchangeToggleEl?.addEventListener('change', syncExchangeState);

async function copyTextWithFeedback(buttonEl, text, defaultLabel) {
    if (!buttonEl || !text) return;
    try {
        await navigator.clipboard.writeText(text);
        buttonEl.textContent = '✓ Copied';
    } catch {
        buttonEl.textContent = 'Copy unavailable';
    }
    setTimeout(() => {
        buttonEl.textContent = defaultLabel;
    }, 1800);
}

copyMatchBtn?.addEventListener('click', () => {
    const exchangeSuffix = exchangeToggleEl?.checked ? 'With old battery exchange' : 'New purchase only';
    copyTextWithFeedback(copyMatchBtn, `${lastRecommendation.summaryText} (${exchangeSuffix})`, 'Copy details');
});

const categoryVisuals = {
    Car: {
        src: 'assets/battery-car.jpg',
        label: 'Automotive 12V Battery',
        alt: '12V automotive DIN car battery'
    },
    '2-wheeler': {
        src: 'assets/battery-bike.jpg',
        label: 'Sealed VRLA / AGM 2W',
        alt: '12V sealed VRLA two-wheeler battery'
    },
    Commercial: {
        src: 'assets/battery-commercial.jpg',
        label: 'Heavy Commercial / Tractor',
        alt: 'Heavy-duty 12V commercial truck and tractor battery'
    },
    'Home inverter': {
        src: 'assets/battery-inverter.jpg',
        label: 'Inverter + Tall Tubular',
        alt: 'Pure sine-wave home inverter connected to tall tubular battery'
    }
};

function updateRecommendationVisual({ category, codeText, subject }) {
    const visual = categoryVisuals[category] || categoryVisuals.Car;
    if (recImgEl) {
        recImgEl.src = visual.src;
        recImgEl.alt = subject ? `${subject} — ${visual.alt}` : visual.alt;
    }
    if (recImgCodeEl) recImgCodeEl.textContent = codeText;
    if (recImgTypeEl) recImgTypeEl.textContent = visual.label;
}

let selectedVehicle = null;

function getActiveCategory() {
    return document.querySelector('[data-choice-group="vehicle"] .choice.active')?.dataset.value || 'Car';
}

function setActiveCategory(category) {
    vehicleButtons.forEach((item) => {
        item.classList.toggle('active', item.dataset.value === category);
    });
}

function syncUsageOptions(category) {
    if (selectedVehicle && selectedVehicle.category === category) {
        if (usageLabelEl) usageLabelEl.textContent = 'Variant / Fuel';
        if (usageSelect) {
            usageSelect.innerHTML = '';
            selectedVehicle.variants.forEach((variant, idx) => {
                const option = document.createElement('option');
                option.value = String(idx);
                option.textContent = variant.label;
                usageSelect.appendChild(option);
            });
        }
        return;
    }

    const config = usageConfig[category] || usageConfig.Car;
    if (usageLabelEl) usageLabelEl.textContent = config.label;
    if (usageSelect) {
        usageSelect.innerHTML = '';
        config.options.forEach((opt) => {
            const option = document.createElement('option');
            option.value = opt;
            option.textContent = opt;
            usageSelect.appendChild(option);
        });
    }
}

function renderQuickPicks(category) {
    if (!quickPicksHost) return;
    const ids = quickPickIds[category] || quickPickIds.Car;
    quickPicksHost.innerHTML = '';

    ids.forEach((id) => {
        const entry = vehicleCatalog.find((v) => v.id === id);
        if (!entry) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quick-chip';
        if (selectedVehicle?.id === entry.id) btn.classList.add('active');
        btn.textContent = entry.name
            .replace('Maruti Suzuki ', '')
            .replace(' (3G / 4G / 5G / 6G / 125)', '')
            .replace(' Plus / Pro / iSmart', '')
            .replace(' / Bullet / Meteor 350', ' 350')
            .replace(' / Crysta / Hycross', '')
            .replace(' (Diesel / Mint / Zip / Mega)', '')
            .replace(' (Strong / Xpress)', '')
            .replace(' Light Truck', '')
            .replace(' 150 / 180 / 220F / NS', ' 150/220')
            .replace(' 160 / 180 / 200', '')
            .replace(' (700VA–900VA)', '')
            .replace(' (900VA–1100VA)', '')
            .replace(' (1100VA–1400VA)', '')
            .replace(' (1400VA–2000VA)', '');

        btn.addEventListener('click', () => selectCatalogVehicle(entry));
        quickPicksHost.appendChild(btn);
    });
}

function normalizeSearchText(str) {
    return str.trim().toLowerCase().replace(/[–—]/g, '-');
}

function findCatalogMatches(rawQuery) {
    const q = normalizeSearchText(rawQuery);
    if (!q) return [];
    const tokens = q.split(/\s+/);
    const activeCat = getActiveCategory();

    const scored = [];
    vehicleCatalog.forEach((item) => {
        const haystack = normalizeSearchText(`${item.name} ${item.make} ${item.category} ${item.aliases.join(' ')}`);
        if (!tokens.every((token) => haystack.includes(token))) return;

        let score = 0;
        const nameLow = normalizeSearchText(item.name);
        if (nameLow === q || item.aliases.some((a) => normalizeSearchText(a) === q)) score += 100;
        if (nameLow.startsWith(q) || item.aliases.some((a) => normalizeSearchText(a).startsWith(q))) score += 40;
        if (item.category === activeCat) score += 10;
        scored.push({ item, score });
    });

    scored.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
    return scored.slice(0, 8).map((entry) => entry.item);
}

function renderSearchDropdown(matches) {
    if (!searchDropdown) return;
    searchDropdown.innerHTML = '';

    if (matches.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'search-empty';
        empty.textContent = 'No exact model match — select category & submit for general advice.';
        searchDropdown.appendChild(empty);
        searchDropdown.hidden = false;
        return;
    }

    matches.forEach((item, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-option';
        btn.setAttribute('role', 'option');
        if (index === 0) btn.classList.add('highlighted');

        const title = document.createElement('strong');
        title.textContent = item.name;
        const badge = document.createElement('span');
        badge.textContent = item.category;

        btn.appendChild(title);
        btn.appendChild(badge);
        btn.addEventListener('click', () => selectCatalogVehicle(item));
        searchDropdown.appendChild(btn);
    });

    searchDropdown.hidden = false;
}

function selectCatalogVehicle(vehicle) {
    selectedVehicle = vehicle;
    setActiveCategory(vehicle.category);
    if (searchInput) searchInput.value = vehicle.name;
    if (clearSearchBtn) clearSearchBtn.hidden = false;
    if (searchDropdown) searchDropdown.hidden = true;
    if (matchedHint) {
        matchedHint.textContent = `✓ Matched ${vehicle.name} (${vehicle.category}) — pick variant & brand below`;
        matchedHint.hidden = false;
    }
    syncUsageOptions(vehicle.category);
    renderQuickPicks(vehicle.category);
}

function clearVehicleSelection({ clearInput = true } = {}) {
    selectedVehicle = null;
    if (clearInput && searchInput) searchInput.value = '';
    if (clearSearchBtn) clearSearchBtn.hidden = !searchInput?.value;
    if (searchDropdown) searchDropdown.hidden = true;
    if (matchedHint) matchedHint.hidden = true;
    const category = getActiveCategory();
    syncUsageOptions(category);
    renderQuickPicks(category);
}

searchInput?.addEventListener('input', () => {
    const val = searchInput.value;
    if (clearSearchBtn) clearSearchBtn.hidden = !val;

    if (selectedVehicle && val.trim() !== selectedVehicle.name) {
        selectedVehicle = null;
        if (matchedHint) matchedHint.hidden = true;
        syncUsageOptions(getActiveCategory());
        renderQuickPicks(getActiveCategory());
    }

    if (!val.trim()) {
        if (searchDropdown) searchDropdown.hidden = true;
        return;
    }

    const matches = findCatalogMatches(val);
    renderSearchDropdown(matches);
});

searchInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && searchDropdown && !searchDropdown.hidden) {
        const matches = findCatalogMatches(searchInput.value);
        if (matches.length > 0) {
            event.preventDefault();
            selectCatalogVehicle(matches[0]);
        }
    } else if (event.key === 'Escape' && searchDropdown) {
        searchDropdown.hidden = true;
    }
});

clearSearchBtn?.addEventListener('click', () => {
    clearVehicleSelection({ clearInput: true });
    searchInput?.focus();
});

document.addEventListener('click', (event) => {
    if (searchDropdown && !searchDropdown.hidden && !event.target.closest('.search-block')) {
        searchDropdown.hidden = true;
    }
});

vehicleButtons.forEach((choice) => {
    choice.addEventListener('click', () => {
        const nextCat = choice.dataset.value;
        setActiveCategory(nextCat);
        if (selectedVehicle && selectedVehicle.category !== nextCat) {
            clearVehicleSelection({ clearInput: true });
        } else {
            syncUsageOptions(nextCat);
            renderQuickPicks(nextCat);
        }
    });
});

renderQuickPicks(getActiveCategory());

function renderCompareCards(items) {
    if (!fitmentCompareEl) return;
    fitmentCompareEl.innerHTML = '';
    if (!items || items.length === 0) {
        fitmentCompareEl.hidden = true;
        return;
    }

    items.forEach(({ label, value }) => {
        const card = document.createElement('div');
        card.className = 'fitment-brand-card';
        const span = document.createElement('span');
        span.textContent = label;
        const strong = document.createElement('strong');
        strong.textContent = value;
        card.appendChild(span);
        card.appendChild(strong);
        fitmentCompareEl.appendChild(card);
    });
    fitmentCompareEl.hidden = false;
}

finderForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const rawQuery = searchInput?.value.trim() || '';
    if (!selectedVehicle && rawQuery) {
        const matches = findCatalogMatches(rawQuery);
        const q = rawQuery.toLowerCase();
        if (
            matches.length === 1 ||
            (matches.length > 0 &&
                (matches[0].name.toLowerCase() === q || matches[0].aliases.some((a) => a === q)))
        ) {
            selectCatalogVehicle(matches[0]);
        }
    }

    const brand = brandSelect?.value || 'Any trusted brand';
    const titleEl = document.querySelector('#recommendation-title');
    const contextEl = document.querySelector('#recommendation-context');
    const specsEl = document.querySelector('#recommendation-specs');
    const copyEl = document.querySelector('#recommendation-copy');
    const waLinkEl = document.querySelector('#recommendation-link');

    if (selectedVehicle) {
        const variantIdx = Number(usageSelect?.value) || 0;
        const variant = selectedVehicle.variants[variantIdx] || selectedVehicle.variants[0];

        let primaryModel = `${variant.specCode} (${variant.ah})`;
        if (brand === 'Exide') primaryModel = variant.exide;
        else if (brand === 'Amaron') primaryModel = variant.amaron;
        else if (brand === 'Luminous') primaryModel = variant.luminous || variant.exide;
        else if (brand === 'SF Sonic' || brand === 'Tata Green') {
            primaryModel = `${brand} ${variant.specCode} (${variant.ah})`;
        } else if (selectedVehicle.category === 'Home inverter' && variant.luminous) {
            primaryModel = variant.luminous;
        }

        const specs = [`12V • ${variant.ah}`, `Code: ${variant.specCode}`, 'Free Fitment'];
        const compareList = [
            { label: 'Exide Match', value: variant.exide },
            { label: 'Amaron Match', value: variant.amaron }
        ];
        if (variant.luminous) {
            compareList.push({ label: 'Luminous Match', value: variant.luminous });
        }

        if (titleEl) titleEl.textContent = primaryModel;
        if (contextEl) contextEl.textContent = `${selectedVehicle.name} • ${variant.label}`;
        if (specsEl) {
            specsEl.innerHTML = '';
            specs.forEach((item) => {
                const badge = document.createElement('span');
                badge.textContent = item;
                specsEl.appendChild(badge);
            });
        }
        const visualCodeText = variant.specCode.includes(variant.ah)
            ? variant.specCode
            : `${variant.specCode} • ${variant.ah}`;

        renderCompareCards(compareList);
        updateRecommendationVisual({
            category: selectedVehicle.category,
            codeText: visualCodeText,
            subject: selectedVehicle.name
        });
        if (copyEl) copyEl.textContent = variant.note;

        lastRecommendation = {
            category: selectedVehicle.category,
            baseWaMessage: `Hi Bhavani Batteries, I need a battery for ${selectedVehicle.name} (${variant.label}). Recommended spec: ${variant.specCode} (${variant.ah}), Brand: ${brand} (${primaryModel}).`,
            summaryText: `${selectedVehicle.name} (${variant.label}) — ${primaryModel} | Exide: ${variant.exide} | Amaron: ${variant.amaron}${variant.luminous ? ` | Luminous: ${variant.luminous}` : ''}`
        };
        syncExchangeState();
    } else {
        const vehicle = getActiveCategory();
        const usage = usageSelect?.value || '';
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

        if (rawQuery) {
            copy = `General ${vehicle} match for "${rawQuery}". Please verify terminal layout & exact model year with our Hyderabad specialist.`;
        }

        if (titleEl) titleEl.textContent = entry.model;
        if (contextEl) contextEl.textContent = rawQuery ? `${rawQuery} • ${vehicle}` : `${vehicle} • ${usage}`;
        if (specsEl) {
            specsEl.innerHTML = '';
            specs.forEach((item) => {
                const badge = document.createElement('span');
                badge.textContent = item;
                specsEl.appendChild(badge);
            });
        }
        renderCompareCards([
            { label: 'Exide Option', value: category.Exide.model },
            { label: 'Amaron Option', value: category.Amaron.model }
        ]);
        updateRecommendationVisual({
            category: vehicle,
            codeText: specs[0] || vehicle,
            subject: rawQuery || vehicle
        });
        if (copyEl) copyEl.textContent = copy;

        const labelText = rawQuery ? `${rawQuery} (${vehicle} - ${usage})` : `${vehicle} - ${usage}`;
        lastRecommendation = {
            category: vehicle,
            baseWaMessage: `Hi Bhavani Batteries, I need a quote for ${entry.model} for ${labelText}, Brand preference: ${brand}.`,
            summaryText: `${labelText} — ${entry.model} (${specs[0] || vehicle})`
        };
        syncExchangeState();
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

// Home Inverter & Backup Calculator
const applianceRows = document.querySelectorAll('#appliance-list .appliance-row');
const calcWattsEl = document.querySelector('#calc-watts');
const calcVaEl = document.querySelector('#calc-va');
const runtimeCards = document.querySelectorAll('#runtime-grid .runtime-card');
const calcWaLink = document.querySelector('#calc-wa-link');
const calcToFinderBtn = document.querySelector('#calc-to-finder');
let currentInverterPresetId = 'inverter-2-3-bhk';

function updateInverterCalculator() {
    let totalWatts = 0;
    const summaryParts = [];

    applianceRows.forEach((row) => {
        const watts = Number(row.dataset.watts || 0);
        const valEl = row.querySelector('.step-val');
        const count = Number(valEl?.dataset.count || 0);
        if (count > 0) {
            totalWatts += watts * count;
            summaryParts.push(`${count}× ${row.dataset.name}`);
        }
    });

    const isDual24V = totalWatts > 1050;
    let recVa = '700VA – 900VA (12V)';
    let recAh = 120;
    currentInverterPresetId = 'inverter-1-2-bhk';

    if (totalWatts > 280 && totalWatts <= 450) {
        recAh = 150;
        currentInverterPresetId = 'inverter-1-2-bhk';
    } else if (totalWatts > 450 && totalWatts <= 750) {
        recVa = '900VA – 1100VA (12V)';
        recAh = 150;
        currentInverterPresetId = 'inverter-2-3-bhk';
    } else if (totalWatts > 750 && totalWatts <= 1050) {
        recVa = '1100VA – 1400VA (12V)';
        recAh = 180;
        currentInverterPresetId = 'inverter-large-home';
    } else if (totalWatts > 1050) {
        recVa = '1500VA – 2000VA (24V Dual)';
        recAh = 200;
        currentInverterPresetId = 'inverter-shop-office';
    }

    if (calcWattsEl) calcWattsEl.textContent = `${totalWatts} W`;
    if (calcVaEl) calcVaEl.textContent = recVa;

    const systemVoltage = isDual24V ? 24 : 12;
    runtimeCards.forEach((card) => {
        const ah = Number(card.dataset.ah || 150);
        const spanEl = card.querySelector('span');
        const strongEl = card.querySelector('strong');
        const isBest = ah === recAh;
        card.classList.toggle('recommended', isBest);

        if (spanEl) {
            const prefix = isDual24V ? `2×${ah}Ah` : `${ah}Ah`;
            spanEl.textContent = isBest ? `${prefix} ★` : prefix;
        }
        if (strongEl) {
            if (totalWatts === 0) {
                strongEl.textContent = 'Standby';
            } else {
                const usableWh = systemVoltage * ah * 0.8 * 0.85;
                const hours = Math.min(usableWh / totalWatts, 24);
                strongEl.textContent = `~${hours.toFixed(1)} hrs`;
            }
        }
    });

    if (calcWaLink) {
        const loadDesc = summaryParts.length > 0 ? summaryParts.join(', ') : 'Basic home backup';
        const msg = `Hi Bhavani Batteries, I need an inverter quote for ~${totalWatts}W load (${loadDesc}). Suggested: ${recVa} with ${isDual24V ? `2×${recAh}Ah` : `${recAh}Ah`} tall tubular battery.`;
        calcWaLink.href = `https://wa.me/917981392848?text=${encodeURIComponent(msg)}`;
    }
}

applianceRows.forEach((row) => {
    const valEl = row.querySelector('.step-val');
    row.querySelectorAll('.step-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (!valEl) return;
            const current = Number(valEl.dataset.count || 0);
            const delta = Number(btn.dataset.dir || 0);
            const next = Math.max(0, Math.min(12, current + delta));
            valEl.dataset.count = String(next);
            valEl.textContent = String(next);
            updateInverterCalculator();
        });
    });
});

updateInverterCalculator();

calcToFinderBtn?.addEventListener('click', () => {
    const targetEntry = vehicleCatalog.find((v) => v.id === currentInverterPresetId);
    if (targetEntry) {
        selectCatalogVehicle(targetEntry);
        resetFinder();
    }
    document.querySelector('#find')?.scrollIntoView({ behavior: 'smooth' });
});

// Battery Symptom Checker
const symptomDiagnostics = {
    crank: {
        status: 'Likely Weak / Aging Battery',
        title: 'Low cranking amps (CCA) or discharged cells',
        copy: 'If your starter clicks rapidly or cranks slowly—especially in the morning—the battery voltage is likely below 12.1V or cells are sulfated after 3–4 years.',
        steps: [
            'Check if terminals have white/green corrosion buildup.',
            'Book a free digital load & voltage test before buying new.'
        ],
        wa: 'Hi Bhavani Batteries, my vehicle has a slow crank or clicking noise. Can you check the battery?'
    },
    dead: {
        status: 'Deep Discharge / Terminal Fault',
        title: 'Parasitic drain, lights left on, or loose clamp',
        copy: 'When dashboard lights barely glow or nothing powers on, the battery may be deeply discharged below 11.5V or a terminal clamp has lost contact.',
        steps: [
            'Avoid repeated cranking attempts so starter motor doesn’t overheat.',
            'Our technician can jump-start or test resting voltage at your doorstep.'
        ],
        wa: 'Hi Bhavani Batteries, my vehicle dashboard is dim / won’t power on. Need urgent doorstep help.'
    },
    alternator: {
        status: 'Check Alternator Before Buying!',
        title: 'Charging system fault (not always a bad battery)',
        copy: 'If the red battery warning light turns on while driving, your alternator or drive belt may not be charging at 13.8V–14.4V. Replacing the battery alone won’t fix this.',
        steps: [
            'Turn off heavy loads (AC, rear defogger) and drive straight to our showroom.',
            'We test charging voltage for free in 2 minutes so you don’t overspend.'
        ],
        wa: 'Hi Bhavani Batteries, my red battery warning light came on while driving. Can I get a free charging check?'
    },
    inverter: {
        status: 'Backup & Water Level Check',
        title: 'Low distilled water or aging tubular plates',
        copy: 'If your home inverter beeps early or drops from 4 hours to under 30 minutes, check the 6 float caps first—or your tubular plates may be nearing end of life.',
        steps: [
            'Top up only with distilled water (never tap or RO water) if floats are low.',
            'Book a home inverter battery load test and old-battery exchange quote.'
        ],
        wa: 'Hi Bhavani Batteries, my home inverter is beeping and giving very short backup. Can you inspect it?'
    }
};

const symptomButtons = document.querySelectorAll('.symptom-btn');
const symptomStatusEl = document.querySelector('#symptom-status');
const symptomTitleEl = document.querySelector('#symptom-title');
const symptomCopyEl = document.querySelector('#symptom-copy');
const symptomStepsEl = document.querySelector('#symptom-steps');
const symptomWaLink = document.querySelector('#symptom-wa-link');

symptomButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const key = btn.dataset.symptom;
        const info = symptomDiagnostics[key];
        if (!info) return;

        symptomButtons.forEach((other) => other.classList.remove('active'));
        btn.classList.add('active');

        if (symptomStatusEl) symptomStatusEl.textContent = info.status;
        if (symptomTitleEl) symptomTitleEl.textContent = info.title;
        if (symptomCopyEl) symptomCopyEl.textContent = info.copy;
        if (symptomStepsEl) {
            symptomStepsEl.innerHTML = '';
            info.steps.forEach((step) => {
                const li = document.createElement('li');
                li.textContent = step;
                symptomStepsEl.appendChild(li);
            });
        }
        if (symptomWaLink) {
            symptomWaLink.href = `https://wa.me/917981392848?text=${encodeURIComponent(info.wa)}`;
        }
    });
});

// Copy Showroom Address
const copyAddressBtn = document.querySelector('#copy-address');
copyAddressBtn?.addEventListener('click', () => {
    copyTextWithFeedback(
        copyAddressBtn,
        'Bhavani Batteries, Nadergul Bus Stop, Kurmalguda Road, Hyderabad, Telangana 501510',
        'Copy address'
    );
});

// Active Nav Scroll-Spy
const navLinks = document.querySelectorAll('.main-nav a');
const spySections = ['find', 'brands', 'services', 'tools', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

if (spySections.length > 0) {
    const spyObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const activeHref = `#${entry.target.id}`;
                navLinks.forEach((link) => {
                    link.classList.toggle('active-nav', link.getAttribute('href') === activeHref);
                });
            });
        },
        { rootMargin: '-35% 0px -55% 0px' }
    );
    spySections.forEach((sec) => spyObserver.observe(sec));
}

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
