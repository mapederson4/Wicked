/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

export class Glinda extends GrObject {
  constructor(params = {}) {
    let glindaGroup = new T.Group();
    super("Glinda", glindaGroup);

    let x = params.x || 0;
    let y = params.y || 0;
    let z = params.z || 0;
    let scale = params.scale || 1;

    // Skin material
    let skinMaterial = new T.MeshPhongMaterial({
      color: "#ffd7ba",
      shininess: 30
    });

    // Hair material - golden blonde
    let hairMaterial = new T.MeshPhongMaterial({
      color: "#f4e4c1",
      shininess: 60,
      specular: "#fff5e1"
    });

    // Head
    let head = new T.Mesh(new T.SphereGeometry(0.15, 32, 32), skinMaterial);
    head.position.y = 1.6;
    head.castShadow = true;
    glindaGroup.add(head);

    // Hair volume
    let hairBase = new T.Mesh(new T.SphereGeometry(0.16, 32, 32), hairMaterial);
    hairBase.position.y = 1.65;
    hairBase.scale.set(1, 0.9, 1);
    hairBase.castShadow = true;
    glindaGroup.add(hairBase);

    for (let i = 0; i < 8; i++) {
      let angle = (i * Math.PI * 2) / 8;
      let curl = new T.Mesh(new T.SphereGeometry(0.08, 16, 16), hairMaterial);
      curl.position.y = 1.6 + Math.cos(i) * 0.05;
      curl.position.x = Math.cos(angle) * 0.18;
      curl.position.z = Math.sin(angle) * 0.18;
      curl.castShadow = true;
      glindaGroup.add(curl);
    }

    // Crown
    let crownMaterial = new T.MeshPhongMaterial({
      color: "#ffd700",
      shininess: 100,
      specular: "#ffffff",
      emissive: "#ffec8b",
      emissiveIntensity: 0.3
    });
    for (let i = 0; i < 12; i++) {
      let angle = (i * Math.PI * 2) / 12;
      let crownPoint = new T.Mesh(new T.ConeGeometry(0.02, 0.1, 8), crownMaterial);
      crownPoint.position.y = 1.75;
      crownPoint.position.x = Math.cos(angle) * 0.12;
      crownPoint.position.z = Math.sin(angle) * 0.12;
      crownPoint.castShadow = true;
      glindaGroup.add(crownPoint);
    }

    // Crown gems
    let gemMaterial = new T.MeshPhongMaterial({
      color: "#ff69b4",
      shininess: 150,
      emissive: "#ff1493",
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.9
    });
    for (let i = 0; i < 6; i++) {
      let angle = (i * Math.PI * 2) / 6;
      let gem = new T.Mesh(new T.SphereGeometry(0.025, 16, 16), gemMaterial);
      gem.position.y = 1.78;
      gem.position.x = Math.cos(angle) * 0.12;
      gem.position.z = Math.sin(angle) * 0.12;
      gem.castShadow = true;
      glindaGroup.add(gem);
    }

    // Neck
    let neck = new T.Mesh(new T.CylinderGeometry(0.06, 0.07, 0.12, 16), skinMaterial);
    neck.position.y = 1.48;
    neck.castShadow = true;
    glindaGroup.add(neck);

    // Bodice
    let bodiceMaterial = new T.MeshPhongMaterial({
      color: "#ffb6d9",
      shininess: 80,
      specular: "#ffffff",
      emissive: "#ff69b4",
      emissiveIntensity: 0.2
    });
    let bodice = new T.Mesh(new T.CylinderGeometry(0.12, 0.15, 0.45, 32), bodiceMaterial);
    bodice.position.y = 1.15;
    bodice.castShadow = true;
    glindaGroup.add(bodice);

    // Puffed sleeves
    let sleeveMaterial = new T.MeshPhongMaterial({
      color: "#ffd6e8",
      shininess: 80,
      specular: "#ffffff",
      emissive: "#ffb6d9",
      emissiveIntensity: 0.15,
      transparent: true,
      opacity: 0.9
    });
    let leftSleeve = new T.Mesh(new T.SphereGeometry(0.12, 16, 16), sleeveMaterial);
    leftSleeve.position.set(-0.22, 1.3, 0);
    leftSleeve.scale.set(1, 0.8, 0.8);
    leftSleeve.castShadow = true;
    glindaGroup.add(leftSleeve);
    let rightSleeve = new T.Mesh(new T.SphereGeometry(0.12, 16, 16), sleeveMaterial);
    rightSleeve.position.set(0.22, 1.3, 0);
    rightSleeve.scale.set(1, 0.8, 0.8);
    rightSleeve.castShadow = true;
    glindaGroup.add(rightSleeve);

    // LEFT ARM
    let leftArm = new T.Mesh(new T.CylinderGeometry(0.04, 0.035, 0.35, 16), skinMaterial);
    leftArm.position.set(-0.2, 1.05, 0);
    leftArm.rotation.z = Math.PI / 8;
    leftArm.castShadow = true;
    glindaGroup.add(leftArm);
    
    let leftHand = new T.Mesh(new T.SphereGeometry(0.04, 16, 16), skinMaterial);
    leftHand.position.set(-0.25, 0.88, 0);
    leftHand.castShadow = true;
    glindaGroup.add(leftHand);

    // RIGHT ARM (wand arm) - ARTICULATED
    // Create arm group at shoulder
    this.rightArmGroup = new T.Group();
    this.rightArmGroup.position.set(0.22, 1.3, 0); // shoulder position at side of body (positive X = right side)
    this.rightArmGroup.rotation.z = -Math.PI / 3;
    glindaGroup.add(this.rightArmGroup);

    // Upper arm
    let upperArm = new T.Mesh(new T.CylinderGeometry(0.04, 0.035, 0.35, 16), skinMaterial);
    upperArm.position.set(0, -0.175, 0); // half arm length down from shoulder
    upperArm.castShadow = true;
    this.rightArmGroup.add(upperArm);

    // Hand group
    this.rightHandGroup = new T.Group();
    this.rightHandGroup.position.set(0, -0.35, 0); // at end of upper arm
    this.rightArmGroup.add(this.rightHandGroup);

    // Hand mesh
    let rightHand = new T.Mesh(new T.SphereGeometry(0.04, 16, 16), skinMaterial);
    rightHand.castShadow = true;
    this.rightHandGroup.add(rightHand);

    // MAGIC WAND - WB06 object
    this.magicWand = new T.Group();
    
    let stickMaterial = new T.MeshPhongMaterial({
      color: "#fff8dc",
      shininess: 100,
      specular: "#ffd700",
      emissive: "#ffe4b5",
      emissiveIntensity: 0.2
    });

    for (let i = 0; i < 8; i++) {
      let seg = new T.Mesh(new T.CylinderGeometry(0.02 + i * 0.001, 0.025 + i * 0.001, 0.1, 16), stickMaterial);
      seg.position.y = i * 0.1 + 0.05;
      seg.castShadow = true;
      this.magicWand.add(seg);
    }

    let ribbonMaterial = new T.MeshPhongMaterial({
      color: "#ff69b4",
      shininess: 120,
      specular: "#ffffff",
      emissive: "#ff1493",
      emissiveIntensity: 0.4
    });
    for (let i = 0; i < 20; i++) {
      let t = i / 20;
      let ribbon = new T.Mesh(new T.SphereGeometry(0.015, 8, 8), ribbonMaterial);
      ribbon.position.y = t * 0.7 + 0.05;
      ribbon.position.x = Math.cos(t * Math.PI * 4) * 0.035;
      ribbon.position.z = Math.sin(t * Math.PI * 4) * 0.035;
      this.magicWand.add(ribbon);
    }

    let starMaterial = new T.MeshPhongMaterial({
      color: "#ff1493",
      shininess: 120,
      specular: "#ffffff",
      emissive: "#ff69b4",
      emissiveIntensity: 0.6
    });
    for (let i = 0; i < 8; i++) {
      let angle = (i * Math.PI * 2) / 8;
      let starPoint = new T.ConeGeometry(0.04, 0.2, 4);
      let point = new T.Mesh(starPoint, starMaterial);
      point.position.y = 0.8;
      point.position.x = Math.cos(angle) * 0.12;
      point.position.z = Math.sin(angle) * 0.12;
      point.rotation.z = -angle - Math.PI / 2;
      point.castShadow = true;
      this.magicWand.add(point);
    }

    let midStarMaterial = new T.MeshPhongMaterial({
      color: "#ffb6c1",
      shininess: 120,
      specular: "#ffffff",
      emissive: "#ff69b4",
      emissiveIntensity: 0.5
    });
    for (let i = 0; i < 8; i++) {
      let angle = (i * Math.PI * 2) / 8 + Math.PI / 8;
      let starPoint = new T.ConeGeometry(0.03, 0.15, 4);
      let point = new T.Mesh(starPoint, midStarMaterial);
      point.position.y = 0.8;
      point.position.x = Math.cos(angle) * 0.07;
      point.position.z = Math.sin(angle) * 0.07;
      point.rotation.z = -angle - Math.PI / 2;
      point.castShadow = true;
      this.magicWand.add(point);
    }

    this.magicWand.position.set(0, 0, 0); // wand base at hand center
    this.magicWand.rotation.x = Math.PI / 2;
    this.rightHandGroup.add(this.magicWand);

    // Sparkles material
    let sparkleMaterial = new T.MeshPhongMaterial({
      color: "#ffffff",
      shininess: 150,
      emissive: "#ffffff",
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.9
    });

    // Skirt - smooth cone
    let skirtMaterial = new T.MeshPhongMaterial({
      color: "#ffb6d9",
      shininess: 100,
      specular: "#ffffff",
      emissive: "#ff69b4",
      emissiveIntensity: 0.25,
      side: T.DoubleSide
    });
    let skirt = new T.Mesh(new T.ConeGeometry(0.6, 1.2, 32, 1, true), skirtMaterial);
    skirt.position.y = 0.6;
    skirt.castShadow = true;
    skirt.receiveShadow = true;
    glindaGroup.add(skirt);

    this.sparkles = [];
    for (let i = 0; i < 100; i++) {
      let sparkle = new T.Mesh(new T.SphereGeometry(0.01, 8, 8), sparkleMaterial);
      let angle = Math.random() * Math.PI * 2;
      let height = 0.4 + Math.random() * 0.8;
      let radius = 0.2 + Math.random() * 0.4;
      sparkle.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
      sparkle.castShadow = true;
      glindaGroup.add(sparkle);
      this.sparkles.push(sparkle);
    }

    // her bubble
    let bubbleMaterial = new T.MeshPhongMaterial({
      color: "#ffb6d9",
      transparent: true,
      opacity: 0.25,
      shininess: 100,
      side: T.DoubleSide
    });
    let bubble = new T.Mesh(new T.SphereGeometry(1.5, 32, 32), bubbleMaterial);
    bubble.position.y = 1.0;
    bubble.castShadow = true;
    glindaGroup.add(bubble);

    glindaGroup.position.set(x, y, z);
    glindaGroup.scale.set(scale, scale, scale);

    this.glinda = glindaGroup;
  }

