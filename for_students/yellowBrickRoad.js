/*jshint esversion: 6 */
// @ts-check
// Claude AI was used to assist with shader implementation and curve geometry generation

import * as T from "../libs/CS559-Three/build/three.module.js";
import { GrObject } from "../libs/CS559-Framework/GrObject.js";

let roadCount = 0;

export class YellowBrickRoad extends GrObject {
  constructor(params = {}) {
    let group = new T.Group();
    
    super(`YellowBrickRoad-${++roadCount}`, group);
    
    this.params = [];
    
    const x = params.x || 0;
    const y = params.y || 0.01;
    const z = params.z || 0;
    const length = params.length || 20;
    const width = params.width || 3;
    const useShader = params.useShader || false;
    
    let brickMaterial;
    
    if (useShader) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      
      ctx.fillStyle = '#D4A017';
      ctx.fillRect(0, 0, 512, 512);
      
      const brickWidth = 120;
      const brickHeight = 60;
      const mortarSize = 4;
      
      for (let row = 0; row < 10; row++) {
        const offset = (row % 2) * (brickWidth / 2);
        for (let col = 0; col < 6; col++) {
          const bx = col * (brickWidth + mortarSize) + offset;
          const by = row * (brickHeight + mortarSize);
          
          const gradient = ctx.createLinearGradient(bx, by, bx + brickWidth, by + brickHeight);
          gradient.addColorStop(0, '#FFD700');
          gradient.addColorStop(0.3, '#FFC800');
          gradient.addColorStop(0.7, '#E6B800');
          gradient.addColorStop(1, '#CC9900');
          
          ctx.fillStyle = gradient;
          ctx.fillRect(bx, by, brickWidth, brickHeight);
          
          ctx.strokeStyle = '#B8860B';
          ctx.lineWidth = 1;
          ctx.strokeRect(bx, by, brickWidth, brickHeight);
          
          ctx.strokeStyle = 'rgba(255, 223, 0, 0.3)';
          ctx.beginPath();
          ctx.moveTo(bx, by + brickHeight);
          ctx.lineTo(bx + brickWidth, by);
          ctx.stroke();
          
          if (Math.random() > 0.7) {
            ctx.fillStyle = 'rgba(204, 153, 0, 0.3)';
            const spotX = bx + Math.random() * brickWidth;
            const spotY = by + Math.random() * brickHeight;
            ctx.fillRect(spotX, spotY, Math.random() * 20, Math.random() * 20);
          }
        }
      }
      
      const texture = new T.CanvasTexture(canvas);
      texture.wrapS = T.RepeatWrapping;
      texture.wrapT = T.RepeatWrapping;
      texture.repeat.set(width / 2, length / 2);
      
      // Claude AI assisted with shader code
      const vertexShader = `
        varying vec2 vUv;
        
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        uniform float time;
        uniform sampler2D brickTexture;
        varying vec2 vUv;
        
        void main() {
          vec4 texColor = texture2D(brickTexture, vUv);
          
          float shimmer = sin(vUv.x * 10.0 - time * 3.0) * 0.5 + 0.5;
          shimmer *= sin(vUv.y * 8.0 + time * 2.0) * 0.5 + 0.5;
          shimmer = pow(shimmer, 4.0) * 0.3;
          
          float sparkle = sin(vUv.x * 30.0 - time * 5.0);
          sparkle *= sin(vUv.y * 25.0 + time * 3.0);
          sparkle = pow(max(sparkle, 0.0), 8.0) * 0.4;
          
          vec3 glowColor = vec3(1.0, 0.95, 0.3);
          vec3 finalColor = texColor.rgb + glowColor * (shimmer + sparkle);
          
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `;

      this.shaderMaterial = new T.ShaderMaterial({
        vertexShader: vertexShader,
        fragmentShader: fragmentShader,
        uniforms: {
          time: { value: 0.0 },
          brickTexture: { value: texture }
        }
      });
      
      brickMaterial = this.shaderMaterial;
    } else {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      
      ctx.fillStyle = '#D4A017';
      ctx.fillRect(0, 0, 512, 512);
      
      const brickWidth = 120;
      const brickHeight = 60;
      const mortarSize = 4;
      
      for (let row = 0; row < 10; row++) {
        const offset = (row % 2) * (brickWidth / 2);
        for (let col = 0; col < 6; col++) {
          const bx = col * (brickWidth + mortarSize) + offset;
          const by = row * (brickHeight + mortarSize);
          
          const gradient = ctx.createLinearGradient(bx, by, bx + brickWidth, by + brickHeight);
          gradient.addColorStop(0, '#FFD700');
          gradient.addColorStop(0.3, '#FFC800');
          gradient.addColorStop(0.7, '#E6B800');
          gradient.addColorStop(1, '#CC9900');
          
          ctx.fillStyle = gradient;
          ctx.fillRect(bx, by, brickWidth, brickHeight);
          
          ctx.strokeStyle = '#B8860B';
          ctx.lineWidth = 1;
          ctx.strokeRect(bx, by, brickWidth, brickHeight);
          
          ctx.strokeStyle = 'rgba(255, 223, 0, 0.3)';
          ctx.beginPath();
          ctx.moveTo(bx, by + brickHeight);
          ctx.lineTo(bx + brickWidth, by);
          ctx.stroke();
          
          if (Math.random() > 0.7) {
            ctx.fillStyle = 'rgba(204, 153, 0, 0.3)';
            const spotX = bx + Math.random() * brickWidth;
            const spotY = by + Math.random() * brickHeight;
            ctx.fillRect(spotX, spotY, Math.random() * 20, Math.random() * 20);
          }
        }
      }
      
      const texture = new T.CanvasTexture(canvas);
      texture.wrapS = T.RepeatWrapping;
      texture.wrapT = T.RepeatWrapping;
      texture.repeat.set(width / 2, length / 2);
      
      const normalCanvas = document.createElement('canvas');
      normalCanvas.width = 512;
      normalCanvas.height = 512;
      const nCtx = normalCanvas.getContext('2d');
      
      nCtx.fillStyle = '#8080FF';
      nCtx.fillRect(0, 0, 512, 512);
      
      for (let row = 0; row < 10; row++) {
        const offset = (row % 2) * (brickWidth / 2);
        for (let col = 0; col < 6; col++) {
          const bx = col * (brickWidth + mortarSize) + offset;
          const by = row * (brickHeight + mortarSize);
          
          nCtx.strokeStyle = '#A0A0FF';
          nCtx.lineWidth = 2;
          nCtx.strokeRect(bx, by, brickWidth, brickHeight);
          
          nCtx.strokeStyle = '#6060FF';
          nCtx.lineWidth = 1;
          nCtx.strokeRect(bx + 2, by + 2, brickWidth - 4, brickHeight - 4);
        }
      }
      
      const normalMap = new T.CanvasTexture(normalCanvas);
      normalMap.wrapS = T.RepeatWrapping;
      normalMap.wrapT = T.RepeatWrapping;
      normalMap.repeat.set(width / 2, length / 2);
      
      brickMaterial = new T.MeshStandardMaterial({
        map: texture,
        normalMap: normalMap,
        normalScale: new T.Vector2(0.5, 0.5),
        roughness: 0.8,
        metalness: 0.2,
        color: 0xFFD700
      });
    }
    
