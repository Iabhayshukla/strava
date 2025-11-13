import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import anime from 'animejs/lib/anime.es.js';

const createTrack = (scene, radius, width, segments = 100) => {
  const trackGeometry = new THREE.TorusGeometry(radius, width, 16, segments);
  trackGeometry.rotateX(Math.PI / 2);
  
  const trackMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x1a73e8,
    roughness: 0.8,
    metalness: 0.1
  });
  
  const track = new THREE.Mesh(trackGeometry, trackMaterial);
  track.receiveShadow = true;
  track.castShadow = true;
  scene.add(track);

  const laneMarkingGeometry = new THREE.TorusGeometry(radius, 0.05, 2, segments);
  laneMarkingGeometry.rotateX(Math.PI / 2);
  
  for (let i = 0; i < 8; i++) {
    const laneMarking = new THREE.Mesh(
      laneMarkingGeometry,
      new THREE.MeshStandardMaterial({ 
        color: 0xffffff,
        emissive: 0x444444,
        roughness: 0.5,
        metalness: 0.5
      })
    );
    laneMarking.position.y = 0.01;
    laneMarking.rotation.y = (i / 8) * Math.PI * 2;
    scene.add(laneMarking);
  }

  const blockGeometry = new THREE.BoxGeometry(0.4, 0.1, 0.8);
  const blockMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x333333,
    roughness: 0.7,
    metalness: 0.3
  });

  for (let i = 0; i < 8; i++) {
    const block = new THREE.Mesh(blockGeometry, blockMaterial);
    const angle = (i / 8) * Math.PI * 2;
    block.position.set(
      Math.cos(angle) * (radius + width / 2 + 0.2),
      -0.2,
      Math.sin(angle) * (radius + width / 2 + 0.2)
    );
    block.rotation.y = -angle + Math.PI / 2;
    block.castShadow = true;
    scene.add(block);
  }
};

const createRunner = (scene, color = 0xff4757) => {
  const bodyGeometry = new THREE.CapsuleGeometry(0.15, 0.4, 4, 8);
  const bodyMaterial = new THREE.MeshStandardMaterial({ 
    color,
    roughness: 0.7,
    metalness: 0.3
  });
  const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
  body.castShadow = true;
  
  const headGeometry = new THREE.SphereGeometry(0.12, 16, 16);
  const headMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xffd3b6,
    roughness: 0.8,
    metalness: 0.2
  });
  const head = new THREE.Mesh(headGeometry, headMaterial);
  head.position.y = 0.35;
  head.castShadow = true;
  
  const legGeometry = new THREE.CylinderGeometry(0.07, 0.07, 0.4, 8);
  const leftLeg = new THREE.Mesh(legGeometry, bodyMaterial);
  const rightLeg = leftLeg.clone();
  leftLeg.position.set(-0.1, -0.2, 0);
  rightLeg.position.set(0.1, -0.2, 0);
  leftLeg.castShadow = true;
  rightLeg.castShadow = true;
  
  const armGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8);
  const leftArm = new THREE.Mesh(armGeometry, bodyMaterial);
  const rightArm = leftArm.clone();
  leftArm.position.set(-0.2, 0.1, 0);
  rightArm.position.set(0.2, 0.1, 0);
  leftArm.castShadow = true;
  rightArm.castShadow = true;
  
  // Group all parts
  const runner = new THREE.Group();
  runner.add(body, head, leftLeg, rightLeg, leftArm, rightArm);
  
  // Animation properties
  runner.userData = {
    speed: 0.03,
    armSwing: 0,
    legSwing: 0,
    update: (delta) => {
      // Update arm and leg swing
      runner.userData.armSwing += runner.userData.speed * 10 * delta;
      runner.userData.legSwing += runner.userData.speed * 10 * delta;
      
      // Animate arms (opposite phase)
      leftArm.rotation.x = Math.sin(runner.userData.armSwing) * 0.5;
      rightArm.rotation.x = -Math.sin(runner.userData.armSwing) * 0.5;
      
      // Animate legs (opposite phase to arms)
      leftLeg.rotation.x = -Math.sin(runner.userData.legSwing) * 0.3;
      rightLeg.rotation.x = Math.sin(runner.userData.legSwing) * 0.3;
      
      // Slight up/down bounce
      const bounce = Math.sin(runner.userData.legSwing * 2) * 0.02;
      runner.position.y = bounce;
    }
  };
  
  return runner;
};

