(() => {
  const stage = document.getElementById("sphereStage");
  if (!stage || !window.THREE) {
    console.error("Three.js или sphereStage не найдены");
    return;
  }

  const items = [
    {id:1,name:"Оконная ручка",category:"hardware",desc:"Ручки для пластиковых окон и дверей."},
    {id:2,name:"Петли и механизмы",category:"hardware",desc:"Комплектующие для оконной фурнитуры."},
    {id:3,name:"Замки и запорные элементы",category:"hardware",desc:"Элементы запирания окон и дверей."},
    {id:4,name:"Уплотнительная резина",category:"hardware",desc:"Уплотнители для оконных систем."},
    {id:5,name:"Профиль WDS 5 камер",category:"profiles",desc:"Пятикамерная оконная профильная система."},
    {id:6,name:"Профиль WDS 6 камер",category:"profiles",desc:"Шестикамерная оконная профильная система."},
    {id:7,name:"Москитная сетка",category:"screens",desc:"Защита помещений от насекомых."},
    {id:8,name:"Комплектующие для сеток",category:"screens",desc:"Ручки, уголки, крепления и элементы сеток."},
    {id:9,name:"Подоконник ПВХ",category:"sills",desc:"Подоконники для оконных конструкций."},
    {id:10,name:"Отлив оконный",category:"flashings",desc:"Наружные водоотводящие оконные отливы."},
    {id:11,name:"Окна WDS",category:"doors",desc:"Оконные конструкции под заказ."},
    {id:12,name:"Секционные ворота",category:"gates",desc:"Ворота для гаражей и коммерческих объектов."}
  ];

  stage.innerHTML = "";
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 7.4);

  const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  stage.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 1.4));
  const light = new THREE.PointLight(0xb8ed82, 3, 20);
  light.position.set(3, 4, 5);
  scene.add(light);

  const globe = new THREE.Group();
  scene.add(globe);

  const wire = new THREE.Mesh(
    new THREE.SphereGeometry(2, 36, 28),
    new THREE.MeshBasicMaterial({
      color:0x8fb879, wireframe:true, transparent:true, opacity:0.12
    })
  );
  globe.add(wire);

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(1.96, 48, 32),
    new THREE.MeshPhongMaterial({
      color:0x263b2b, transparent:true, opacity:0.13,
      shininess:90, side:THREE.DoubleSide
    })
  );
  globe.add(core);

  const nodes = [];
  const labels = [];
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  items.forEach((item, i) => {
    const y = 1 - (i / (items.length - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = Math.PI * (3 - Math.sqrt(5)) * i;
    const position = new THREE.Vector3(
      Math.cos(angle) * radius * 2,
      y * 2,
      Math.sin(angle) * radius * 2
    );

    const node = new THREE.Group();
    node.position.copy(position);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.105, 20, 20),
      new THREE.MeshStandardMaterial({
        color:0xc5ed91, emissive:0x527c35, emissiveIntensity:0.65,
        metalness:0.25, roughness:0.25
      })
    );
    node.add(ball);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.009, 8, 36),
      new THREE.MeshBasicMaterial({color:0xa8d77c,transparent:true,opacity:0.8})
    );
    node.add(ring);

    node.userData.item = item;
    node.userData.ball = ball;
    globe.add(node);
    nodes.push(node);

    const label = document.createElement("div");
    label.className = "sphere-node-label";
    label.textContent = item.name;
    stage.appendChild(label);
    labels.push(label);
  });

  const stars = new THREE.Points(
    new THREE.BufferGeometry(),
    new THREE.PointsMaterial({color:0x9bbd83,size:0.018,transparent:true,opacity:0.7})
  );
  const starPositions = [];
  for(let i=0;i<180;i++){
    starPositions.push((Math.random()-0.5)*8,(Math.random()-0.5)*8,(Math.random()-0.5)*5);
  }
  stars.geometry.setAttribute("position",new THREE.Float32BufferAttribute(starPositions,3));
  scene.add(stars);

  let dragging = false;
  let moved = false;
  let lastX = 0;
  let lastY = 0;
  let velocityX = 0;
  let velocityY = 0;
  let selected = null;

  const modal = document.createElement("div");
  modal.className = "sphere-product-modal";
  modal.innerHTML = `
    <div class="sphere-modal-card">
      <button class="sphere-modal-close" aria-label="Закрыть">×</button>
      <div class="sphere-modal-kicker">WINDOW SYSTEMS / PRODUCT</div>
      <div class="sphere-modal-name"></div>
      <p class="sphere-modal-description"></p>
      <div class="sphere-modal-price">ЦЕНА <strong>ПО ЗАПРОСУ</strong></div>
      <button class="sphere-modal-action">НАЙТИ В КАТАЛОГЕ ↗</button>
    </div>`;
  stage.appendChild(modal);

  const closeModal = () => {
    modal.classList.remove("visible");
    selected = null;
  };
  modal.querySelector(".sphere-modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if(e.target === modal) closeModal();
  });

  modal.querySelector(".sphere-modal-action").addEventListener("click", () => {
    if(!selected) return;
    const category = selected.category;
    const id = selected.id;
    closeModal();

    const categoryButton = document.querySelector(
      `.category-card[data-category="${category}"]`
    );
    if(categoryButton) categoryButton.click();

    document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
    setTimeout(() => {
      const addButton = document.querySelector(`[data-add="${id}"]`);
      if(addButton) addButton.scrollIntoView({behavior:"smooth",block:"center"});
    }, 450);
  });

  function selectNode(node) {
    const item = node.userData.item;
    selected = item;
    modal.querySelector(".sphere-modal-name").textContent = item.name;
    modal.querySelector(".sphere-modal-description").textContent = item.desc;
    modal.classList.add("visible");
    node.userData.ball.material.emissiveIntensity = 1.8;
  }

  renderer.domElement.addEventListener("pointerdown", e => {
    dragging = true;
    moved = false;
    lastX = e.clientX;
    lastY = e.clientY;
    renderer.domElement.setPointerCapture(e.pointerId);
  });

  renderer.domElement.addEventListener("pointermove", e => {
    if(!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if(Math.abs(dx)+Math.abs(dy)>3) moved = true;
    velocityY = dx * 0.006;
    velocityX = dy * 0.006;
    globe.rotation.y += velocityY;
    globe.rotation.x += velocityX;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  renderer.domElement.addEventListener("pointerup", e => {
    if(!dragging) return;
    dragging = false;
    if(!moved) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX-rect.left)/rect.width)*2-1;
      pointer.y = -((e.clientY-rect.top)/rect.height)*2+1;
      raycaster.setFromCamera(pointer,camera);
      const hits = raycaster.intersectObjects(nodes,true);
      if(hits.length) {
        let target = hits[0].object;
        while(target.parent && !target.userData.item) target = target.parent;
        if(target.userData.item) selectNode(target);
      }
    }
  });

  renderer.domElement.addEventListener("pointercancel", () => dragging = false);

  function resize() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if(!w || !h) return;
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
  }
  window.addEventListener("resize",resize);
  if(window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  resize();

  function animate() {
    requestAnimationFrame(animate);
    if(!dragging) {
      globe.rotation.y += velocityY;
      globe.rotation.x += velocityX;
      velocityX *= 0.94;
      velocityY *= 0.94;
      if(Math.abs(velocityX)+Math.abs(velocityY)<0.0001) {
        globe.rotation.y += 0.0015;
      }
    }

    nodes.forEach((node,i) => {
      const p = node.getWorldPosition(new THREE.Vector3()).project(camera);
      const visible = p.z < 1 && p.z > -1 && p.x > -1.1 && p.x < 1.1 && p.y > -1.1 && p.y < 1.1;
      labels[i].style.display = visible ? "block" : "none";
      labels[i].style.left = ((p.x+1)/2*stage.clientWidth)+"px";
      labels[i].style.top = ((1-p.y)/2*stage.clientHeight)+"px";
      node.userData.ball.material.emissiveIntensity =
        node.userData.item === selected ? 1.8 : 0.65 + Math.sin(Date.now()*0.002+i)*0.18;
    });

    renderer.render(scene,camera);
  }

  animate();
  console.log("3D-каталог WINDOW SYSTEMS загружен");
})();
