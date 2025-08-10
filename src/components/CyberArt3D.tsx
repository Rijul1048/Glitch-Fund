import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CyberArt3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(300, 300);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting setup with thematic colors
    const ambientLight = new THREE.AmbientLight(0x333333);
    scene.add(ambientLight);
    
    // Primary cyber-green light
    const directionalLight = new THREE.DirectionalLight(0x50ffcc, 1.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    // Secondary cyber-purple light
    const purpleLight = new THREE.PointLight(0x955dff, 1.5);
    purpleLight.position.set(-5, 3, 2);
    scene.add(purpleLight);
    
    // Tertiary cyber-blue light
    const blueLight = new THREE.PointLight(0x00a3ff, 1);
    blueLight.position.set(3, -5, 2);
    scene.add(blueLight);

    // Create Base Platform (hexagon as DAO foundation)
    const hexGeometry = new THREE.CylinderGeometry(2, 2, 0.2, 6);
    const hexMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x121821,
      emissive: 0x121821,
      specular: 0x50ffcc,
      shininess: 30
    });
    const hexagon = new THREE.Mesh(hexGeometry, hexMaterial);
    scene.add(hexagon);

    // Grid effect (representing blockchain/decentralized structure)
    const gridHelper = new THREE.GridHelper(4, 10, 0x50ffcc, 0x121821);
    gridHelper.position.y = -0.1;
    scene.add(gridHelper);

    // Glowing wireframe for the hexagon
    const edgeGeometry = new THREE.EdgesGeometry(hexGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0x50ffcc,
      linewidth: 2
    });
    const wireframe = new THREE.LineSegments(edgeGeometry, lineMaterial);
    hexagon.add(wireframe);

    // Create central token/coin (representing crowdfunding)
    const coinGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.2, 32);
    const coinMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xffd700, 
      emissive: 0x996515,
      metalness: 1,
      roughness: 0.2,
      transparent: true,
      opacity: 0.9
    });
    const coin = new THREE.Mesh(coinGeometry, coinMaterial);
    coin.rotation.x = Math.PI / 2;
    coin.position.set(0, 1.2, 0);
    scene.add(coin);
    
    // Add "GF" text to the coin
    const coinEdgeGeometry = new THREE.EdgesGeometry(coinGeometry);
    const coinWireframe = new THREE.LineSegments(
      coinEdgeGeometry,
      new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 1 })
    );
    coin.add(coinWireframe);
    
    // Create orbiting nodes (representing projects being funded)
    const createProjectNode = (color: number, size: number, distanceFromCenter: number, speed: number, startAngle: number) => {
      const nodeGeometry = new THREE.SphereGeometry(size, 16, 16);
      const nodeMaterial = new THREE.MeshPhongMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.8
      });
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      
      // Add data texture to the node
      const nodeWireframe = new THREE.LineSegments(
        new THREE.EdgesGeometry(nodeGeometry),
        new THREE.LineBasicMaterial({ color: 0xffffff })
      );
      node.add(nodeWireframe);
      
      // Set initial position
      node.userData = { 
        distanceFromCenter, 
        speed,
        angle: startAngle
      };
      
      scene.add(node);
      return node;
    };
    
    // Create different project nodes with varying sizes, colors and orbits
    const projectNodes = [
      createProjectNode(0x50ffcc, 0.3, 2.2, 0.01, 0), // Green - funded project
      createProjectNode(0x955dff, 0.25, 1.7, 0.015, Math.PI / 2), // Purple - in progress
      createProjectNode(0x00a3ff, 0.2, 2.5, 0.008, Math.PI), // Blue - new project
      createProjectNode(0xff00c1, 0.15, 3, 0.012, Math.PI * 1.5), // Pink - small project
      createProjectNode(0xffd700, 0.18, 2.8, 0.009, Math.PI / 4), // Gold - successful project
    ];
    
    // Create connecting lines (fund flows between projects and central token)
    const connectionsMaterial = new THREE.LineBasicMaterial({
      color: 0x50ffcc,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });
    
    const connectionsGeometries: THREE.BufferGeometry[] = [];
    const connections: THREE.Line[] = [];
    
    projectNodes.forEach(() => {
      const geometry = new THREE.BufferGeometry();
      const line = new THREE.Line(geometry, connectionsMaterial);
      connectionsGeometries.push(geometry);
      connections.push(line);
      scene.add(line);
    });
    
    // Create floating tokens/fund particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 70;
    
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    // Token colors for fund particles
    const tokenColors = [
      [0.31, 1.0, 0.8],   // Cyber green
      [0.58, 0.36, 1.0],  // Cyber purple
      [0.0, 0.64, 1.0],   // Cyber blue
      [1.0, 0.0, 0.76],   // Cyber pink
      [1.0, 0.84, 0.0]    // Gold
    ];
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Position in random orbits
      const radius = 1.5 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) + 1;
      positions[i3 + 2] = radius * Math.cos(phi);
      
      // Assign one of the token colors
      const colorIndex = Math.floor(Math.random() * tokenColors.length);
      colors[i3] = tokenColors[colorIndex][0];
      colors[i3 + 1] = tokenColors[colorIndex][1];
      colors[i3 + 2] = tokenColors[colorIndex][2];
      
      // Token sizes
      sizes[i] = Math.random() * 0.1 + 0.05;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    // Custom shader material for token particles
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
    
    // Data stream lines (fund transfers)
    const streamGeometry = new THREE.BufferGeometry();
    const streamCount = 8;
    const streamPoints = [];
    
    for (let i = 0; i < streamCount; i++) {
      const startX = (Math.random() - 0.5) * 4;
      const startZ = (Math.random() - 0.5) * 4;
      
      for (let j = 0; j < 10; j++) {
        streamPoints.push(
          startX + (Math.random() - 0.5) * 0.3,
          j * 0.3 - 1.5,
          startZ + (Math.random() - 0.5) * 0.3
        );
      }
    }
    
    streamGeometry.setAttribute('position', new THREE.Float32BufferAttribute(streamPoints, 3));
    
    const streamMaterial = new THREE.LineBasicMaterial({
      color: 0x50ffcc,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending
    });
    
    const dataStreams = new THREE.LineSegments(streamGeometry, streamMaterial);
    scene.add(dataStreams);

    // Camera position
    camera.position.z = 5;

    // Animation parameters
    const clock = new THREE.Clock();
    let elapsedTime = 0;

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      elapsedTime = clock.getElapsedTime();
      
      // Rotate foundation
      hexagon.rotation.y += 0.003;
      
      // Rotate and hover coin
      coin.rotation.z += 0.01;
      coin.position.y = 1.2 + Math.sin(elapsedTime * 1.2) * 0.1;
      
      // Pulse lights to create dynamic funding environment
      purpleLight.intensity = 1.5 + Math.sin(elapsedTime * 2) * 0.5;
      directionalLight.intensity = 1.5 + Math.sin(elapsedTime * 1.3) * 0.3;
      
      // Move project nodes in orbits around the coin
      projectNodes.forEach((node, index) => {
        const nodeData = node.userData;
        nodeData.angle += nodeData.speed;
        
        node.position.x = Math.cos(nodeData.angle) * nodeData.distanceFromCenter;
        node.position.z = Math.sin(nodeData.angle) * nodeData.distanceFromCenter;
        node.position.y = 1.2 + Math.cos(elapsedTime * (0.5 + index * 0.1)) * 0.2;
        
        node.rotation.y += 0.02;
        
        // Update connection lines between coin and projects
        const points = [
          new THREE.Vector3(coin.position.x, coin.position.y, coin.position.z),
          new THREE.Vector3(node.position.x, node.position.y, node.position.z)
        ];
        
        connectionsGeometries[index].setFromPoints(points);
      });
      
      // Rotate particles (funding tokens)
      particles.rotation.y -= 0.002;
      
      // Update data stream positions (fund transfers)
      dataStreams.position.y = (elapsedTime % 3) * 1;
      
      renderer.render(scene, camera);
    };
    
    animate();

    // Interactive elements - mouse interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    
    const handleMouseDown = () => {
      isDragging = true;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y
      };
      
      const rotationSpeed = 0.01;
      scene.rotation.y += deltaMove.x * rotationSpeed;
      scene.rotation.x += deltaMove.y * rotationSpeed;
      
      previousMousePosition = {
        x: e.clientX,
        y: e.clientY
      };
    };
    
    const handleMouseUp = () => {
      isDragging = false;
    };
    
    // Add event listeners for interactivity
    const element = mountRef.current;
    element.addEventListener('mousedown', handleMouseDown);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseup', handleMouseUp);
    element.addEventListener('mouseleave', handleMouseUp);

    // Handle window resize
    const handleResize = () => {
      if (!mountRef.current) return;
      
      // Keep fixed size but update aspect ratio if needed
      renderer.setSize(300, 300);
      camera.updateProjectionMatrix();
    };
    
    window.addEventListener('resize', handleResize);
    
    // Clean up
    return () => {
      // Remove event listeners
      element.removeEventListener('mousedown', handleMouseDown);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseup', handleMouseUp);
      element.removeEventListener('mouseleave', handleMouseUp);
      window.removeEventListener('resize', handleResize);
      
      // Remove from DOM
      mountRef.current?.removeChild(renderer.domElement);
      
      // Dispose resources
      scene.clear();
      renderer.dispose();
      particlesGeometry.dispose();
      hexGeometry.dispose();
      coinGeometry.dispose();
      gridHelper.dispose();
      edgeGeometry.dispose();
      
      // Materials
      hexMaterial.dispose();
      coinMaterial.dispose();
      lineMaterial.dispose();
      particlesMaterial.dispose();
      streamMaterial.dispose();
      connectionsMaterial.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="w-[300px] h-[300px] mx-auto mb-4 md:mb-0 cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D GlitchFund visualization"
      title="Drag to rotate the funding visualization"
    />
  );
};

export default CyberArt3D;
