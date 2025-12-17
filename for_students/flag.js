/*jshint esversion: 6 */
// @ts-check

// Claude AI assisted with cloth wave physics and vertex animation

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

export class OzFlagBanner extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    super("OzFlagBanner", group);

    const x = params.x || 0;
    const y = params.y || 0;
    const z = params.z || 0;
    const scale = params.scale || 1;
    const height = params.height || 12;
    const flagWidth = params.flagWidth || 6;
    const flagHeight = params.flagHeight || 4;

    const poleMaterial = new T.MeshStandardMaterial({
      color: 0xffd700,
      metalness: 0.7,
      roughness: 0.3
    });

    const greenClothMaterial = new T.MeshStandardMaterial({
      color: 0x0a5f38,
      side: T.DoubleSide,
      roughness: 0.8,
      metalness: 0.1
    });

    const darkGreenMaterial = new T.MeshStandardMaterial({
      color: 0x064d2e,
      side: T.DoubleSide,
      roughness: 0.7
    });

    const pole = new T.Mesh(
      new T.CylinderGeometry(0.15, 0.2, height, 16),
      poleMaterial
    );
    pole.position.y = height / 2;
    pole.castShadow = true;
    group.add(pole);

    const ornament = new T.Mesh(
      new T.SphereGeometry(0.3, 16, 16),
      poleMaterial
    );
    ornament.position.y = height;
    ornament.castShadow = true;
    group.add(ornament);

    for (let i = 1; i <= 3; i++) {
      const ring = new T.Mesh(
        new T.TorusGeometry(0.18, 0.04, 8, 16),
        poleMaterial
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = height * (i / 4);
      group.add(ring);
    }

    const segmentsW = 40;
    const segmentsH = 30;
    
    const flagGeometry = new T.PlaneGeometry(
      flagWidth, 
      flagHeight, 
      segmentsW, 
      segmentsH
    );

    const flag = new T.Mesh(flagGeometry, greenClothMaterial);
    flag.position.set(flagWidth / 2, height - flagHeight / 2, 0);
    flag.castShadow = true;
    flag.receiveShadow = true;
    group.add(flag);

    this.flagVertices = flag.geometry.attributes.position;
    this.originalPositions = [];
    for (let i = 0; i < this.flagVertices.count; i++) {
      this.originalPositions.push({
        x: this.flagVertices.getX(i),
        y: this.flagVertices.getY(i),
        z: this.flagVertices.getZ(i)
      });
    }

    const letterO = new T.Mesh(
      new T.TorusGeometry(0.5, 0.15, 16, 32),
      darkGreenMaterial
    );
    letterO.position.set(flagWidth / 2 - 0.8, height - flagHeight / 2, 0.05);
    letterO.castShadow = true;
    group.add(letterO);
    this.letterO = letterO;

    const zGroup = new T.Group();
    
    const zTop = new T.Mesh(
      new T.BoxGeometry(0.9, 0.2, 0.1),
      darkGreenMaterial
    );
    zTop.position.y = 0.5;
    zGroup.add(zTop);

    const zDiag = new T.Mesh(
      new T.BoxGeometry(1.1, 0.2, 0.1),
      darkGreenMaterial
    );
    zDiag.rotation.z = -Math.PI / 4.5;
    zGroup.add(zDiag);

    const zBot = new T.Mesh(
      new T.BoxGeometry(0.9, 0.2, 0.1),
      darkGreenMaterial
    );
    zBot.position.y = -0.5;
    zGroup.add(zBot);

    zGroup.position.set(flagWidth / 2 + 0.8, height - flagHeight / 2, 0.05);
    zGroup.castShadow = true;
    group.add(zGroup);
    this.letterZ = zGroup;

    for (let i = 0; i < 5; i++) {
      const hook = new T.Mesh(
        new T.SphereGeometry(0.08, 8, 8),
        poleMaterial
      );
      hook.position.set(
        0.1,
        height - flagHeight + (i * flagHeight / 4),
        0
      );
      group.add(hook);
    }

    group.position.set(x, y, z);
    group.scale.set(scale, scale, scale);

    this.group = group;
    this.flag = flag;
    this.animationTime = 0;
    this.segmentsW = segmentsW;
    this.segmentsH = segmentsH;
    this.flagWidth = flagWidth;
  }

  stepWorld(delta, timeOfDay) {
    this.animationTime += delta * 0.001;

    const vertices = this.flagVertices;
    
    for (let i = 0; i < vertices.count; i++) {
      const original = this.originalPositions[i];
      
      const xProgress = (original.x + this.flagWidth / 2) / this.flagWidth;
      
      const wave1 = Math.sin(xProgress * Math.PI * 2 + this.animationTime * 2) * 0.3;
      const wave2 = Math.sin(xProgress * Math.PI * 4 + this.animationTime * 3) * 0.15;
      const wave3 = Math.sin(original.y * 0.5 + this.animationTime * 2.5) * 0.1;
      
      const waveFactor = xProgress * xProgress;
      const totalWave = (wave1 + wave2 + wave3) * waveFactor;
      
      vertices.setZ(i, original.z + totalWave);
      
      const xDisplacement = Math.sin(original.y * 0.3 + this.animationTime * 2) * 0.05 * waveFactor;
      vertices.setX(i, original.x + xDisplacement);
    }
    
    vertices.needsUpdate = true;
    this.flag.geometry.computeVertexNormals();

    if (this.letterO) {
      const oWave = Math.sin(this.animationTime * 2) * 0.05;
      this.letterO.position.z = 0.05 + oWave;
    }
    
    if (this.letterZ) {
      const zWave = Math.sin(this.animationTime * 2.5) * 0.05;
      this.letterZ.position.z = 0.05 + zWave;
    }
  }
}