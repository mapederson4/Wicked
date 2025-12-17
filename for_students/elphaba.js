/*jshint esversion: 6 */
// @ts-check

// Claude AI assisted with waypoint navigation system and procedural character geometry

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

export class ElphabaOnBroom extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    super("ElphabaOnBroom", group);

    let x = params.x || 0;
    let y = params.y || 12;
    let z = params.z || 0;
    let scale = params.scale || 1;

    let greenSkinMaterial = new T.MeshPhongMaterial({
      color: "#7cb518",
      shininess: 40
    });

    let blackHairMaterial = new T.MeshPhongMaterial({
      color: "#0a0a0a",
      shininess: 80
    });

    let elphaba = new T.Group();

    let head = new T.Mesh(
      new T.SphereGeometry(0.13, 32, 32),
      greenSkinMaterial
    );
    head.position.y = 0.3;
    head.castShadow = true;
    elphaba.add(head);

    let hairBack = new T.Mesh(
      new T.SphereGeometry(0.14, 32, 32),
      blackHairMaterial
    );
    hairBack.position.y = 0.3;
    hairBack.position.z = -0.05;
    hairBack.scale.set(0.9, 1.2, 0.8);
    hairBack.castShadow = true;
    elphaba.add(hairBack);

    for (let i = 0; i < 3; i++) {
      let strand = new T.Mesh(
        new T.CylinderGeometry(0.025, 0.015, 0.4, 8),
        blackHairMaterial
      );
      strand.position.y = 0.15;
      strand.position.x = (i - 1) * 0.08;
      strand.position.z = -0.1;
      strand.rotation.x = Math.PI / 6 + i * 0.1;
      strand.castShadow = true;
      elphaba.add(strand);
    }

    //Hat Loaded in from WB06
    let hatMaterial = new T.MeshPhongMaterial({
      color: "#2d1b3d",
      shininess: 20,
      specular: "#4a2c5e"
    });

    let hatBrim = new T.Mesh(
      new T.CylinderGeometry(0.25, 0.25, 0.03, 32),
      hatMaterial
    );
    hatBrim.position.y = 0.42;
    hatBrim.castShadow = true;
    elphaba.add(hatBrim);

    let hatCone = new T.Mesh(
      new T.ConeGeometry(0.16, 0.45, 32),
      hatMaterial
    );
    hatCone.position.y = 0.665;
    hatCone.castShadow = true;
    elphaba.add(hatCone);

    let bandMaterial = new T.MeshPhongMaterial({
      color: "#98fb98",
      shininess: 50,
      specular: "#0b6623"
    });
    let band = new T.Mesh(
      new T.CylinderGeometry(0.165, 0.165, 0.05, 32),
      bandMaterial
    );
    band.position.y = 0.455;
    band.castShadow = true;
    elphaba.add(band);

    let neck = new T.Mesh(
      new T.CylinderGeometry(0.05, 0.06, 0.08, 16),
      greenSkinMaterial
    );
    neck.position.y = 0.2;
    neck.castShadow = true;
    elphaba.add(neck);

    let bodice = new T.Mesh(
      new T.CylinderGeometry(0.1, 0.12, 0.2, 32),
      new T.MeshPhongMaterial({ 
        color: "#0a0a0a",
        shininess: 40
      })
    );
    bodice.position.y = 0.05;
    bodice.castShadow = true;
    elphaba.add(bodice);

    let skirt = new T.Mesh(
      new T.CylinderGeometry(0.12, 0.22, 0.25, 32),
      new T.MeshPhongMaterial({ 
        color: "#0a0a0a",
        shininess: 40
      })
    );
    skirt.position.y = -0.15;
    skirt.castShadow = true;
    elphaba.add(skirt);

    let dressFlow = new T.Mesh(
      new T.ConeGeometry(0.18, 0.35, 32),
      new T.MeshPhongMaterial({ 
        color: "#0a0a0a",
        shininess: 40,
        transparent: true,
        opacity: 0.9
      })
    );
    dressFlow.position.y = -0.2;
    dressFlow.position.z = -0.15;
    dressFlow.rotation.x = Math.PI / 8;
    dressFlow.castShadow = true;
    elphaba.add(dressFlow);

    this.dressFlow = dressFlow;

    let leftSleeve = new T.Mesh(
      new T.CylinderGeometry(0.04, 0.03, 0.3, 16),
      new T.MeshPhongMaterial({ color: "#0a0a0a", shininess: 40 })
    );
    leftSleeve.position.set(-0.13, -0.05, 0);
    leftSleeve.rotation.z = Math.PI / 6;
    leftSleeve.castShadow = true;
    elphaba.add(leftSleeve);

    let rightSleeve = new T.Mesh(
      new T.CylinderGeometry(0.04, 0.03, 0.3, 16),
      new T.MeshPhongMaterial({ color: "#0a0a0a", shininess: 40 })
    );
    rightSleeve.position.set(0.13, -0.05, 0);
    rightSleeve.rotation.z = -Math.PI / 6;
    rightSleeve.castShadow = true;
    elphaba.add(rightSleeve);

    let leftHand = new T.Mesh(
      new T.SphereGeometry(0.035, 16, 16),
      greenSkinMaterial
    );
    leftHand.position.set(-0.18, -0.18, 0);
    leftHand.castShadow = true;
    elphaba.add(leftHand);

    let rightHand = new T.Mesh(
      new T.SphereGeometry(0.035, 16, 16),
      greenSkinMaterial
    );
    rightHand.position.set(0.18, -0.18, 0);
    rightHand.castShadow = true;
    elphaba.add(rightHand);

    elphaba.position.y = 0.15;
    elphaba.rotation.x = -Math.PI / 12;
    group.add(elphaba);

    let broomGroup = new T.Group();

    let woodMaterial = new T.MeshPhongMaterial({
      color: "#5d4037",
      shininess: 60,
      specular: "#8d6e63"
    });

    for (let i = 0; i < 10; i++) {
      let segment = new T.Mesh(
        new T.CylinderGeometry(
          0.025 - i * 0.001,
          0.025 - (i + 1) * 0.001,
          0.12,
          16
        ),
        woodMaterial
      );
      segment.position.x = -0.5 + i * 0.12;
      segment.rotation.z = Math.PI / 2;
      segment.castShadow = true;
      broomGroup.add(segment);
    }

    let darkWoodMaterial = new T.MeshPhongMaterial({
      color: "#3e2723",
      shininess: 50
    });

    for (let i = 0; i < 8; i++) {
      let ring = new T.Mesh(
        new T.TorusGeometry(0.024, 0.003, 8, 16),
        darkWoodMaterial
      );
      ring.position.x = -0.5 + i * 0.15;
      ring.rotation.y = Math.PI / 2;
      ring.castShadow = true;
      broomGroup.add(ring);
    }

    let bristleMaterial = new T.MeshPhongMaterial({
      color: "#d4a574",
      shininess: 20
    });
    let bristleDarkMaterial = new T.MeshPhongMaterial({
      color: "#a67c52",
      shininess: 15
    });

    let bristleCount = 60;
    for (let i = 0; i < bristleCount; i++) {
      let angle = (i / bristleCount) * Math.PI * 2;
      let radius = 0.08 + Math.random() * 0.05;
      let length = 0.25 + Math.random() * 0.15;
      let bristle = new T.Mesh(
        new T.CylinderGeometry(0.005, 0.002, length, 4),
        i % 3 === 0 ? bristleDarkMaterial : bristleMaterial
      );
      bristle.position.x = 0.55;
      bristle.position.y = Math.cos(angle) * radius;
      bristle.position.z = Math.sin(angle) * radius;
      bristle.rotation.z = Math.PI / 2 + (Math.random() - 0.5) * 0.3;
      bristle.rotation.y = (Math.random() - 0.5) * 0.4;
      bristle.castShadow = true;
      broomGroup.add(bristle);
    }

    let twineMaterial = new T.MeshPhongMaterial({
      color: "#8b7355",
      shininess: 10
    });

    for (let i = 0; i < 3; i++) {
      let binding = new T.Mesh(
        new T.TorusGeometry(0.09, 0.01, 8, 16),
        twineMaterial
      );
      binding.position.x = 0.45 + i * 0.02;
      binding.rotation.y = Math.PI / 2;
      binding.castShadow = true;
      broomGroup.add(binding);
    }

    for (let i = 0; i < 8; i++) {
      let wrap = new T.Mesh(
        new T.TorusGeometry(0.03, 0.008, 6, 12),
        twineMaterial
      );
      wrap.position.x = 0.38 + i * 0.015;
      wrap.rotation.y = Math.PI / 2;
      wrap.castShadow = true;
      broomGroup.add(wrap);
    }

    let glowMaterial = new T.MeshPhongMaterial({
      color: "#7cb518",
      emissive: "#7cb518",
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.6
    });

    this.magicParticles = [];
    for (let i = 0; i < 20; i++) {
      let particle = new T.Mesh(
        new T.SphereGeometry(0.015, 8, 8),
        glowMaterial
      );
      let angle = (i / 20) * Math.PI * 2;
      particle.position.x = Math.cos(angle * 3) * 0.3;
      particle.position.y = Math.sin(angle * 2) * 0.2;
      particle.position.z = Math.sin(angle * 3) * 0.2;
      particle.userData.orbitAngle = angle;
      particle.userData.orbitSpeed = 0.5 + Math.random() * 0.5;
      particle.castShadow = true;
      this.magicParticles.push(particle);
      broomGroup.add(particle);
    }

    group.add(broomGroup);

    group.traverse((child) => {
      if (child instanceof T.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    group.position.set(x, y, z);
    group.scale.set(scale, scale, scale);
    group.rotation.y = Math.PI / 4;

    this.group = group;
    this.elphaba = elphaba;
    this.broom = broomGroup;
    this.time = 0;

    this.flightSpeed = 0.15;
    this.pauseTime = 0;
    this.paused = false;
    this.pathProgress = 0;

    this.waypoints = [
      { x: -8, z: 10, pause: false },
      { x: -10, z: 5, pause: false },
      { x: -8, z: -8, pause: true },
      { x: 0, z: -10, pause: false },
      { x: 8, z: -8, pause: false },
      { x: 10, z: 0, pause: false },
      { x: 8, z: 8, pause: false },
      { x: 0, z: 10, pause: false }
    ];

    this.currentWaypoint = 0;
  }

  stepWorld(delta, timeOfDay) {
    this.time += delta / 1000;

    this.magicParticles.forEach((particle) => {
      particle.userData.orbitAngle += particle.userData.orbitSpeed * delta / 1000;
      let angle = particle.userData.orbitAngle;
      particle.position.x = Math.cos(angle * 3) * 0.3;
      particle.position.y = Math.sin(angle * 2) * 0.2;
      particle.position.z = Math.sin(angle * 3) * 0.2;
      particle.material.emissiveIntensity = 0.5 + Math.sin(angle * 5) * 0.3;
    });

    if (this.paused) {
      this.pauseTime += delta / 1000;
      if (this.pauseTime > 3) {
        this.paused = false;
        this.pauseTime = 0;
      }
      return;
    }

    let current = this.waypoints[this.currentWaypoint];
    let next = this.waypoints[(this.currentWaypoint + 1) % this.waypoints.length];

    let dx = next.x - this.group.position.x;
    let dz = next.z - this.group.position.z;
    let distance = Math.sqrt(dx * dx + dz * dz);

    if (distance < 0.5) {
      this.currentWaypoint = (this.currentWaypoint + 1) % this.waypoints.length;
      if (next.pause) this.paused = true;
    } else {
      let moveSpeed = this.flightSpeed * delta / 40;
      this.group.position.x += (dx / distance) * moveSpeed;
      this.group.position.z += (dz / distance) * moveSpeed;

      let pathProgress = (this.currentWaypoint + (1 - distance / 10)) / this.waypoints.length;

      this.group.position.y = 12 + Math.sin(pathProgress * Math.PI * 2) * 2.0;

      let targetAngle = Math.atan2(dx, dz);
      this.group.rotation.y = targetAngle;
      this.group.rotation.z = Math.sin(this.time * 0.5) * 0.02;
    }
  }
}