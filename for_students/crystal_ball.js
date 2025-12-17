/*jshint esversion: 6 */
// @ts-check

// Claude AI assisted with WebGLCubeRenderTarget implementation and dynamic texture rendering

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

let crystalCount = 0;

export class MagicCrystalBall extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    
    super(`MagicCrystalBall-${++crystalCount}`, group);
    
    const x = params.x || 0;
    const y = params.y || 2;
    const z = params.z || 0;
    const size = params.size || 1.5;
    
    const camX = params.cameraX || 0;
    const camY = params.cameraY || 10;
    const camZ = params.cameraZ || 0;
    const lookAtX = params.lookAtX || 0;
    const lookAtY = params.lookAtY || 0;
    const lookAtZ = params.lookAtZ || 0;
    
    this.cubeRenderTarget = new T.WebGLCubeRenderTarget(512, {
      format: T.RGBAFormat,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter
    });
    
    this.cubeCamera = new T.CubeCamera(0.1, 1000, this.cubeRenderTarget);
    this.cubeCamera.position.set(camX, camY, camZ);
    
    const crystalGeometry = new T.SphereGeometry(size, 64, 64);
    
    const crystalMaterial = new T.MeshPhysicalMaterial({
      envMap: this.cubeRenderTarget.texture,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9,
      thickness: 0.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      color: 0x88ff88,
      envMapIntensity: 1.5
    });
    
    this.crystalBall = new T.Mesh(crystalGeometry, crystalMaterial);
    this.crystalBall.position.y = size + 0.5;
    group.add(this.crystalBall);
    
    const standMaterial = new T.MeshStandardMaterial({
      color: 0x2a1a4a,
      metalness: 0.6,
      roughness: 0.4,
      emissive: 0x1a0a2a,
      emissiveIntensity: 0.2
    });
    
    const pedestalBase = new T.Mesh(
      new T.CylinderGeometry(size * 0.8, size * 1.0, 0.3, 8),
      standMaterial
    );
    pedestalBase.position.y = 0.15;
    group.add(pedestalBase);
    
    const pedestalMid = new T.Mesh(
      new T.CylinderGeometry(size * 0.6, size * 0.7, size * 0.8, 8),
      standMaterial
    );
    pedestalMid.position.y = 0.3 + size * 0.4;
    group.add(pedestalMid);
    
    const holderGeometry = new T.TorusGeometry(size * 0.9, 0.1, 16, 32);
    const holder = new T.Mesh(holderGeometry, standMaterial);
    holder.rotation.x = Math.PI / 2;
    holder.position.y = size + 0.5;
    group.add(holder);
    
    const smallCrystalMaterial = new T.MeshPhysicalMaterial({
      color: 0x44ff44,
      emissive: 0x00ff00,
      emissiveIntensity: 0.3,
      metalness: 0.2,
      roughness: 0.3,
      transparent: true,
      opacity: 0.8
    });
    
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const distance = size * 0.9;
      
      const smallCrystal = new T.Mesh(
        new T.ConeGeometry(0.1, 0.4, 6),
        smallCrystalMaterial
      );
      smallCrystal.position.set(
        Math.cos(angle) * distance,
        0.5,
        Math.sin(angle) * distance
      );
      smallCrystal.rotation.x = Math.PI;
      group.add(smallCrystal);
    }
    
    const particleCount = 30;
    const particleGeometry = new T.BufferGeometry();
    const particlePositions = [];
    
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = size * 0.5 + Math.random() * size * 0.8;
      const height = Math.random() * size * 2 + 0.5;
      
      particlePositions.push(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      );
    }
    
    particleGeometry.setAttribute('position', 
      new T.Float32BufferAttribute(particlePositions, 3)
    );
    
    const particleMaterial = new T.PointsMaterial({
      color: 0x44ff44,
      size: 0.1,
      transparent: true,
      opacity: 0.6,
      blending: T.AdditiveBlending
    });
    
    this.particles = new T.Points(particleGeometry, particleMaterial);
    group.add(this.particles);
    
    const glowLight = new T.PointLight(0x44ff44, 2, size * 5);
    glowLight.position.y = size + 0.5;
    group.add(glowLight);
    
    this.rimLight = new T.PointLight(0xff44ff, 1, size * 3);
    this.rimLight.position.set(0, size + 0.5, size * 1.5);
    group.add(this.rimLight);
    
    group.position.set(x, y, z);
    group.rotation.y = params.rotation || 0;
    
    this.group = group;
    this.time = 0;
  }
  
  stepWorld(delta, timeOfDay) {
    this.time += delta * 0.001;
    
    if (this.particles) {
      this.particles.rotation.y = this.time * 0.5;
    }
    
    if (this.rimLight) {
      this.rimLight.intensity = 1 + Math.sin(this.time * 3) * 0.3;
    }
    
    if (this.crystalBall) {
      this.crystalBall.position.y = this.crystalBall.position.y + 
        Math.sin(this.time * 2) * 0.002;
    }
  }
  
  renderToScreen(renderer, scene) {
    if (scene && renderer) {
      this.crystalBall.visible = false;
      this.cubeCamera.update(renderer, scene);
      this.crystalBall.visible = true;
    }
  }
  
  updateCamera(x, y, z) {
    this.cubeCamera.position.set(x, y, z);
  }
}