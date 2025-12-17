/*jshint esversion: 6 */
// @ts-check
// Claude AI was used to assist with detailed Victorian train modeling and particle system implementation

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";


export class WickedTrain extends GrObject {
  constructor(params = {}) {
    let trainGroup = new T.Group();
    super("WickedTrain", trainGroup);

    let x = params.x || 0;
    let y = params.y || 0;
    let z = params.z || 0;
    let scale = params.scale || 1;

    const emeraldGreen = new T.MeshPhongMaterial({ 
      color: "#0a5f38", 
      shininess: 100, 
      specular: 0x88ff88 
    });
    const darkEmerald = new T.MeshPhongMaterial({ 
      color: "#064d2e", 
      shininess: 90 
    });
    const gold = new T.MeshPhongMaterial({ 
      color: "#FFD700", 
      shininess: 120, 
      specular: 0xffffaa 
    });
    const brass = new T.MeshPhongMaterial({ 
      color: "#b8860b", 
      shininess: 80 
    });
    const darkMetal = new T.MeshPhongMaterial({ 
      color: "#1a1a1a", 
      shininess: 60 
    });
    const glassGreen = new T.MeshPhongMaterial({ 
      color: "#00ff88", 
      transparent: true, 
      opacity: 0.7, 
      shininess: 100 
    });

    let engine = new T.Group();
    trainGroup.add(engine);

    let boilerFront = new T.Mesh(
      new T.CylinderGeometry(0.6, 0.55, 1.2, 32), 
      emeraldGreen
    );
    boilerFront.rotation.z = Math.PI / 2;
    boilerFront.position.set(1.8, 0.8, 0);
    boilerFront.castShadow = true;
    engine.add(boilerFront);

    let boilerMain = new T.Mesh(
      new T.CylinderGeometry(0.65, 0.65, 2.5, 32), 
      emeraldGreen
    );
    boilerMain.rotation.z = Math.PI / 2;
    boilerMain.position.set(0.2, 0.8, 0);
    boilerMain.castShadow = true;
    engine.add(boilerMain);

    for (let i = 0; i < 5; i++) {
      let band = new T.Mesh(
        new T.TorusGeometry(0.67, 0.04, 16, 32),
        gold
      );
      band.rotation.y = Math.PI / 2;
      band.position.set(-0.8 + i * 0.5, 0.8, 0);
      band.castShadow = true;
      engine.add(band);
    }

    let firebox = new T.Mesh(
      new T.BoxGeometry(1.2, 1.4, 1.6),
      darkEmerald
    );
    firebox.position.set(-2.2, 0.9, 0);
    firebox.castShadow = true;
    engine.add(firebox);

    let cabRoofGeom = new T.ConeGeometry(1.0, 0.6, 4);
    let cabRoof = new T.Mesh(cabRoofGeom, gold);
    cabRoof.rotation.y = Math.PI / 4;
    cabRoof.position.set(-2.2, 2.0, 0);
    cabRoof.castShadow = true;
    engine.add(cabRoof);

    for (let side = -1; side <= 1; side += 2) {
      let frameGroup = new T.Group();
      
      let windowFrame = new T.Mesh(
        new T.BoxGeometry(0.7, 0.8, 0.08),
        gold
      );
      windowFrame.position.set(-2.2, 1.2, side * 0.82);
      engine.add(windowFrame);

      let windowPane = new T.Mesh(
        new T.BoxGeometry(0.6, 0.7, 0.05),
        glassGreen
      );
      windowPane.position.set(-2.2, 1.2, side * 0.84);
      engine.add(windowPane);

      let dividerH = new T.Mesh(
        new T.BoxGeometry(0.6, 0.02, 0.06),
        brass
      );
      dividerH.position.set(-2.2, 1.2, side * 0.84);
      engine.add(dividerH);

      let dividerV = new T.Mesh(
        new T.BoxGeometry(0.02, 0.7, 0.06),
        brass
      );
      dividerV.position.set(-2.2, 1.2, side * 0.84);
      engine.add(dividerV);
    }

    let stackBase = new T.Mesh(
      new T.CylinderGeometry(0.25, 0.3, 0.3, 32),
      brass
    );
    stackBase.position.set(1.5, 1.45, 0);
    stackBase.castShadow = true;
    engine.add(stackBase);

    let stackMain = new T.Mesh(
      new T.CylinderGeometry(0.18, 0.22, 1.2, 32),
      darkMetal
    );
    stackMain.position.set(1.5, 2.2, 0);
    stackMain.castShadow = true;
    engine.add(stackMain);

    let stackTop = new T.Mesh(
      new T.CylinderGeometry(0.24, 0.18, 0.25, 32),
      gold
    );
    stackTop.position.set(1.5, 2.95, 0);
    stackTop.castShadow = true;
    engine.add(stackTop);

    let domeBase = new T.Mesh(
      new T.CylinderGeometry(0.35, 0.4, 0.2, 32),
      gold
    );
    domeBase.position.set(0.5, 1.45, 0);
    engine.add(domeBase);

    let dome = new T.Mesh(
      new T.SphereGeometry(0.38, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      emeraldGreen
    );
    dome.position.set(0.5, 1.55, 0);
    dome.castShadow = true;
    engine.add(dome);

    let domeTop = new T.Mesh(
      new T.CylinderGeometry(0.08, 0.12, 0.3, 16),
      gold
    );
    domeTop.position.set(0.5, 1.95, 0);
    engine.add(domeTop);

    let cowcatcherGroup = new T.Group();
    let cowcatcherLeft = new T.Mesh(
      new T.BoxGeometry(0.6, 0.15, 0.08),
      brass
    );
    cowcatcherLeft.rotation.y = -Math.PI / 6;
    cowcatcherLeft.position.set(2.6, 0.25, -0.5);
    cowcatcherGroup.add(cowcatcherLeft);

    let cowcatcherRight = new T.Mesh(
      new T.BoxGeometry(0.6, 0.15, 0.08),
      brass
    );
    cowcatcherRight.rotation.y = Math.PI / 6;
    cowcatcherRight.position.set(2.6, 0.25, 0.5);
    cowcatcherGroup.add(cowcatcherRight);

    for (let i = 0; i < 3; i++) {
      let support = new T.Mesh(
        new T.CylinderGeometry(0.03, 0.03, 0.4, 8),
        brass
      );
      support.position.set(2.4 - i * 0.2, 0.3, 0);
      cowcatcherGroup.add(support);
    }
    engine.add(cowcatcherGroup);

    let lampHousing = new T.Mesh(
      new T.CylinderGeometry(0.22, 0.25, 0.35, 32),
      gold
    );
    lampHousing.rotation.z = Math.PI / 2;
    lampHousing.position.set(2.5, 0.9, 0);
    engine.add(lampHousing);

    let lampGlass = new T.Mesh(
      new T.CylinderGeometry(0.18, 0.18, 0.05, 32),
      new T.MeshPhongMaterial({ 
        color: "#ffffcc", 
        emissive: "#ffff88", 
        transparent: true, 
        opacity: 0.9 
      })
    );
    lampGlass.rotation.z = Math.PI / 2;
    lampGlass.position.set(2.65, 0.9, 0);
    engine.add(lampGlass);

    this.sideRods = [];
    for (let side = -1; side <= 1; side += 2) {
      let rod = new T.Mesh(
        new T.BoxGeometry(2.0, 0.06, 0.08),
        brass
      );
      rod.position.set(0.5, 0.35, side * 0.75);
      rod.castShadow = true;
      engine.add(rod);
      this.sideRods.push(rod);

      let connectRod = new T.Mesh(
        new T.BoxGeometry(1.2, 0.05, 0.06),
        darkMetal
      );
      connectRod.position.set(0.8, 0.35, side * 0.75);
      engine.add(connectRod);
      this.sideRods.push(connectRod);
    }

    this.wheels = [];
    let wheelPositions = [1.5, 0.0, -1.5];
    
    for (let pos of wheelPositions) {
      for (let side = -1; side <= 1; side += 2) {
        let wheelGroup = new T.Group();
        
        let wheel = new T.Mesh(
          new T.CylinderGeometry(0.45, 0.45, 0.15, 32),
          darkMetal
        );
        wheel.rotation.x = Math.PI / 2;
        wheelGroup.add(wheel);

        let rim = new T.Mesh(
          new T.TorusGeometry(0.45, 0.05, 16, 32),
          brass
        );
        rim.rotation.y = Math.PI / 2;
        wheelGroup.add(rim);

        for (let i = 0; i < 8; i++) {
          let spoke = new T.Mesh(
            new T.BoxGeometry(0.7, 0.04, 0.06),
            brass
          );
          spoke.rotation.z = (i * Math.PI) / 4;
          wheelGroup.add(spoke);
        }

        let hub = new T.Mesh(
          new T.CylinderGeometry(0.12, 0.12, 0.18, 16),
          gold
        );
        hub.rotation.x = Math.PI / 2;
        wheelGroup.add(hub);

        wheelGroup.position.set(pos, 0.45, side * 0.85);
        engine.add(wheelGroup);
        this.wheels.push(wheelGroup);
      }
    }

    let carriage = new T.Group();
    
    let carriageBase = new T.Mesh(
      new T.BoxGeometry(4.5, 1.2, 2.0),
      emeraldGreen
    );
    carriageBase.position.set(0, 0.9, 0);
    carriageBase.castShadow = true;
    carriageBase.receiveShadow = true;
    carriage.add(carriageBase);

    let roofCurve1 = new T.Mesh(
      new T.CylinderGeometry(1.05, 1.05, 4.5, 32, 1, false, 0, Math.PI),
      darkEmerald
    );
    roofCurve1.rotation.z = Math.PI / 2;
    roofCurve1.position.set(0, 1.85, 0);
    roofCurve1.castShadow = true;
    carriage.add(roofCurve1);

    let roofTrim = new T.Mesh(
      new T.BoxGeometry(4.6, 0.1, 0.1),
      gold
    );
    roofTrim.position.set(0, 1.5, -1.05);
    carriage.add(roofTrim);
    
    let roofTrim2 = roofTrim.clone();
    roofTrim2.position.z = 1.05;
    carriage.add(roofTrim2);

    for (let i = 0; i < 6; i++) {
      let xPos = -2.0 + i * 0.8;
      
      for (let side = -1; side <= 1; side += 2) {
        let frameOuter = new T.Mesh(
          new T.BoxGeometry(0.65, 0.95, 0.08),
          gold
        );
        frameOuter.position.set(xPos, 1.1, side * 1.02);
        carriage.add(frameOuter);

        let pane = new T.Mesh(
          new T.BoxGeometry(0.55, 0.85, 0.05),
          glassGreen
        );
        pane.position.set(xPos, 1.1, side * 1.04);
        carriage.add(pane);

        let archTop = new T.Mesh(
          new T.CylinderGeometry(0.275, 0.275, 0.08, 32, 1, false, 0, Math.PI),
          gold
        );
        archTop.rotation.z = Math.PI / 2;
        archTop.rotation.y = Math.PI / 2;
        archTop.position.set(xPos, 1.525, side * 1.02);
        carriage.add(archTop);

        let divider1 = new T.Mesh(
          new T.BoxGeometry(0.55, 0.025, 0.06),
          brass
        );
        divider1.position.set(xPos, 1.1, side * 1.04);
        carriage.add(divider1);

        let divider2 = new T.Mesh(
          new T.BoxGeometry(0.025, 0.85, 0.06),
          brass
        );
        divider2.position.set(xPos, 1.1, side * 1.04);
        carriage.add(divider2);
      }
    }

    let door = new T.Mesh(
      new T.BoxGeometry(0.1, 1.3, 1.2),
      darkEmerald
    );
    door.position.set(2.25, 0.95, 0);
    carriage.add(door);

    let doorFrame = new T.Mesh(
      new T.BoxGeometry(0.12, 1.35, 1.25),
      gold
    );
    doorFrame.position.set(2.26, 0.95, 0);
    carriage.add(doorFrame);

    let doorWindow = new T.Mesh(
      new T.BoxGeometry(0.08, 0.6, 0.4),
      glassGreen
    );
    doorWindow.position.set(2.27, 1.2, 0);
    carriage.add(doorWindow);

    let undercarriage = new T.Mesh(
      new T.BoxGeometry(4.3, 0.2, 1.6),
      darkMetal
    );
    undercarriage.position.set(0, 0.2, 0);
    carriage.add(undercarriage);

    for (let i = -1; i <= 1; i += 2) {
      for (let j = -1; j <= 1; j += 2) {
        let post = new T.Mesh(
          new T.CylinderGeometry(0.06, 0.08, 1.6, 8),
          gold
        );
        post.position.set(i * 2.15, 1.1, j * 0.95);
        carriage.add(post);
      }
    }

    let carriageWheelPositions = [-1.5, 1.5];
    for (let pos of carriageWheelPositions) {
      for (let side = -1; side <= 1; side += 2) {
        let wheel = new T.Mesh(
          new T.CylinderGeometry(0.3, 0.3, 0.12, 32),
          darkMetal
        );
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(pos, 0.3, side * 0.85);
        wheel.castShadow = true;
        carriage.add(wheel);
        this.wheels.push(wheel);

        for (let i = 0; i < 6; i++) {
          let spoke = new T.Mesh(
            new T.BoxGeometry(0.5, 0.03, 0.05),
            brass
          );
          spoke.rotation.z = (i * Math.PI) / 3;
          spoke.position.set(pos, 0.3, side * 0.85);
          carriage.add(spoke);
        }
      }
    }

    for (let i = -1; i <= 1; i++) {
      let vent = new T.Mesh(
        new T.CylinderGeometry(0.12, 0.15, 0.25, 8),
        gold
      );
      vent.position.set(i * 1.2, 2.15, 0);
      carriage.add(vent);

      let ventTop = new T.Mesh(
        new T.ConeGeometry(0.15, 0.15, 8),
        brass
      );
      ventTop.position.set(i * 1.2, 2.35, 0);
      carriage.add(ventTop);
    }

    carriage.position.x = -6.5;
    trainGroup.add(carriage);
    this.carriages = [carriage];

    this.lights = [];
    
    let headlight = new T.SpotLight(0xffff88, 1.5, 20, Math.PI / 6, 0.5);
    headlight.position.set(2.7, 0.9, 0);
    headlight.target.position.set(10, 0, 0);
    headlight.castShadow = true;
    engine.add(headlight);
    engine.add(headlight.target);
    this.lights.push(headlight);

    for (let i = 0; i < 3; i++) {
      let light = new T.PointLight(0x00ffaa, 0.6, 6);
      light.position.set(-1.5 + i * 1.5, 1.2, 0);
      carriage.add(light);
      this.lights.push(light);
    }

    // Claude AI assisted with smoke particle system
    this.smokeParticles = [];
    let smokeMaterial = new T.MeshPhongMaterial({ 
      color: "#d0d0d0", 
      transparent: true, 
      opacity: 0.4 
    });
    
    for (let i = 0; i < 20; i++) {
      let smokeSize = 0.15 + Math.random() * 0.2;
      let smoke = new T.Mesh(
        new T.SphereGeometry(smokeSize, 8, 8),
        smokeMaterial.clone()
      );
      smoke.position.set(
        1.5,
        3.0 + i * 0.15,
        0
      );
      smoke.userData.offset = Math.random() * Math.PI * 2;
      smoke.userData.speed = .01 + Math.random() * 0.15;
      smoke.userData.driftX = (Math.random() - 0.5) * 0.15;
      smoke.userData.driftZ = (Math.random() - 0.5) * 0.15;
      smoke.userData.initialY = 3.0 + i * 0.15;
      engine.add(smoke);
      this.smokeParticles.push(smoke);
    }

    this.steamJets = [];
    for (let i = 0; i < 6; i++) {
      let steam = new T.Mesh(
        new T.SphereGeometry(0.08, 8, 8),
        new T.MeshPhongMaterial({ 
          color: "#ffffff", 
          transparent: true, 
          opacity: 0.5 
        })
      );
      steam.position.set(0.5 + Math.random() * 0.5, 0.6, Math.random() * 0.4 - 0.2);
      steam.userData.life = Math.random();
      engine.add(steam);
      this.steamJets.push(steam);
    }

    trainGroup.position.set(x, y, z);
    trainGroup.scale.set(scale, scale, scale);

    this.trainGroup = trainGroup;
    this.engine = engine;
    this.speed = params.speed/500;
    this.pathLength = params.pathLength/1.3;
    this.startX = x;
    this.animationTime = 0;
  }

  stepWorld(delta, timeOfDay) {
    this.animationTime += delta * 0.001;

    let wheelRotation = (this.speed * delta * 0.5);
    this.wheels.forEach(wheel => {
      wheel.rotation.z -= wheelRotation;
    });

    this.sideRods.forEach((rod, i) => {
      let offset = i * Math.PI;
      rod.position.y = 0.35 + Math.sin(this.animationTime * 1.5 + offset) * 0.08;
    });

    this.smokeParticles.forEach((smoke, i) => {
      smoke.position.y += smoke.userData.speed * delta * 0.008;
      smoke.position.x += smoke.userData.driftX * delta * 0.0002;
      smoke.position.z += smoke.userData.driftZ * delta * 0.0002;
      
      let swirl = Math.sin(this.animationTime * 0.5 + smoke.userData.offset) * delta * 0.0001;
      smoke.position.x += swirl;
      smoke.position.z += Math.cos(this.animationTime * 0.5 + smoke.userData.offset) * delta * 0.0001;
      
      if (smoke.position.y > 6) {
        smoke.position.y = smoke.userData.initialY;
        smoke.position.x = 1.5;
        smoke.position.z = 0;
      }
      
      let heightFactor = (smoke.position.y - 3.0) / 3.0;
      smoke.material.opacity = 0.4 * (1 - heightFactor * heightFactor);
      smoke.scale.setScalar(1 + heightFactor * 1.2);
    });

    this.steamJets.forEach((steam, i) => {
      steam.userData.life += delta * 0.005;
      if (steam.userData.life > 1) {
        steam.userData.life = 0;
        steam.position.set(0.5 + Math.random() * 0.5, 0.6, Math.random() * 0.4 - 0.2);
      }
      steam.position.y += delta * 0.003;
      steam.material.opacity = 0.5 * (1 - steam.userData.life);
      steam.scale.setScalar(0.5 + steam.userData.life * 0.5);
    });

    this.lights.forEach((light, i) => {
      if (i > 0) {
        light.intensity = 0.5 + 0.15 * Math.sin(this.animationTime * 2 + i * 2);
      }
    });

    this.trainGroup.position.x += this.speed * delta;
    if (this.trainGroup.position.x > this.startX + this.pathLength) {
      this.trainGroup.position.x = this.startX;
    }
  }
}