export const TrackVisualization = ({ className = '' }) => {
  const mountRef = useRef(null);
  const requestRef = useRef();
  const runnerRef = useRef();
  const trackRef = useRef();
  const clockRef = useRef(new THREE.Clock());
  const frameCount = useRef(0);
  const sceneRef = useRef();
  const cameraRef = useRef();
  const rendererRef = useRef();
  const controlsRef = useRef();
  const [isHovered, setIsHovered] = useState(false);
  const animationRefs = useRef([]);

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f9fa);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / (window.innerHeight * 0.6), 0.1, 1000);
    camera.position.set(0, 8, 12);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight * 0.6);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 1.5;
    controls.minPolarAngle = Math.PI / 3;
    controls.minDistance = 8;
    controls.maxDistance = 20;
    controls.target.set(0, 1, 0);
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 7);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    scene.add(directionalLight);

    // Create track with initial scale 0 for entrance animation
    createTrack(scene, 4, 1.5);
    const track = scene.children.find(child => child.type === 'Mesh' && child.geometry.type === 'TorusGeometry');
    trackRef.current = track;
    track.scale.set(0, 0, 0);

    // Create runner with initial scale 0 for entrance animation
    const runner = createRunner(scene);
    runner.position.y = 0.5;
    runner.scale.set(0, 0, 0);
    scene.add(runner);
    runnerRef.current = runner;

    // Animate camera and scene elements on mount
    camera = cameraRef.current;
    const startCameraPos = { y: 25, z: 25 };
    const targetCameraPos = { y: camera.position.y, z: camera.position.z };
    
    camera.position.y = startCameraPos.y;
    camera.position.z = startCameraPos.z;
    
    // Camera animation
    const cameraAnimation = anime({
      targets: camera.position,
      y: targetCameraPos.y,
      z: targetCameraPos.z,
      duration: 2000,
      easing: 'easeOutQuart',
      update: () => {
        camera.lookAt(0, 0, 0);
      }
    });
    animationRefs.current.push(cameraAnimation);

    // Track entrance animation
    const trackAnimation = anime({
      targets: track.scale,
      x: 1,
      y: 1,
      z: 1,
      duration: 1500,
      delay: 500,
      easing: 'easeOutElastic(1, 0.5)'
    });
    animationRefs.current.push(trackAnimation);

    // Runner entrance animation
    const runnerAnimation = anime({
      targets: runner.scale,
      x: 1,
      y: 1,
      z: 1,
      duration: 1000,
      delay: 1000,
      easing: 'easeOutBack',
      complete: () => {
        // Start pulsing animation for the track
        const pulseAnimation = anime({
          targets: track.material,
          opacity: 0.8,
          duration: 2000,
          direction: 'alternate',
          loop: true,
          easing: 'easeInOutSine'
        });
        animationRefs.current.push(pulseAnimation);
      }
    });
    animationRefs.current.push(runnerAnimation);

    // Ground plane
    const groundGeometry = new THREE.CircleGeometry(15, 32);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x2c3e50,
      side: THREE.DoubleSide,
      roughness: 0.8,
      metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    scene.add(ground);

    // Add some grass or texture to the ground
    const grassGeometry = new THREE.CircleGeometry(15, 32);
    const grassTexture = new THREE.TextureLoader().load('https://threejs.org/examples/textures/terrain/grasslight-big.jpg');
    grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
    grassTexture.repeat.set(10, 10);
    const grassMaterial = new THREE.MeshStandardMaterial({ 
      map: grassTexture,
      side: THREE.DoubleSide,
      roughness: 0.8,
      metalness: 0.1
    });
    const grass = new THREE.Mesh(grassGeometry, grassMaterial);
    grass.rotation.x = -Math.PI / 2;
    grass.position.y = -0.49;
    scene.add(grass);

    // Add some trees or obstacles around the track
    const createTree = (x, z) => {
      const group = new THREE.Group();
      
      // Trunk
      const trunkGeometry = new THREE.CylinderGeometry(0.1, 0.15, 1, 8);
      const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
      trunk.position.y = 0.5;
      trunk.castShadow = true;
      
      // Leaves
      const leavesGeometry = new THREE.SphereGeometry(0.5, 8, 8);
      const leavesMaterial = new THREE.MeshStandardMaterial({ color: 0x2e8b57 });
      const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
      leaves.position.y = 1.2;
      leaves.castShadow = true;
      
      group.add(trunk, leaves);
      group.position.set(x, 0, z);
      return group;
    };

    // Add trees in a circle around the track
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const distance = 8 + Math.random() * 2;
      const x = Math.cos(angle) * distance;
      const z = Math.sin(angle) * distance;
      const tree = createTree(x, z);
      tree.rotation.y = Math.random() * Math.PI * 2;
      tree.scale.setScalar(0.8 + Math.random() * 0.4);
      scene.add(tree);
    }

    // Animation
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);
      
      const delta = clockRef.current.getDelta();
      frameCount.current += delta;
      
      // Update runner animation
      if (runnerRef.current) {
        runnerRef.current.userData.update(delta);
        
        // Add subtle rotation to runner when hovered
        if (isHovered) {
          runnerRef.current.rotation.y += 0.01;
        }
      }

      // Update controls
      if (controlsRef.current) {
        controlsRef.current.update();
      }

      // Add subtle camera movement
      if (cameraRef.current && !isHovered) {
        const time = clockRef.current.getElapsedTime();
        cameraRef.current.position.x = Math.sin(time * 0.2) * 2;
        cameraRef.current.position.z = 12 + Math.cos(time * 0.1) * 2;
        cameraRef.current.lookAt(0, 0, 0);
      }

      // Render scene
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight * 0.6;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    animate();

    // Cleanup
    return () => {
      // Stop all running animations
      animationRefs.current.forEach(anim => {
        if (anim) anim.pause();
      });
      
      // Fade out animation before unmounting
      if (mountRef.current) {
        anime({
          targets: mountRef.current,
          opacity: 0,
          duration: 500,
          easing: 'easeOutQuart',
          complete: () => {
            cancelAnimationFrame(requestRef.current);
            if (mountRef.current && mountRef.current.contains(rendererRef.current.domElement)) {
              mountRef.current.removeChild(rendererRef.current.domElement);
            }
            if (controlsRef.current) {
              controlsRef.current.dispose();
            }
            if (rendererRef.current) {
              rendererRef.current.dispose();
            }
          }
        });
      }
    };
  }, []);

  // Handle hover state
  const handleHover = (isHovering) => {
    setIsHovered(isHovering);
    
    if (trackRef.current) {
      anime({
        targets: trackRef.current.rotation,
        y: isHovering ? Math.PI * 2 : 0,
        duration: 2000,
        easing: 'easeInOutSine'
      });
    }
  };

  return (
    <div 
      ref={mountRef} 
      className={`w-full ${className}`}
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      style={{
        cursor: 'pointer',
        transition: 'opacity 0.3s ease-out',
        opacity: 1
      }}
    />
  );
};

export default TrackVisualization;
