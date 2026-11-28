
import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createWorld(container) {
  const scene = new THREE.Scene();

  scene.background = new THREE.Color(0x87b9d8);
  scene.fog = new THREE.Fog(0x87b9d8, 100, 550);

  const camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  const renderer = new THREE.WebGLRenderer({
    antialias: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  container.appendChild(renderer.domElement);

  const clock = new THREE.Clock();

  // Освещение
  const ambient = new THREE.HemisphereLight(
    0xffffff,
    0x58616b,
    2
  );

  scene.add(ambient);

  const sun = new THREE.DirectionalLight(
    0xffffff,
    2.5
  );

  sun.position.set(100, 150, 80);
  sun.castShadow = true;
  scene.add(sun);

  // Земля
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(1000, 1000),
    new THREE.MeshStandardMaterial({
      color: 0xc3b28e,
      roughness: 1
    })
  );

  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Материалы
  const roadMaterial = new THREE.MeshStandardMaterial({
    color: 0x292d34
  });

  const buildingMaterial = new THREE.MeshStandardMaterial({
    color: 0xb9c2ca,
    roughness: 0.8
  });

  // Дороги
  function createRoad(x, z, width, length, rotation = 0) {
    const road = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.12, length),
      roadMaterial
    );

    road.position.set(x, 0.06, z);
    road.rotation.y = rotation;
    scene.add(road);
  }

  createRoad(0, 0, 30, 800);
  createRoad(0, 0, 800, 30, Math.PI / 2);
  createRoad(100, 100, 25, 500);
  createRoad(-120, -100, 25, 500);
  createRoad(0, 200, 600, 25, Math.PI / 2);

  // Здания
  function createBuilding(x, z, w, h, d) {
    const building = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      buildingMaterial
    );

    building.position.set(x, h / 2, z);
    building.castShadow = true;
    building.receiveShadow = true;

    scene.add(building);

    return building;
  }

  // Городские кварталы
  for (let x = -250; x <= 250; x += 65) {
    for (let z = -250; z <= 250; z += 65) {
      if (Math.abs(x) < 40 || Math.abs(z) < 40) {
        continue;
      }

      const height = 15 + Math.random() * 65;

      createBuilding(
        x,
        z,
        25 + Math.random() * 15,
        height,
        25 + Math.random() * 15
      );
    }
  }

  // Высокая центральная башня
  const tower = new THREE.Mesh(
    new THREE.BoxGeometry(28, 180, 28),
    new THREE.MeshStandardMaterial({
      color: 0x9ebdce,
      metalness: 0.5,
      roughness: 0.3
    })
  );

  tower.position.set(100, 90, -100);
  tower.castShadow = true;
  scene.add(tower);

  // Персонаж
  const player = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.65, 1.1, 4, 8),
    new THREE.MeshStandardMaterial({
      color: 0x20232b
    })
  );

  body.position.y = 1.35;
  body.castShadow = true;
  player.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xd5a27e
    })
  );

  head.position.y = 2.45;
  player.add(head);

  player.position.set(0, 0, 10);
  scene.add(player);

  // Автомобиль
  const car = new THREE.Group();

  const carBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.8, 4.5),
    new THREE.MeshStandardMaterial({
      color: 0x101c35,
      metalness: 0.7,
      roughness: 0.25
    })
  );

  carBody.position.y = 0.85;
  car.add(carBody);

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.7, 2.1),
    new THREE.MeshStandardMaterial({
      color: 0x151d27,
      metalness: 0.3
    })
  );

  roof.position.set(0, 1.55, -0.15);
  car.add(roof);

  const wheels = [];

  for (const x of [-1.25, 1.25]) {
    for (const z of [-1.45, 1.45]) {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.48, 0.35, 16),
        new THREE.MeshStandardMaterial({
          color: 0x151515
        })
      );

      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.5, z);
      car.add(wheel);
      wheels.push(wheel);
    }
  }

  car.position.set(8, 0, 10);
  scene.add(car);

  // Управление
  const keys = {};

  window.addEventListener("keydown", (event) => {
    keys[event.code] = true;
  });

  window.addEventListener("keyup", (event) => {
    keys[event.code] = false;
  });

  let driving = false;
  let speed = 0;

  let cameraAngle = 0;
  let cameraPitch = 0.3;

  let dragging = false;
  let previousMouseX = 0;
  let previousMouseY = 0;

  renderer.domElement.addEventListener(
    "pointerdown",
    (event) => {
      dragging = true;
      previousMouseX = event.clientX;
      previousMouseY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    }
  );

  renderer.domElement.addEventListener(
    "pointerup",
    () => {
      dragging = false;
    }
  );

  renderer.domElement.addEventListener(
    "pointermove",
    (event) => {
      if (!dragging) return;

      cameraAngle -=
        (event.clientX - previousMouseX) * 0.006;

      cameraPitch +=
        (event.clientY - previousMouseY) * 0.003;

      cameraPitch = THREE.MathUtils.clamp(
        cameraPitch,
        0.05,
        0.9
      );

      previousMouseX = event.clientX;
      previousMouseY = event.clientY;
    }
  );

  function toggleVehicle() {
    const target = driving ? car : player;

    if (!driving) {
      if (player.position.distanceTo(car.position) > 5) {
        return false;
      }
    }

    if (driving) {
      player.position.copy(car.position);
      player.position.x += 3;
    }

    driving = !driving;
    speed = 0;

    return true;
  }

  function update(delta) {
    const controlled = driving ? car : player;

    const forward =
      Number(keys.KeyW || keys.ArrowUp) -
      Number(keys.KeyS || keys.ArrowDown);

    const sideways =
      Number(keys.KeyD || keys.ArrowRight) -
      Number(keys.KeyA || keys.ArrowLeft);

    const turnSpeed = driving ? 1.5 : 2.5;

    if (Math.abs(sideways) > 0) {
      controlled.rotation.y -=
        sideways * turnSpeed * delta;
    }

    if (driving) {
      if (forward > 0) {
        speed += 25 * delta;
      } else if (forward < 0) {
        speed -= 25 * delta;
      } else {
        speed *= Math.pow(0.95, delta * 60);
      }

      speed = THREE.MathUtils.clamp(speed, -15, 55);

      const direction = new THREE.Vector3(
        Math.sin(car.rotation.y),
        0,
        Math.cos(car.rotation.y)
      );

      car.position.addScaledVector(
        direction,
        speed * delta
      );

      wheels.forEach((wheel) => {
        wheel.rotation.x += speed * delta;
      });

    } else {
      const movementSpeed = keys.ShiftLeft ? 16 : 8;

      const direction = new THREE.Vector3(
        Math.sin(player.rotation.y),
        0,
        Math.cos(player.rotation.y)
      );

      const right = new THREE.Vector3(
        Math.cos(player.rotation.y),
        0,
        -Math.sin(player.rotation.y)
      );

      player.position.addScaledVector(
        direction,
        forward * movementSpeed * delta
      );

      player.position.addScaledVector(
        right,
        sideways * movementSpeed * delta
      );

      speed = 0;
    }

    const cameraTarget = controlled.position.clone();

    cameraTarget.y += driving ? 1.8 : 2.3;

    const distance = driving ? 11 : 8;

    const cameraOffset = new THREE.Vector3(
      Math.sin(cameraAngle) * distance,
      distance * cameraPitch,
      Math.cos(cameraAngle) * distance
    );

    camera.position.lerp(
      cameraTarget.clone().add(cameraOffset),
      1 - Math.pow(0.001, delta)
    );

    camera.lookAt(cameraTarget);

    renderer.render(scene, camera);
  }

  let previousTime = performance.now();

  function animate() {
    requestAnimationFrame(animate);

    const now = performance.now();

    const delta = Math.min(
      (now - previousTime) / 1000,
      0.05
    );

    previousTime = now;

    update(delta);
  }

  animate();

  function resize() {
    camera.aspect =
      window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
  }

  window.addEventListener("resize", resize);

  return {
    toggleVehicle,

    get driving() {
      return driving;
    },

    get speed() {
      return Math.abs(Math.round(speed * 3.6));
    },

    get player() {
      return player;
    },

    get car() {
      return car;
    }
  };
}
