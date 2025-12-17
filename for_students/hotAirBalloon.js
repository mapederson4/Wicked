/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

let balloonCount = 0;

export class EmeraldCityBalloon extends GrObject {
  constructor(params = {}) {
    const group = new T.Group();
    super(`EmeraldCityBalloon-${++balloonCount}`, group);

    const x = params.x || 0;
    const y = params.y || 5; // starting height
    const z = params.z || 0;
    const scale = params.scale || 1;

    // Balloon colors: Emerald green and gold
    const balloonMaterial = new T.MeshStandardMaterial({
      color: 0x00AA44, // emerald green
      metalness: 0.2,
      roughness: 0.6
    });

    const balloonAccent = new T.MeshStandardMaterial({
      color: 0xFFD700, // gold
      metalness: 0.8,
      roughness: 0.4
    });

    const balloonGeometry = new T.SphereGeometry(1 * scale, 32, 32);
    const balloonMesh = new T.Mesh(balloonGeometry, balloonMaterial);
    balloonMesh.position.y = 3 * scale;
    group.add(balloonMesh);

    const ringGeometry = new T.TorusGeometry(1 * scale, 0.05 * scale, 16, 100);
    const ring1 = new T.Mesh(ringGeometry, balloonAccent);
    ring1.rotation.x = Math.PI / 2;
    ring1.position.y = 2.5 * scale;
    group.add(ring1);

    const ring2 = new T.Mesh(ringGeometry, balloonAccent);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = 3.5 * scale;
    group.add(ring2);

    const basketMaterial = new T.MeshStandardMaterial({
      color: 0x8B4513, // brown
      roughness: 0.7,
      metalness: 0.1
    });
    const basketGeometry = new T.BoxGeometry(0.8 * scale, 0.6 * scale, 0.8 * scale);
    const basket = new T.Mesh(basketGeometry, basketMaterial);
    basket.position.y = 0.3 * scale;
    group.add(basket);

    const cordMaterial = new T.MeshStandardMaterial({ color: 0xAAAAAA });
    const cordCount = 4;
    const cordHeight = 2.5 * scale;
    const cordRadius = 0.35 * scale;
    for (let i = 0; i < cordCount; i++) {
      const angle = (i / cordCount) * Math.PI * 2;
      const cordGeometry = new T.CylinderGeometry(0.02 * scale, 0.02 * scale, cordHeight);
      const cord = new T.Mesh(cordGeometry, cordMaterial);
      cord.position.x = Math.cos(angle) * cordRadius;
      cord.position.z = Math.sin(angle) * cordRadius;
      cord.position.y = cordHeight / 2;
      group.add(cord);
    }

    group.position.set(x, y, z);

    this.bobAmplitude = 0.5 * scale;
    this.bobSpeed = params.speed || 1; // multiply by world speed
    this.baseY = y;
    this.time = 0;

    // CLAUDE AI ASSISTANCE IN RIDABILITY
    // Create ride point BEHIND and ABOVE the basket center so camera can see forward
    this.ridePoint = new T.Object3D();
    this.ridePoint.position.set(0, 1.5 * scale, 3 * scale); // elevated and pulled back
    this.ridePoint.rotateY(Math.PI); // Face forward (toward negative Z)
    group.add(this.ridePoint);
    
    // Set rideable to the ridePoint
    this.rideable = this.ridePoint;
  }

  stepWorld(delta, timeOfDay) {
    // delta = time elapsed since last frame (ms)
    this.time += delta / 1000; // convert ms to seconds
    this.objects[0].position.y = this.baseY + this.bobAmplitude * Math.sin(this.time * this.bobSpeed);
  }

  // Required for rideable objects
  tick(delta, timeOfDay) {
    // This method is called when the object is being ridden
    // Keep the bobbing animation going
    this.time += delta / 1000;
    this.objects[0].position.y = this.baseY + this.bobAmplitude * Math.sin(this.time * this.bobSpeed);
  }
}