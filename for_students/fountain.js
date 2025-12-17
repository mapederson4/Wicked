/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";


export class EmeraldFountain extends GrObject {
  constructor(params = {}) {
    const group = new T.Group();
    super("OrnateFountain", group);

    const x = params.x || 0;
    const y = params.y || 0;
    const z = params.z || 0;
    const scale = params.scale || 1;

    const greenStone = new T.MeshStandardMaterial({
      color: 0x00aa55,
      roughness: 0.4,
      metalness: 0.2,
      emissive: 0x006633,
      emissiveIntensity: 0.2,
    });

    const darkGreen = new T.MeshStandardMaterial({
      color: 0x004d33,
      roughness: 0.3,
      metalness: 0.3
    });

    const brightGold = new T.MeshStandardMaterial({
      color: 0xffd700,
      roughness: 0.2,
      metalness: 0.8,
      emissive: 0xffaa00,
      emissiveIntensity: 0.2
    });

    const pinkAccent = new T.MeshStandardMaterial({
      color: 0xff77aa,
      roughness: 0.2,
      metalness: 0.5,
      emissive: 0xff55aa,
      emissiveIntensity: 0.3
    });

    const waterMat = new T.MeshStandardMaterial({
      color: 0x88ffe0,
      transparent: true,
      opacity: 0.6,
      metalness: 0.1,
      roughness: 0.1,
      emissive: 0x00ffbb,
      emissiveIntensity: 0.4
    });

    const gemMat = new T.MeshStandardMaterial({
      color: 0xff44aa,
      roughness: 0.1,
      metalness: 0.9,
      emissive: 0xff2288,
      emissiveIntensity: 0.6
    });

    const pillarGeo = new T.CylinderGeometry(0.08, 0.1, 0.4, 8);
    const gemGeo = new T.SphereGeometry(0.06, 8, 8);
    const trimGeo = new T.TorusGeometry(1, 0.04, 16, 32); // scaled per use
    const scallop = new T.SphereGeometry(0.08, 8, 8);
    const tileGeo = new T.CylinderGeometry(0.12, 0.12, 0.05, 6);
    const dropletGeo = new T.SphereGeometry(0.06, 8, 8);

    const baseHeight = 0.5;
    const baseRadius = 2.2;
    const baseTiers = [
      { r: baseRadius * 1.1, h: 0.15, y: 0 },
      { r: baseRadius, h: 0.2, y: 0.15 },
      { r: baseRadius * 0.85, h: 0.15, y: 0.35 }
    ];
    
    baseTiers.forEach(tier => {
      const tierMesh = new T.Mesh(
        new T.CylinderGeometry(tier.r, tier.r * 1.05, tier.h, 32),
        greenStone
      );
      tierMesh.position.y = tier.y + tier.h / 2;
      tierMesh.castShadow = true;
      group.add(tierMesh);
      
      const trim = new T.Mesh(trimGeo, brightGold);
      trim.scale.setScalar(tier.r * 0.98);
      trim.rotation.x = Math.PI / 2;
      trim.position.y = tier.y + tier.h;
      group.add(trim);
    });

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const pillar = new T.Mesh(pillarGeo, darkGreen);
      pillar.position.set(
        Math.cos(angle) * baseRadius * 0.9,
        0.2,
        Math.sin(angle) * baseRadius * 0.9
      );
      group.add(pillar);
      
      // Gem on each pillar
      const gem = new T.Mesh(gemGeo, gemMat);
      gem.position.copy(pillar.position);
      gem.position.y = 0.45;
      group.add(gem);
    }

    const columnHeight = 3.5;
    
    for (let seg = 0; seg < 7; seg++) {
      const segHeight = columnHeight / 7;
      const radius = 0.3 - seg * 0.02;
      const column = new T.Mesh(
        new T.CylinderGeometry(radius, radius + 0.05, segHeight, 16),
        seg % 2 === 0 ? darkGreen : greenStone
      );
      column.position.y = baseHeight + seg * segHeight + segHeight / 2;
      column.rotation.y = seg * 0.3;
      column.castShadow = true;
      group.add(column);
    }

