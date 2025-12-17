/*jshint esversion: 6 */
// @ts-check

// Claude AI assisted with procedural tower generation and material properties

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

let castleCount = 0;

export class Castle extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    
    super(`Castle-${++castleCount}`, group);
    
    this.params = [];
    
    const x = params.x || 0;
    const y = params.y || 0;
    const z = params.z || 0;
    const scale = params.scale || 2.5;
    
    const emeraldMaterial = new T.MeshPhysicalMaterial({
      color: 0x00ff88,
      metalness: 0.3,
      roughness: 0.1,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 1.0,
      envMapIntensity: 1.5
    });
    
    const darkEmeraldMaterial = new T.MeshPhysicalMaterial({
      color: 0x00cc66,
      metalness: 0.4,
      roughness: 0.15,
      transparent: true,
      opacity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    
    const goldMaterial = new T.MeshStandardMaterial({
      color: 0xffd700,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xaa8800,
      emissiveIntensity: 0.2
    });
    
    const glowMaterial = new T.MeshStandardMaterial({
      color: 0x00ffaa,
      emissive: 0x00ffaa,
      emissiveIntensity: 0.8,
      metalness: 0.1,
      roughness: 0.3
    });
    
    const mainBase = new T.Mesh(
      new T.CylinderGeometry(3, 3.5, 3, 8),
      emeraldMaterial
    );
    mainBase.position.y = 1.5;
    group.add(mainBase);
    
    for (let i = 0; i < 3; i++) {
      const ring = new T.Mesh(
        new T.TorusGeometry(3.3, 0.08, 8, 8),
        goldMaterial
      );
      ring.position.y = 0.5 + i * 1;
      ring.rotation.x = Math.PI / 2;
      group.add(ring);
    }
    
    const secondTier = new T.Mesh(
      new T.CylinderGeometry(2.5, 2.8, 2.5, 8),
      darkEmeraldMaterial
    );
    secondTier.position.y = 4.25;
    group.add(secondTier);
    
    const goldBand = new T.Mesh(
      new T.CylinderGeometry(2.7, 2.7, 0.3, 16),
      goldMaterial
    );
    goldBand.position.y = 3;
    group.add(goldBand);
    
    const centralSpire = new T.Mesh(
      new T.ConeGeometry(1.5, 6, 8),
      emeraldMaterial
    );
    centralSpire.position.y = 8.5;
    group.add(centralSpire);
    
    const spireTip = new T.Mesh(
      new T.OctahedronGeometry(0.4),
      glowMaterial
    );
    spireTip.position.y = 11.5;
    group.add(spireTip);
    
    const doorWidth = 0.8;
    const doorHeight = 1.8;
    const door = new T.Mesh(
      new T.BoxGeometry(doorWidth, doorHeight, 0.2),
      goldMaterial
    );
    door.position.set(0, doorHeight / 2, 3.5);
    group.add(door);
    
    const arch = new T.Mesh(
      new T.TorusGeometry(doorWidth / 2, 0.1, 8, 16, Math.PI),
      goldMaterial
    );
    arch.position.set(0, doorHeight, 3.5);
    arch.rotation.x = Math.PI / 2;
    group.add(arch);
    
    const leftFrame = new T.Mesh(
      new T.BoxGeometry(0.1, doorHeight + 0.5, 0.2),
      goldMaterial
    );
    leftFrame.position.set(-doorWidth / 2 - 0.05, doorHeight / 2, 3.5);
    group.add(leftFrame);
    
    const rightFrame = new T.Mesh(
      new T.BoxGeometry(0.1, doorHeight + 0.5, 0.2),
      goldMaterial
    );
    rightFrame.position.set(doorWidth / 2 + 0.05, doorHeight / 2, 3.5);
    group.add(rightFrame);
    
    const towerPositions = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 4.5;
      towerPositions.push([
        Math.cos(angle) * radius,
        Math.sin(angle) * radius
      ]);
    }
    
    towerPositions.forEach(([px, pz], index) => {
      const towerHeight = index % 2 === 0 ? 5 : 4;
      const isMainTower = index % 2 === 0;
      
      const towerBase = new T.Mesh(
        new T.CylinderGeometry(0.6, 0.7, towerHeight, 8),
        isMainTower ? emeraldMaterial : darkEmeraldMaterial
      );
      towerBase.position.set(px, towerHeight / 2, pz);
      group.add(towerBase);
      
      const band1 = new T.Mesh(
        new T.CylinderGeometry(0.65, 0.65, 0.15, 8),
        goldMaterial
      );
      band1.position.set(px, towerHeight * 0.33, pz);
      group.add(band1);
      
      const band2 = new T.Mesh(
        new T.CylinderGeometry(0.65, 0.65, 0.15, 8),
        goldMaterial
      );
      band2.position.set(px, towerHeight * 0.66, pz);
      group.add(band2);
      
      const spireHeight = isMainTower ? 1.8 : 1.4;
      const towerSpire = new T.Mesh(
        new T.ConeGeometry(0.7, spireHeight, 8),
        darkEmeraldMaterial
      );
      towerSpire.position.set(px, towerHeight + spireHeight / 2, pz);
      group.add(towerSpire);
      
      const finial = new T.Mesh(
        new T.SphereGeometry(0.15, 8, 8),
        goldMaterial
      );
      finial.position.set(px, towerHeight + spireHeight, pz);
      group.add(finial);
      
      if (isMainTower) {
        const crystal = new T.Mesh(
          new T.OctahedronGeometry(0.2),
          glowMaterial
        );
        crystal.position.set(px, towerHeight + spireHeight + 0.3, pz);
        group.add(crystal);
      }
      
      const windowY = towerHeight * 0.5;
      const window1 = new T.Mesh(
        new T.PlaneGeometry(0.3, 0.5),
        glowMaterial
      );
      window1.position.set(px + 0.65, windowY, pz);
      window1.lookAt(new T.Vector3(0, windowY, 0));
      group.add(window1);
      
      const windowFrame = new T.Mesh(
        new T.PlaneGeometry(0.35, 0.55),
        goldMaterial
      );
      windowFrame.position.set(px + 0.64, windowY, pz);
      windowFrame.lookAt(new T.Vector3(0, windowY, 0));
      group.add(windowFrame);
    });
    
    for (let i = 0; i < 8; i++) {
      const angle1 = (i / 8) * Math.PI * 2;
      const angle2 = ((i + 1) / 8) * Math.PI * 2;
      const radius = 4.5;
      
      const x1 = Math.cos(angle1) * radius;
      const z1 = Math.sin(angle1) * radius;
      const x2 = Math.cos(angle2) * radius;
      const z2 = Math.sin(angle2) * radius;
      
      const wallLength = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2);
      const wall = new T.Mesh(
        new T.BoxGeometry(wallLength, 1.5, 0.3),
        emeraldMaterial
      );
      
      wall.position.set((x1 + x2) / 2, 0.75, (z1 + z2) / 2);
      wall.rotation.y = Math.atan2(z2 - z1, x2 - x1);
      group.add(wall);
      
      const battlements = 5;
      for (let j = 0; j < battlements; j++) {
        const t = j / (battlements - 1);
        const bx = x1 + (x2 - x1) * t;
        const bz = z1 + (z2 - z1) * t;
        
        const battlement = new T.Mesh(
          new T.BoxGeometry(0.2, 0.3, 0.2),
          goldMaterial
        );
        battlement.position.set(bx, 1.65, bz);
        group.add(battlement);
      }
    }
    
    group.scale.set(scale, scale, scale);
    group.position.set(x, y, z);
  }
}