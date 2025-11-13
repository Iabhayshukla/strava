import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export const FeatureVisualization = ({ 
  className = '', 
  activeFeature = 0, 
  setActiveFeature 
}) => {
  const mountRef = useRef(null);
  const requestRef = useRef();
  const features = [
    {
      title: 'Track Your Workouts',
      description: 'Record every run, ride, and more with GPS tracking',
      color: 0xfc4c02, // Strava orange
      shape: 'route'
    },
    {
      title: 'Analyze Performance',
      description: 'Get detailed insights into your training',
      color: 0x00b0f0, // Blue
      shape: 'graph'
    },
    {
      title: 'Join Challenges',
      description: 'Compete with friends and the community',
      color: 0x7cbb00, // Green
      shape: 'trophy'
    }
  ];

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / (window.innerHeight * 0.6), 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight * 0.6);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    // Create objects based on feature type
    const createFeatureObject = (feature) => {
      let object;
      
      switch(feature.shape) {
        case 'route':
          const routeCurve = new THREE.CubicBezierCurve3(
            new THREE.Vector3(-5, 0, 0),
            new THREE.Vector3(-2, 3, 2),
            new THREE.Vector3(2, -2, -2),
            new THREE.Vector3(5, 0, 0)
          );
          const routePoints = routeCurve.getPoints(100);
          const routeGeometry = new THREE.BufferGeometry().setFromPoints(routePoints);
          const routeMaterial = new THREE.LineBasicMaterial({ 
            color: feature.color,
            linewidth: 3
          });
          object = new THREE.Line(routeGeometry, routeMaterial);
          break;
          
        case 'graph':
          const graphPoints = [];
          for (let i = 0; i < 20; i++) {
            graphPoints.push(new THREE.Vector3(i - 10, Math.sin(i) * 2, 0));
          }
          const graphGeometry = new THREE.BufferGeometry().setFromPoints(graphPoints);
          const graphMaterial = new THREE.LineBasicMaterial({ 
            color: feature.color,
            linewidth: 3
          });
          object = new THREE.Line(graphGeometry, graphMaterial);
          
          // Add data points
          const pointsGeometry = new THREE.BufferGeometry();
          const pointsMaterial = new THREE.PointsMaterial({ 
            color: feature.color,
            size: 0.2,
            sizeAttenuation: true
          });
          const points = new THREE.Points(graphGeometry, pointsMaterial);
          object.add(points);
          break;
          
        case 'trophy':
          // Simple trophy shape
          const trophyGroup = new THREE.Group();
          
          // Base
          const baseGeometry = new THREE.CylinderGeometry(1.5, 2, 0.5, 32);
          const baseMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xffd700, // Gold
            shininess: 100
          });
          const base = new THREE.Mesh(baseGeometry, baseMaterial);
          base.position.y = -1.5;
          trophyGroup.add(base);
          
          // Stem
          const stemGeometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 16);
          const stem = new THREE.Mesh(stemGeometry, baseMaterial);
          trophyGroup.add(stem);
          
          // Cup
          const cupGeometry = new THREE.ConeGeometry(1.5, 2, 32);
          const cup = new THREE.Mesh(cupGeometry, baseMaterial);
          cup.position.y = 1.5;
          trophyGroup.add(cup);
          
          trophyGroup.scale.set(0.8, 0.8, 0.8);
          object = trophyGroup;
          break;
          
        default:
          const geometry = new THREE.BoxGeometry(2, 2, 2);
          const material = new THREE.MeshPhongMaterial({ 
            color: feature.color,
            shininess: 100
          });
          object = new THREE.Mesh(geometry, material);
      }
      
      return object;
    };

    // Create all feature objects but hide them initially
    const featureObjects = features.map((feature, index) => {
      const obj = createFeatureObject(feature);
      obj.visible = index === activeFeature;
      scene.add(obj);
      return obj;
    });
    
    // Camera position
    camera.position.z = 10;
    camera.position.y = 5;
    camera.lookAt(0, 0, 0);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.maxPolarAngle = Math.PI / 2;
    controls.minDistance = 5;
    controls.maxDistance = 20;

    // Animation
    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);
      
      // Rotate the active feature
      if (featureObjects[activeFeature]) {
        featureObjects[activeFeature].rotation.y += 0.005;
      }
      
      controls.update();
      renderer.render(scene, camera);
    };

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / (window.innerHeight * 0.6);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight * 0.6);
    };

    window.addEventListener('resize', handleResize);
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
      
      // Safely remove the renderer's DOM element if it exists
      if (mountRef.current && renderer?.domElement && mountRef.current.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      // Safely dispose controls if they exist
      if (controls) {
        controls.dispose();
      }
      
      // Dispose of the renderer if it exists
      if (renderer) {
        renderer.dispose();
      }
    };
  }, [activeFeature]);

  return (
    <div className="relative">
      <div ref={mountRef} className={`w-full h-[60vh] ${className}`} />
      
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-4">
        {features.map((feature, index) => (
          <button
            key={index}
            onClick={() => setActiveFeature(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === activeFeature ? 'bg-primary-500 scale-125' : 'bg-gray-400'
            }`}
            aria-label={`View ${feature.title}`}
          />
        ))}
      </div>
      
      <div className="absolute top-1/2 left-4 right-4 flex justify-between -translate-y-1/2">
        <button
          onClick={() => setActiveFeature((prev) => (prev - 1 + features.length) % features.length)}
          className="bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
          aria-label="Previous feature"
        >
          &larr;
        </button>
        <button
          onClick={() => setActiveFeature((prev) => (prev + 1) % features.length)}
          className="bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg"
          aria-label="Next feature"
        >
          &rarr;
        </button>
      </div>
    </div>
  );
};
