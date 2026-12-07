import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const diagram = document.querySelector('[data-diagram]');
const canvas = document.querySelector('[data-stl-canvas]');
const controlsBar = document.querySelector('[data-stl-controls]');
const resetButton = document.querySelector('[data-stl-reset]');

if (diagram && canvas) {
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.01, 10000);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    scene.add(new THREE.HemisphereLight(0xf7fff9, 0x5c7469, 2.3));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
    keyLight.position.set(3, 5, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xb7dec9, 1.5);
    fillLight.position.set(-4, 2, 1);
    scene.add(fillLight);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = .08;
    controls.enablePan = false;
    controls.minDistance = .5;
    controls.maxDistance = 12;
    controls.target.set(0, 0, 0);

    const initialPosition = new THREE.Vector3(0, 0, 3);
    let mesh;

    const resize = () => {
      const width = diagram.clientWidth;
      const height = diagram.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    new STLLoader().load('main.stl', geometry => {
      geometry.computeBoundingBox();
      const size = geometry.boundingBox.getSize(new THREE.Vector3());
      const maxSize = Math.max(size.x, size.y, size.z) || 1;
      geometry.center();
      mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x216b5a, metalness: .22, roughness: .48 }));
      mesh.scale.setScalar(2.8 / maxSize);
      scene.add(mesh);
      camera.position.copy(initialPosition);
      controls.update();
      diagram.classList.add('is-3d');
      if (controlsBar) controlsBar.hidden = false;
      resize();
    }, undefined, error => {
      console.warn('Unable to load main.stl', error);
    });

    resetButton?.addEventListener('click', () => {
      camera.position.copy(initialPosition);
      controls.reset();
    });

    new ResizeObserver(resize).observe(diagram);
    resize();

    const render = () => {
      controls.update();
      renderer.render(scene, camera);
      requestAnimationFrame(render);
    };
    render();
  } catch (error) {
    console.warn('STL viewer unavailable', error);
  }
}