  stepWorld(delta, timeOfDay) {
    // Sparkle animation, claude assistance here:
    this.sparkles.forEach((sparkle, index) => {
      let phase = timeOfDay * 5 + index * 0.5;
      if (sparkle.material.emissiveIntensity) {
        sparkle.material.emissiveIntensity = 0.5 + Math.sin(phase) * 0.3;
      }
    });
    
    //Claude walked me through accurate hand animation here as well:
    // Natural arm waving motion - arm waves up and down
    if (this.rightArmGroup) {
      // Wave arm up and down (rotate around X axis) - keeps arm to the side
      this.rightArmGroup.rotation.x = -Math.PI / 6 + Math.sin(timeOfDay * 2) * 0.4;
      // Keep arm extended to the right side - POSITIVE to swing OUT
      this.rightArmGroup.rotation.z = Math.PI / 4;
    }
    
    // Hand follows but with slight delay/different frequency (lagging motion)
    if (this.rightHandGroup) {
      // Hand tilts slightly at a different pace - creates natural follow-through
      this.rightHandGroup.rotation.x = Math.sin(timeOfDay * 2.3) * 0.15;
    }
    
    // Wand at the tip moves at yet another pace - like momentum carrying it
    if (this.magicWand) {
      // Wand lags behind with its own frequency, creating a "whip" effect
      this.magicWand.rotation.y = Math.sin(timeOfDay * 2.7) * 0.12;
      // Subtle rotation around its length axis
      this.magicWand.rotation.z = Math.sin(timeOfDay * 1.8) * 0.1;
    }
  }
}