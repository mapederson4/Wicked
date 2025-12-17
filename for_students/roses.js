/*jshint esversion: 6 */
// @ts-check

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

export class RoseBush extends GrObject {
  constructor(params = {}) {
    const group = new T.Group();
    super("RoseBush", group);

    const stemMaterial = new T.MeshPhongMaterial({
      color: "#0b6623",
      shininess: 25,
      flatShading: true
    });

    const petalMaterial = new T.MeshPhongMaterial({
      color: "#b00020",
      emissive: "#400010",
      shininess: 100,
      side: T.DoubleSide
    });

    const leafMaterial = new T.MeshPhongMaterial({
      color: "#2e8b57",
      shininess: 10,
      flatShading: true
    });

    const stemCount = 4 + Math.floor(Math.random() * 2);
    for (let i = 0; i < stemCount; i++) {
      const stemHeight = 0.6 + Math.random() * 0.3; // taller stems
      const stem = new T.Mesh(
        new T.CylinderGeometry(0.03, 0.02, stemHeight, 10), // thicker stems
        stemMaterial
      );
      stem.position.set(
        (Math.random() - 0.5) * 0.4,
        stemHeight / 2,
        (Math.random() - 0.5) * 0.4
      );
      stem.rotation.x = (Math.random() - 0.5) * 0.3;
      stem.rotation.z = (Math.random() - 0.5) * 0.3;
      group.add(stem);

      const petalLayers = 3 + Math.floor(Math.random() * 2);
      for (let j = 0; j < petalLayers; j++) {
        const petal = new T.Mesh(
          new T.SphereGeometry(0.12 - j * 0.05, 18, 12, 0, Math.PI),
          petalMaterial
        );
        petal.scale.y = 0.5;
        petal.rotation.y = Math.random() * Math.PI * 2;
        petal.position.set(stem.position.x, stemHeight + j * 0.02, stem.position.z);
        group.add(petal);
      }

      const center = new T.Mesh(
        new T.SphereGeometry(0.05, 12, 12),
        new T.MeshPhongMaterial({ color: "#800000", shininess: 60 })
      );
      center.position.set(stem.position.x, stemHeight + 0.06, stem.position.z);
      group.add(center);
    }

    const leafCount = 6;
    for (let i = 0; i < leafCount; i++) {
      const leaf = new T.Mesh(
        new T.SphereGeometry(0.1, 15, 15),
        leafMaterial
      );
      leaf.scale.set(1.4, 0.25, 0.7);
      const radius = 0.2 + Math.random() * 0.25;
      const angle = Math.random() * Math.PI * 2;
      leaf.position.set(
        Math.cos(angle) * radius,
        0.2 + Math.random() * 0.25,
        Math.sin(angle) * radius
      );
      leaf.rotation.y = angle;
      group.add(leaf);
    }

    group.position.set(params.x || 0, params.y || 0, params.z || 0);
    const s = params.scale || 1.5;
    group.scale.set(s, s, s);
  }
}
