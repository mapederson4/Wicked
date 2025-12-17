/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

//claude AI assistance on mountain: 
// jewel tilt animation
export class EmeraldMountain extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    super("EmeraldMountain", group);

    const x = params.x || 0;
    const y = params.y || 0;
    const z = params.z || 0;
    const scale = params.scale || 1;
    const height = params.height || 15;
    const width = params.width || 20;
    const rotation = params.rotation || 0;

    // materials
    const baseMaterial = new T.MeshStandardMaterial({
      color: 0x1a3d2e,
      roughness: 0.8,
      metalness: 0.2,
      emissive: 0x0a2818,
      emissiveIntensity: 0.2
    });

    const rockMaterial = new T.MeshStandardMaterial({
      color: 0x2d5544,
      roughness: 0.9,
      metalness: 0.1
    });

    const crystalMaterial = new T.MeshStandardMaterial({
      color: 0x00ff99,
      roughness: 0.1,
      metalness: 0.9,
      emissive: 0x00ffaa,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.85
    });

    const snowMaterial = new T.MeshStandardMaterial({
      color: 0xaaffdd,
      roughness: 0.7,
      metalness: 0.3,
      emissive: 0x55ffbb,
      emissiveIntensity: 0.3
    });

    const mainPeak = new T.Mesh(
      new T.ConeGeometry(width * 0.5, height, 8, 1),
      baseMaterial
    );
    mainPeak.position.y = height / 2;
    mainPeak.castShadow = true;
    mainPeak.receiveShadow = true;
    group.add(mainPeak);

    const leftPeak = new T.Mesh(
      new T.ConeGeometry(width * 0.35, height * 0.7, 6),
      baseMaterial
    );
    leftPeak.position.set(-width * 0.4, height * 0.35, 2);
    leftPeak.rotation.z = 0.1;
    leftPeak.castShadow = true;
    group.add(leftPeak);

    const rightPeak = new T.Mesh(
      new T.ConeGeometry(width * 0.3, height * 0.6, 6),
      baseMaterial
    );
    rightPeak.position.set(width * 0.35, height * 0.3, -1);
    rightPeak.rotation.z = -0.15;
    rightPeak.castShadow = true;
    group.add(rightPeak);

    const rockGeometry = new T.DodecahedronGeometry(0.75, 0);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = width * 0.25 + (i % 2) * width * 0.1;
      const yPos = height * 0.2 + (i % 4) * height * 0.15;

      const rock = new T.Mesh(rockGeometry, rockMaterial);
      rock.position.set(
        Math.cos(angle) * radius,
        yPos,
        Math.sin(angle) * radius
      );
      rock.rotation.set(i, i * 0.5, i * 0.3);
      rock.scale.set(1, 1 + (i % 3) * 0.3, 1);
      rock.castShadow = true;
      group.add(rock);
    }

    const crystalGeometry = new T.OctahedronGeometry(1, 0);
    
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const radius = width * 0.2;
      const yPos = height * 0.3 + (i % 2) * height * 0.2;
      
      const crystal = new T.Mesh(crystalGeometry, crystalMaterial);
      crystal.position.set(
        Math.cos(angle) * radius,
        yPos,
        Math.sin(angle) * radius
      );
      crystal.rotation.set(i, i * 0.7, 0);
      crystal.scale.y = 1.5;
      group.add(crystal);
    }

    this.animatedCrystals = [];
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2 + 0.4;
      const radius = width * 0.28;
      const yPos = height * 0.5;
      
      const crystal = new T.Mesh(crystalGeometry, crystalMaterial);
      crystal.position.set(
        Math.cos(angle) * radius,
        yPos,
        Math.sin(angle) * radius
      );
      crystal.scale.y = 2;
      crystal.userData.baseY = yPos;
      crystal.userData.phase = i * 1.57; // PI/2
      
      group.add(crystal);
      this.animatedCrystals.push(crystal);
    }

    const snowCap = new T.Mesh(
      new T.ConeGeometry(width * 0.3, height * 0.25, 8),
      snowMaterial
    );
    snowCap.position.y = height * 0.875;
    group.add(snowCap);

    const leftSnow = new T.Mesh(
      new T.ConeGeometry(width * 0.2, height * 0.2, 6),
      snowMaterial
    );
    leftSnow.position.set(-width * 0.4, height * 0.6, 2);
    group.add(leftSnow);

    const rightSnow = new T.Mesh(
      new T.ConeGeometry(width * 0.15, height * 0.18, 6),
      snowMaterial
    );
    rightSnow.position.set(width * 0.35, height * 0.48, -1);
    group.add(rightSnow);

    this.mistLayers = [];
    const mistMaterial = new T.MeshBasicMaterial({
      color: 0x44ffaa,
      transparent: true,
      opacity: 0.12,
      side: T.DoubleSide,
      depthWrite: false
    });
    const mistGeometry = new T.RingGeometry(width * 0.3, width * 0.6, 16);

    for (let i = 0; i < 2; i++) {
      const mistRing = new T.Mesh(mistGeometry, i === 0 ? mistMaterial : mistMaterial.clone());
      mistRing.rotation.x = Math.PI / 2;
      mistRing.position.y = height * 0.35 + i * height * 0.25;
      mistRing.userData.speed = 0.5 + i * 0.3;
      group.add(mistRing);
      this.mistLayers.push(mistRing);
    }

    const mainLight = new T.PointLight(0x00ffaa, 2.5, width * 1.3);
    mainLight.position.set(0, height * 0.5, 0);
    group.add(mainLight);
    this.mainLight = mainLight;

    group.position.set(x, y, z);
    group.scale.set(scale, scale, scale);
    if (rotation !== 0) {
      group.rotation.y = rotation;
    }

    this.group = group;
    this.animationTime = 0;
  }

  stepWorld(delta, timeOfDay) {
    this.animationTime += delta * 0.001;

    const time2 = this.animationTime * 2;
    this.animatedCrystals.forEach((crystal) => {
      const pulse = Math.sin(time2 + crystal.userData.phase) * 0.15;
      crystal.position.y = crystal.userData.baseY + pulse * 0.3;
      crystal.rotation.y += delta * 0.0003;
    });

    const deltaRot = delta * 0.0001;
    this.mistLayers.forEach((mist) => {
      mist.rotation.z += deltaRot * mist.userData.speed;
    });

    this.mainLight.intensity = 2.5 + Math.sin(this.animationTime * 1.5) * 0.4;
  }
}