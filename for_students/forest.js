/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

//Used claude for trunk shape and placing of leaf objects, created
// placement of many materials to help create the best shape
export class EmeraldCityTree extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    super("EmeraldTree", group);

    const x = params.x || 0;
    const y = params.y || 0;
    const z = params.z || 0;
    const scale = params.scale || 1;
    const height = params.height || 6;
    const twist = params.twist || 0.3;

    // Shared Materials (no cloning)
    const barkMaterial = new T.MeshStandardMaterial({
      color: 0x2d4a3e,
      roughness: 0.9,
      metalness: 0.1,
      emissive: 0x0a3322,
      emissiveIntensity: 0.1
    });

    const leafMaterial = new T.MeshStandardMaterial({
      color: 0x00ff88,
      roughness: 0.6,
      metalness: 0.2,
      emissive: 0x00cc66,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.85,
      side: T.DoubleSide
    });

    const vineMaterial = new T.MeshStandardMaterial({
      color: 0x33ff99,
      roughness: 0.4,
      metalness: 0.3,
      emissive: 0x00ffaa,
      emissiveIntensity: 0.5
    });

    const crystalMaterial = new T.MeshStandardMaterial({
      color: 0xaaffee,
      roughness: 0.1,
      metalness: 0.9,
      emissive: 0x44ffcc,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.8
    });

    // Shared Geometries
    const bumpGeo = new T.SphereGeometry(0.12, 6, 6);
    const rootTipGeo = new T.SphereGeometry(0.08, 8, 8);
    const leafClusterGeo = new T.SphereGeometry(0.4, 8, 8);
    const vineSegmentGeo = new T.SphereGeometry(0.06, 6, 6);
    const crystalGeo = new T.OctahedronGeometry(0.08, 0);
    const flowerCenterGeo = new T.SphereGeometry(0.12, 8, 8);
    const petalGeo = new T.BoxGeometry(0.08, 0.3, 0.02);

    const trunkSegments = 8; // Reduced from 12
    
    for (let i = 0; i < trunkSegments; i++) {
      const segHeight = height / trunkSegments;
      const yPos = i * segHeight;
      const progress = i / trunkSegments;
      
      const radius = 0.4 * (1 - progress * 0.6);
      const rotation = progress * twist * Math.PI * 2;
      
      const segment = new T.Mesh(
        new T.CylinderGeometry(radius * 0.95, radius * 1.05, segHeight, 8),
        barkMaterial
      );
      segment.position.y = yPos + segHeight / 2;
      segment.rotation.y = rotation;
      segment.castShadow = true;
      group.add(segment);
      
      if (i % 2 === 0) {
        const bump = new T.Mesh(bumpGeo, barkMaterial);
        bump.position.set(radius * 0.7, yPos + segHeight / 2, 0);
        bump.scale.set(1, 1.5, 1);
        group.add(bump);
      }
    }

    const rootGeo = new T.CylinderGeometry(0.15, 0.08, 1.2, 8);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const root = new T.Mesh(rootGeo, barkMaterial);
      root.position.set(
        Math.cos(angle) * 0.5,
        0.3,
        Math.sin(angle) * 0.5
      );
      root.rotation.z = Math.PI / 6;
      root.rotation.y = angle;
      root.castShadow = true;
      group.add(root);

      const rootTip = new T.Mesh(rootTipGeo, vineMaterial);
      rootTip.position.set(
        Math.cos(angle) * 0.9,
        0,
        Math.sin(angle) * 0.9
      );
      group.add(rootTip);
    }

    this.branches = [];
    
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const branchHeight = height * 0.7;
      const branchLength = 2.5;
      
      const branch = new T.Mesh(
        new T.CylinderGeometry(0.12, 0.18, branchLength, 6),
        barkMaterial
      );
      
      branch.position.set(
        Math.cos(angle) * 0.3,
        branchHeight,
        Math.sin(angle) * 0.3
      );
      branch.rotation.z = Math.PI / 3;
      branch.rotation.y = angle;
      branch.castShadow = true;
      branch.userData.baseRotZ = Math.PI / 3;
      branch.userData.phase = i * 0.5;
      group.add(branch);
      this.branches.push(branch);
    }

    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 1.5 + (i % 3) * 0.5;
      const yOffset = height * 0.6 + (i % 4) * 0.3;
      
      const leafCluster = new T.Mesh(leafClusterGeo, leafMaterial);
      leafCluster.position.set(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      );
      leafCluster.scale.set(1, 0.6, 1);
      group.add(leafCluster);
    }

    this.leafParticles = [];
    const leafGeo = new T.PlaneGeometry(0.2, 0.3);
    for (let i = 0; i < 6; i++) {
      const leaf = new T.Mesh(leafGeo, leafMaterial);
      leaf.userData.angle = (i / 6) * Math.PI * 2;
      leaf.userData.radius = 2 + i * 0.3;
      leaf.userData.heightBase = height * 0.6 + i * 0.2;
      leaf.userData.speed = 0.3 + (i % 2) * 0.2;
      group.add(leaf);
      this.leafParticles.push(leaf);
    }

    this.vines = [];
    const vineCount = 6; // Reduced from 12
    
    for (let v = 0; v < vineCount; v++) {
      const vineSegments = 8; // Reduced from 15
      const startAngle = (v / vineCount) * Math.PI * 2;
      const startHeight = height * 0.6;
      
      const vineData = [];
      
      for (let i = 0; i < vineSegments; i++) {
        const progress = i / vineSegments;
        const segment = new T.Mesh(vineSegmentGeo, vineMaterial);
        
        const angle = startAngle + progress * Math.PI * 2;
        const radius = 0.5 + progress * 1.5;
        const yPos = startHeight - progress * (startHeight + 1);
        
        segment.position.set(
          Math.cos(angle) * radius,
          yPos,
          Math.sin(angle) * radius
        );
        segment.scale.setScalar(1 - progress * 0.5);
        
        group.add(segment);
        vineData.push({
          mesh: segment,
          baseY: yPos,
          baseX: Math.cos(angle) * radius,
          baseZ: Math.sin(angle) * radius,
          phase: v * 0.8 + i * 0.3
        });
        
        // Crystal buds (only on every other segment)
        if (i % 2 === 0 && i > 0) {
          const crystal = new T.Mesh(crystalGeo, crystalMaterial);
          crystal.position.copy(segment.position);
          crystal.position.y += 0.1;
          group.add(crystal);
        }
      }
      
      this.vines.push(vineData);
    }

    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const flowerHeight = height * 0.7;
      
      const center = new T.Mesh(flowerCenterGeo, crystalMaterial);
      center.position.set(
        Math.cos(angle) * 1.8,
        flowerHeight,
        Math.sin(angle) * 1.8
      );
      group.add(center);
      
      // Petals (reduced from 6 to 5)
      for (let p = 0; p < 5; p++) {
        const petalAngle = (p / 5) * Math.PI * 2;
        const petal = new T.Mesh(petalGeo, leafMaterial);
        petal.position.set(
          Math.cos(angle) * 1.8 + Math.cos(petalAngle) * 0.2,
          flowerHeight,
          Math.sin(angle) * 1.8 + Math.sin(petalAngle) * 0.2
        );
        petal.rotation.z = Math.PI / 3;
        petal.rotation.y = angle + petalAngle;
        group.add(petal);
      }
    }

    this.lights = [];
    
    // Main tree glow
    const mainLight = new T.PointLight(0x00ffaa, 1.8, 10);
    mainLight.position.y = height * 0.7;
    group.add(mainLight);
    this.lights.push({ light: mainLight, baseIntensity: 1.8, phase: 0 });
    
    // Single accent light
    const accentLight = new T.PointLight(0x44ffcc, 1.2, 6);
    accentLight.position.set(0, height * 0.4, 2);
    group.add(accentLight);
    this.lights.push({ light: accentLight, baseIntensity: 1.2, phase: 1 });

    // Position the tree
    group.position.set(x, y, z);
    group.scale.set(scale, scale, scale);

    this.group = group;
    this.animationTime = 0;
    this.height = height;
  }

  stepWorld(delta, timeOfDay) {
    this.animationTime += delta * 0.001;
    const t = this.animationTime;

    const sinT2 = Math.sin(t * 2);
    const cosT15 = Math.cos(t * 1.5);
    
    this.vines.forEach((vineData) => {
      vineData.forEach((segmentData) => {
        const wave = Math.sin(t * 2 + segmentData.phase) * 0.15;
        const sway = cosT15 * 0.1;
        
        segmentData.mesh.position.x = segmentData.baseX + sway;
        segmentData.mesh.position.z = segmentData.baseZ + sway * 0.5;
        segmentData.mesh.position.y = segmentData.baseY + wave * 0.2;
      });
    });

    this.leafParticles.forEach((leaf, i) => {
      leaf.userData.angle += delta * 0.0002 * leaf.userData.speed;
      const bob = Math.sin(t * 2 + i) * 0.3;
      
      leaf.position.set(
        Math.cos(leaf.userData.angle) * leaf.userData.radius,
        leaf.userData.heightBase + bob,
        Math.sin(leaf.userData.angle) * leaf.userData.radius
      );
      
      leaf.rotation.y = leaf.userData.angle;
      leaf.rotation.z = sinT2 * 0.3;
    });

    this.lights.forEach((lightData) => {
      const pulse = Math.sin(t * 2 + lightData.phase) * 0.4;
      lightData.light.intensity = lightData.baseIntensity + pulse;
    });

    this.branches.forEach((branch) => {
      const sway = Math.sin(t * 1.5 + branch.userData.phase) * 0.05;
      branch.rotation.z = branch.userData.baseRotZ + sway;
    });
  }
}