    // Claude AI assisted with curved surface geometry using CatmullRomCurve3
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(0, 0, 0),
      new T.Vector3(0, 0.3, length * 0.15),
      new T.Vector3(0, 0.5, length * 0.3),
      new T.Vector3(0, 0.2, length * 0.45),
      new T.Vector3(0, 0.4, length * 0.6),
      new T.Vector3(0, 0.1, length * 0.75),
      new T.Vector3(0, 0.15, length * 0.9),
      new T.Vector3(0, 0, length)
    ]);
    
    const segments = 80;
    const widthSegments = 20;
    const points = curve.getPoints(segments);
    
    const roadGeometry = new T.BufferGeometry();
    const vertices = [];
    const uvs = [];
    const indices = [];
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = curve.getPoint(t);
      
      const tangent = curve.getTangent(t);
      const normal = new T.Vector3(0, 1, 0);
      const binormal = new T.Vector3().crossVectors(normal, tangent).normalize();
      
      for (let j = 0; j <= widthSegments; j++) {
        const v = (j / widthSegments - 0.5) * width;
        
        const crown = 0.05 * (1 - Math.abs(v / (width / 2)));
        
        const vertex = new T.Vector3(
          point.x + binormal.x * v,
          point.y + crown,
          point.z + binormal.z * v
        );
        
        vertices.push(vertex.x, vertex.y, vertex.z);
        uvs.push(j / widthSegments, t);
      }
    }
    
    for (let i = 0; i < segments; i++) {
      for (let j = 0; j < widthSegments; j++) {
        const a = i * (widthSegments + 1) + j;
        const b = a + widthSegments + 1;
        const c = a + 1;
        const d = b + 1;
        
        indices.push(a, b, c);
        indices.push(c, b, d);
      }
    }
    
    roadGeometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    roadGeometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    roadGeometry.setIndex(indices);
    roadGeometry.computeVertexNormals();
    
    const road = new T.Mesh(roadGeometry, brickMaterial);
    road.receiveShadow = true;
    road.castShadow = true;
    
    group.add(road);
    
    const borderMaterial = new T.MeshStandardMaterial({
      color: 0xFFB700,
      roughness: 0.7,
      metalness: 0.3
    });
    
    const leftCurve = new T.CatmullRomCurve3(
      points.map(p => new T.Vector3(p.x - width / 2, p.y + 0.025, p.z))
    );
    const leftBorder = new T.Mesh(
      new T.TubeGeometry(leftCurve, segments, 0.05, 8, false),
      borderMaterial
    );
    group.add(leftBorder);
    
    const rightCurve = new T.CatmullRomCurve3(
      points.map(p => new T.Vector3(p.x + width / 2, p.y + 0.025, p.z))
    );
    const rightBorder = new T.Mesh(
      new T.TubeGeometry(rightCurve, segments, 0.05, 8, false),
      borderMaterial
    );
    group.add(rightBorder);

    group.rotation.y = params.rotation || 0;
    group.position.set(x + length / 2, y, z);
    
    this.group = group;
  }
  
  stepWorld(delta, timeOfDay) {
    if (this.shaderMaterial && this.shaderMaterial.uniforms.time) {
      this.shaderMaterial.uniforms.time.value = timeOfDay;
    }
  }
}