/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";
import { FBXLoader } from "../libs/CS559-Three/examples/jsm/loaders/FBXLoader.js";

/**
 * Flying Monkey - Loads FBX model with animation
 * FROM meshy.ai free subscription
 * PROMPT: Create a flying monkey from the wizard of oz
 */
export class FlyingMonkey extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    super("FlyingMonkey", group);

    this.x = params.x || 0;
    this.y = params.y || 2;
    this.z = params.z || 0;
    this.scale = params.scale || 1;
    this.speed = params.speed || 0.5;
    this.radius = params.radius || 5;
    
    this.group = group;
    this.model = null;
    this.mixer = null;
    this.animationTime = 0;
    this.angle = 0;

    // Load the FBX model
    const loader = new FBXLoader();
    loader.load(
      './flying_monkey.fbx',
      (fbx) => {
        this.model = fbx;
        
        // Scale the model
        fbx.scale.set(this.scale, this.scale, this.scale);
        
        // Enable shadows
        fbx.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        // Setup animation mixer if animations exist
        if (fbx.animations && fbx.animations.length > 0) {
          this.mixer = new T.AnimationMixer(fbx);
          const action = this.mixer.clipAction(fbx.animations[0]);
          action.play();
        }

        group.add(fbx);
      },
      (xhr) => {
        console.log((xhr.loaded / xhr.total * 100) + '% loaded');
      },
      (error) => {
        console.error('Error loading flying monkey:', error);
      }
    );

    // Position the group
    group.position.set(this.x, this.y, this.z);
  }

  stepWorld(delta, timeOfDay) {
    // Update animation
    if (this.mixer) {
      this.mixer.update(delta);
    }

    // Circular flying motion
    this.animationTime += delta * 0.001; // Slow animation
    this.angle += this.speed * delta * 0.001;

    const x = this.x + Math.cos(this.angle) * this.radius;
    const z = this.z + Math.sin(this.angle) * this.radius;
    const y = this.y + Math.sin(this.animationTime * 2) * 0.5; // Bobbing motion

    this.group.position.set(x, y, z);
    
    // Face forward in flight direction
    if (this.model) {
      this.model.rotation.y = this.angle + Math.PI / 2;
    }
  }
}