    for (let i = 0; i < 12; i++) {
      const band = new T.Mesh(
        new T.TorusGeometry(0.32 + (i % 3) * 0.03, 0.025, 12, 24),
        i % 2 === 0 ? pinkAccent : brightGold
      );
      band.rotation.x = Math.PI / 2;
      band.position.y = baseHeight + i * 0.3;
      group.add(band);
    }

    const figureGeo = new T.SphereGeometry(0.15, 8, 8);
    const armGeo = new T.CylinderGeometry(0.03, 0.03, 0.3, 8);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const figureY = baseHeight + columnHeight * 0.3 + i * 0.4;
      
      const figure = new T.Mesh(figureGeo, pinkAccent);
      figure.position.set(
        Math.cos(angle) * 0.45,
        figureY,
        Math.sin(angle) * 0.45
      );
      figure.scale.set(1, 1.5, 0.8);
      group.add(figure);
      
      const arm = new T.Mesh(armGeo, brightGold);
      arm.position.copy(figure.position);
      arm.position.y += 0.1;
      arm.rotation.z = Math.PI / 3 * (i % 2 === 0 ? 1 : -1);
      group.add(arm);
    }

    const basinY = baseHeight + columnHeight;
    const basinRadius = 0.8;
    const basinHeight = 0.4;
    
    const basin = new T.Mesh(
      new T.CylinderGeometry(basinRadius, basinRadius * 0.6, basinHeight, 32),
      greenStone
    );
    basin.position.y = basinY + basinHeight / 2;
    basin.castShadow = true;
    group.add(basin);

    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const scallop_mesh = new T.Mesh(scallop, brightGold);
      scallop_mesh.position.set(
        Math.cos(angle) * basinRadius * 1.1,
        basinY + basinHeight,
        Math.sin(angle) * basinRadius * 1.1
      );
      scallop_mesh.scale.set(1, 0.5, 1);
      group.add(scallop_mesh);
    }

    // Decorative creatures/spouts
    const creatureGeo = new T.SphereGeometry(0.12, 8, 8);
    const spoutGeo = new T.CylinderGeometry(0.03, 0.02, 0.15, 8);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const creature = new T.Mesh(creatureGeo, pinkAccent);
      creature.position.set(
        Math.cos(angle) * basinRadius * 0.9,
        basinY + basinHeight * 0.7,
        Math.sin(angle) * basinRadius * 0.9
      );
      creature.scale.set(0.8, 1.2, 0.8);
      group.add(creature);
      
      const spout = new T.Mesh(spoutGeo, brightGold);
      spout.position.copy(creature.position);
      spout.rotation.x = Math.PI / 2;
      spout.rotation.y = angle;
      group.add(spout);
    }

    // Central crown piece
    const crownBase = new T.Mesh(
      new T.CylinderGeometry(0.2, 0.25, 0.3, 8),
      darkGreen
    );
    crownBase.position.y = basinY + basinHeight + 0.15;
    group.add(crownBase);

    const spikeGeo = new T.CylinderGeometry(0.02, 0.05, 0.4, 8);
    const spikeGemGeo = new T.SphereGeometry(0.04, 8, 8);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const spike = new T.Mesh(spikeGeo, brightGold);
      spike.position.set(
        Math.cos(angle) * 0.15,
        basinY + basinHeight + 0.35,
        Math.sin(angle) * 0.15
      );
      spike.rotation.z = -Math.PI / 6;
      spike.rotation.y = angle;
      group.add(spike);
      
      const spikeGem = new T.Mesh(spikeGemGeo, gemMat);
      spikeGem.position.copy(spike.position);
      spikeGem.position.y += 0.25;
      spikeGem.position.x += Math.cos(angle) * 0.15;
      spikeGem.position.z += Math.sin(angle) * 0.15;
      group.add(spikeGem);
    }

    const centerGem = new T.Mesh(
      new T.SphereGeometry(0.12, 16, 16),
      gemMat
    );
    centerGem.position.y = basinY + basinHeight + 0.6;
    group.add(centerGem);
    this.centerGem = centerGem;

    this.waterDroplets = [];
    this.waterArcs = [];
    this.cascadeWater = [];
    
    const jetCount = 20;
    for (let i = 0; i < jetCount; i++) {
      const droplet = new T.Mesh(dropletGeo, waterMat);
      const startY = basinY + basinHeight + 0.1;
      droplet.position.set(0, startY - i * 0.08, 0);
      droplet.userData.startY = startY;
      droplet.userData.phase = i * 0.3;
      group.add(droplet);
      this.waterDroplets.push(droplet);
    }

    for (let j = 0; j < 4; j++) {
      const angle = (j / 4) * Math.PI * 2;
      const arcGroup = [];
      
      for (let i = 0; i < 12; i++) {
        const drop = new T.Mesh(dropletGeo, waterMat);
        drop.userData.arcAngle = angle;
        drop.userData.arcIndex = i;
        drop.userData.arcPhase = j * 0.5;
        group.add(drop);
        arcGroup.push(drop);
      }
      this.waterArcs.push(arcGroup);
    }

    // Cascading water sheets CLAUDE AI ASSISTANCE following
    // code snippet:
    const cascadeGeo = new T.PlaneGeometry(0.25, 1.2);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const cascade = new T.Mesh(cascadeGeo, waterMat);
      cascade.position.set(
        Math.cos(angle) * basinRadius * 0.95,
        basinY + basinHeight / 2,
        Math.sin(angle) * basinRadius * 0.95
      );
      cascade.rotation.y = angle + Math.PI / 2;
      cascade.userData.angle = angle;
      group.add(cascade);
      this.cascadeWater.push(cascade);
    }

    // Mist particles
    this.mistParticles = [];
    const mistGeo = new T.SphereGeometry(0.03, 6, 6);
    for (let i = 0; i < 20; i++) {
      const mist = new T.Mesh(mistGeo, waterMat);
      mist.material.opacity = 0.3;
      mist.userData.radius = 1 + Math.random() * 0.8;
      mist.userData.speed = 0.5 + Math.random() * 0.5;
      mist.userData.angle = Math.random() * Math.PI * 2;
      mist.userData.heightOffset = Math.random() * 2.5;
      group.add(mist);
      this.mistParticles.push(mist);
    }
    
    // Splash rings
    this.splashRings = [];
    const ringGeo = new T.TorusGeometry(1, 0.04, 8, 16);
    for (let i = 0; i < 4; i++) {
      const ring = new T.Mesh(ringGeo, waterMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = basinY + basinHeight / 2;
      ring.scale.setScalar(0.5 + i * 0.3);
      ring.userData.baseRadius = 0.5 + i * 0.3;
      ring.userData.phase = i * 0.7;
      group.add(ring);
      this.splashRings.push(ring);
    }

    const poolRadius = 2.5;
    
    const poolLevels = [
      { r: poolRadius, h: 0.15, y: 0 },
      { r: poolRadius * 0.8, h: 0.15, y: 0.15 }
    ];
    
    poolLevels.forEach((level, idx) => {
      const pool = new T.Mesh(
        new T.CylinderGeometry(level.r, level.r * 1.05, level.h, 32),
        idx === 0 ? darkGreen : greenStone
      );
      pool.position.y = level.y + level.h / 2;
      pool.receiveShadow = true;
      group.add(pool);
      
      const edge = new T.Mesh(trimGeo, brightGold);
      edge.scale.setScalar(level.r * 1.02);
      edge.rotation.x = Math.PI / 2;
      edge.position.y = level.y + level.h;
      group.add(edge);
    });

    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const radius = poolRadius * 0.6;
      const tile = new T.Mesh(
        tileGeo,
        i % 3 === 0 ? pinkAccent : brightGold
      );
      tile.position.set(
        Math.cos(angle) * radius,
        0.08,
        Math.sin(angle) * radius
      );
      tile.rotation.y = angle;
      group.add(tile);
    }

    const gemLight = new T.PointLight(0xff88cc, 2, 8);
    gemLight.position.y = basinY + basinHeight + 0.6;
    gemLight.castShadow = true;
    group.add(gemLight);
    this.gemLight = gemLight;

    // Base accent lights
    for (let i = 0; i < 2; i++) {
      const angle = (i / 2) * Math.PI * 2;
      const light = new T.PointLight(0x00ffaa, 0.8, 4);
      light.position.set(
        Math.cos(angle) * baseRadius * 0.9,
        0.3,
        Math.sin(angle) * baseRadius * 0.9
      );
      group.add(light);
    }

    const waterLight = new T.PointLight(0x88fff0, 1.5, 6);
    waterLight.position.y = basinY + basinHeight * 0.5;
    group.add(waterLight);
    this.waterLight = waterLight;

    group.position.set(x, y, z);
    group.scale.set(scale, scale, scale);

    this.group = group;
    this.animationTime = 0;
    this.basinY = basinY;
  }

  stepWorld(delta, timeOfDay) {
    this.animationTime += delta * 0.001;
    const t = this.animationTime;

    // Animate jet -- claude AI assistance, for accurate animations here
    const sinT4 = Math.sin(t * 4);
    this.waterDroplets.forEach((d, i) => {
      const phase = t * 4 + d.userData.phase;
      const height = Math.sin(phase) * 0.6;
      d.position.y = d.userData.startY + height - i * 0.04;
      d.material.opacity = 0.6 + 0.3 * sinT4;
    });

    // Animate arcing water from spouts
    this.waterArcs.forEach((arc) => {
      const arcLength = arc.length;
      arc.forEach((drop, i) => {
        const angle = drop.userData.arcAngle;
        const phase = t * 2 + drop.userData.arcPhase + i * 0.1;
        const progress = i / arcLength;
        
        const dist = progress * 1.2;
        const height = 4 - Math.pow(progress - 0.5, 2) * 8;
        
        drop.position.set(
          Math.cos(angle) * (0.8 + dist),
          this.basinY + height - 2,
          Math.sin(angle) * (0.8 + dist)
        );
        drop.material.opacity = 0.7 * (1 - progress * 0.5) * Math.max(0.3, Math.sin(phase));
      });
    });

    // Animate cascading water sheets
    this.cascadeWater.forEach((cascade) => {
      const wave = Math.sin(t * 3 + cascade.userData.angle * 2) * 0.1;
      cascade.material.opacity = 0.5 + wave;
    });

    // Animate mist particles
    const sinT2 = Math.sin(t * 2);
    this.mistParticles.forEach((mist, i) => {
      mist.userData.angle += delta * 0.001 * mist.userData.speed;
      mist.position.set(
        Math.cos(mist.userData.angle) * mist.userData.radius,
        1 + mist.userData.heightOffset + sinT2 * 0.4,
        Math.sin(mist.userData.angle) * mist.userData.radius
      );
    });

    // Animate splash rings
    const sinT2_2 = Math.sin(t * 2);
    this.splashRings.forEach((ring, i) => {
      const wave = Math.sin(t * 2 + ring.userData.phase);
      const scale = ring.userData.baseRadius * (1 + wave * 0.3);
      ring.scale.setScalar(scale);
      ring.material.opacity = 0.3 + wave * 0.2;
      
      const fall = (wave + 1) * 0.2;
      ring.position.y = this.basinY + 0.2 - fall;
      
      if (ring.position.y < 0.3) {
        ring.position.y = this.basinY + 0.2;
      }
    });

    this.gemLight.intensity = 2 + sinT2_2 * 0.8;
    this.waterLight.intensity = 1.5 + Math.sin(t * 3) * 0.5;
    
    this.centerGem.rotation.y += delta * 0.0005;
    this.centerGem.scale.setScalar(1 + Math.sin(t * 4) * 0.1);
  }
}