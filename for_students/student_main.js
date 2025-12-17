/*jshint esversion: 6 */
// @ts-check

// Claude AI was used throughout this project for debugging, optimization suggestions,
// and implementation assistance for various Three.js components and animations.

import { Castle } from "./castle.js";
import { YellowBrickRoad} from "./yellowBrickRoad.js";
import { EmeraldCityBalloon } from "./hotAirBalloon.js";
import * as T from "../libs/CS559-Three/build/three.module.js";
import { Glinda } from "./glinda.js";
import { ElphabaOnBroom } from "./elphaba.js";
import { RoseBush } from "./roses.js";
import { WickedTrain } from "./train.js";
import { EmeraldFountain } from "./fountain.js";
import { FlyingMonkey } from "./flying_monkey.js";
import { OzFlagBanner } from "./flag.js";
import { EmeraldCityTree } from "./forest.js";
import { EmeraldMountain } from "./mountain.js";
import { MagicCrystalBall } from "./crystal_ball.js";


export function main2(world) {
  // Skybox image source: https://www.deviantart.com/blortnik/art/Emerald-City-1225592173
  const loader = new T.TextureLoader();
  world.renderer.shadowMap.enabled = true;
  loader.load('./sunset.png', function(texture) {
    texture.mapping = T.EquirectangularReflectionMapping;
    texture.minFilter = T.LinearMipMapLinearFilter;
    texture.magFilter = T.LinearFilter;
    texture.anisotropy = world.renderer.capabilities.getMaxAnisotropy();
    texture.colorSpace = T.SRGBColorSpace;
    world.scene.background = texture;
  });

  const mountain = new EmeraldMountain({
    x: -16,
    y: 0,
    z: -16,
    scale: 0.7,
    height: 20,
    width: 25,
    rotation: Math.PI/4
  });
  world.add(mountain);
  mountain.highlighted = true;

  const tree2 = new EmeraldCityTree({
    x: 3,
    z: -15,
    scale: 1.1,
    height: 6.5,
    twist: 0.3
  });
  world.add(tree2);
  tree2.highlighted = true;

  const tree3 = new EmeraldCityTree({
    x: 14,
    z: -17,
    scale: 1.1,
    height: 11,
    twist: 0.3
  });
  world.add(tree3);

  const tree4 = new EmeraldCityTree({
    x: 10,
    z: -15,
    scale: 1.1,
    height: 10,
    twist: 0.8
  });
  world.add(tree4);

  const tree5 = new EmeraldCityTree({
    x: 15,
    z: -10,
    scale: 1.1,
    height: 8,
    twist: 0.5
  });
  world.add(tree5);

  const tree6 = new EmeraldCityTree({
    x: 0,
    z: -13,
    scale: 0.9,
    height: 5.5,
    twist: 0.4
  });
  world.add(tree6);

  const tree7 = new EmeraldCityTree({
    x: 6,
    z: -14,
    scale: 1.0,
    height: 7,
    twist: 0.35
  });
  world.add(tree7);

  const tree8 = new EmeraldCityTree({
    x: 12,
    z: -12,
    scale: 1.15,
    height: 9,
    twist: 0.6
  });
  world.add(tree8);

  const ozFlag = new OzFlagBanner({
    x: -5,
    y: 0,
    z: -8,
    scale: 1,
    height: 12,
    flagWidth: 6,
    flagHeight: 4
  });
  world.add(ozFlag);
  ozFlag.highlighted = true;

  let castle = new Castle({ x: -8, z: -8, scale: 1 });
  world.add(castle);
  castle.highlighted = true;

  const road = new YellowBrickRoad({
    x: -29,
    z: -9,
    length: 40,
    width: 5,
    rotation: Math.PI / 4,
    useShader: true
  });
  world.add(road);
  road.highlighted = true;

  const balloon1 = new EmeraldCityBalloon({
    x: -3,
    y: 5,
    z: 15,
    scale: 2,
    speed: world.speed
  });
  world.add(balloon1);
  balloon1.highlighted = true;

  const balloon2 = new EmeraldCityBalloon({
    x: 10,
    y: 8,
    z: 8,
    scale: 1.8,
    speed: world.speed * 0.9
  });
  world.add(balloon2);

  const balloon3 = new EmeraldCityBalloon({
    x: -12,
    y: 6.5,
    z: 18,
    scale: 2.2,
    speed: world.speed * 1.1
  });
  world.add(balloon3);

  if (!world.rideable) {
    world.rideable = [];
  }
  world.rideable.push(balloon1);

  let glinda = new Glinda({
    x: 8,
    z: -8,
    y: 4,
    scale: 2
  });
  world.add(glinda);
  glinda.highlighted = true;

  let elpheba = new ElphabaOnBroom({
    x: -5,
    z: 12,
    scale: 4
  });
  world.add(elpheba);
  elpheba.highlighted = true;

  const fountain = new EmeraldFountain({
    x: 0,
    y: .5,
    z: 0,
    scale: 1
  });
  world.add(fountain);
  fountain.highlighted = true;

  const roadAngle = Math.PI / 4;
  const startX = -5;
  const startZ = -5;
  const gardenLength = 28;
  const gardenWidth = 4;
  const density = 200;

  function createGarden(offsetSide) {
    for (let i = 0; i < density; i++) {
      const along = Math.random() * gardenLength;
      const side = offsetSide * (2 + Math.random() * gardenWidth);
      const gx = startX + along * Math.cos(roadAngle) - side * Math.sin(roadAngle);
      const gz = startZ + along * Math.sin(roadAngle) + side * Math.cos(roadAngle);

      const bush = new RoseBush({
        x: gx,
        z: gz,
        scale: 0.8 + Math.random() * 0.4,
      });
      world.add(bush);
    }
  }

  createGarden(-1.3);
  createGarden(1.3);

  // Rainbow arch
  // Claude AI assistance: Ring geometry implementation and rotation calculations
  {
    const rainbowGroup = new T.Group();

    const colors = [
      0xff0000,
      0xff7f00,
      0xffff00,
      0x00ff00,
      0x0000ff,
      0x4b0082,
      0x8b00ff
    ];

    colors.forEach((color, i) => {
      const innerR = 8.0 + i * 0.3;
      const outerR = innerR + 0.3;
      const ringGeo = new T.RingGeometry(innerR, outerR, 64, 1, Math.PI, Math.PI);
      const ringMat = new T.MeshBasicMaterial({
        color: color,
        side: T.DoubleSide,
        transparent: true,
        opacity: 0.8
      });
      const ring = new T.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      rainbowGroup.add(ring);
    });

    rainbowGroup.position.set(-15, 7, -15);
    rainbowGroup.rotation.z = Math.PI * 3/4;
    rainbowGroup.rotation.x = Math.PI/2;
    world.scene.add(rainbowGroup);
  }

  let train = new WickedTrain({ x: -10, y: 0, z: 11, scale: 1.5, speed: 1.5, pathLength: 40 });
  world.add(train);
  train.highlighted = true;

  const monkey1 = new FlyingMonkey({
    x: 5,
    y: 8,
    z: 5,
    scale: 0.013,
    speed: 0.8,
    radius: 6
  });
  world.add(monkey1);
  monkey1.highlighted = true;

  const monkey2 = new FlyingMonkey({
    x: -5,
    y: 6,
    z: -5,
    scale: 0.015,
    speed: 0.6,
    radius: 5
  });
  world.add(monkey2);

  const monkey3 = new FlyingMonkey({
    x: 0,
    y: 10,
    z: 10,
    scale: 0.01,
    speed: 0.7,
    radius: 7
  });
  world.add(monkey3);

  const crystalBall = new MagicCrystalBall({
    x: -15,
    y: -.2,
    z: 3,
    size: 3,
    rotation: Math.PI / 6,
    cameraX: 0,
    cameraY: 15,
    cameraZ: 5
  });
  world.add(crystalBall);
  crystalBall.highlighted = true;

  const originalRender = world.draw.bind(world);

  world.draw = function() {
    const renderer = world.renderer;
    const scene = world.scene;

    world.objects.forEach(obj => {
      if (obj instanceof MagicCrystalBall) {
        obj.renderToScreen(renderer, scene);
      }
    });

    originalRender();
  };
}