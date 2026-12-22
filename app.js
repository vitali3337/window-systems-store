const products = [
  {id:1,name:"Оконная ручка",category:"hardware",label:"ФУРНИТУРА",desc:"Ручки для ПВХ окон и балконных дверей.",symbol:"⌁"},
  {id:2,name:"Петли и механизмы",category:"hardware",label:"ФУРНИТУРА",desc:"Комплектующие для оконных систем.",symbol:"⚙"},
  {id:3,name:"Замки и запорные элементы",category:"hardware",label:"ФУРНИТУРА",desc:"Запорные механизмы и элементы фиксации.",symbol:"▣"},
  {id:4,name:"Уплотнительная резина",category:"hardware",label:"КОМПЛЕКТУЮЩИЕ",desc:"Уплотнители для окон и дверей.",symbol:"〰"},
  {id:5,name:"Профиль WDS 5 камер",category:"profiles",label:"WDS SYSTEM",desc:"Профильная система WDS 5S.",symbol:"▤",image:"images/wds/profiles/wds-5s.webp"},
  {id:6,name:"Профиль WDS 6 камер",category:"profiles",label:"WDS SYSTEM",desc:"Профильная система WDS 6S.",symbol:"▥",image:"images/wds/profiles/wds-6s.webp"},
  {id:13,name:"Профиль WDS 7 камер",category:"profiles",label:"WDS SYSTEM",desc:"Профильная система WDS 7S.",symbol:"▥",image:"images/wds/profiles/wds-7s.webp"},
  {id:14,name:"Профиль WDS 8 камер",category:"profiles",label:"WDS SYSTEM",desc:"Профильная система WDS 8S.",symbol:"▥",image:"images/wds/profiles/wds-8s.webp"},
  {id:7,name:"Москитная сетка",category:"screens",label:"МОСКИТНЫЕ СЕТКИ",desc:"Изготовление по размерам проёма.",symbol:"▦"},
  {id:8,name:"Комплектующие для сеток",category:"screens",label:"АКСЕССУАРЫ",desc:"Полотно, профиль, уголки и крепления.",symbol:"▧"},
  {id:17,name:"Уголки для москитной сетки",category:"screens",label:"АКСЕССУАРЫ",desc:"Пластиковые соединители для сборки рамки москитной сетки.",symbol:"▧",image:"images/screens/accessories/ugolki.jpg"},
  {id:18,name:"Кармашки для москитной сетки",category:"screens",label:"КРЕПЛЕНИЯ",desc:"Верхние и нижние крепления для установки наружной сетки.",symbol:"▧",image:"images/screens/accessories/karmashki.jpg",price:5.78,unit:"шт."},
  {id:19,name:"Петли для москитной сетки",category:"screens",label:"ФУРНИТУРА",desc:"Петли для открывающихся москитных сеток.",symbol:"⚙",image:"images/screens/accessories/petli.png"},
  {id:20,name:"Шнур закаточный",category:"screens",label:"КОМПЛЕКТУЮЩИЕ",desc:"Резиновый шнур для крепления полотна в профиле.",symbol:"〰",image:"images/screens/accessories/shnur.jpg"},
  {id:21,name:"Полотно москитное",category:"screens",label:"МОСКИТНЫЕ СЕТКИ",desc:"Стекловолоконное полотно для изготовления москитных сеток.",symbol:"▦",image:"images/screens/accessories/polotno.png"},

  {id:22,name:"Профиль алюминиевый для москитной сетки 10×20 мм",category:"screens",label:"ПРОФИЛЬ 10×20",desc:"Алюминиевый профиль для изготовления рамочных москитных сеток.",symbol:"▥",image:"images/screens/accessories/profil-10x20.png"},
  {id:23,name:"Ручка для москитной сетки ETEM",category:"screens",label:"ET 081454.01",desc:"Белая пластиковая ручка с двумя отверстиями для крепления саморезами.",symbol:"⌑",image:"images/screens/accessories/ruchka-etem.png",price:3.63,unit:"шт."},
  {id:9,name:"Подоконник ПВХ",category:"sills",label:"ПОДОКОННИКИ",desc:"Размеры, декоры и комплектующие под заказ.",symbol:"▱"},
  {id:10,name:"Отлив оконный",category:"flashings",label:"ОТЛИВЫ",desc:"Оконные отливы и аксессуары.",symbol:"⌁"},
  {id:11,name:"Окна WDS",category:"doors",label:"ОКНА И ДВЕРИ",desc:"Изготовление оконных конструкций под заказ.",symbol:"▣"},
  {id:15,name:"Дверная система WDS 60 мм",category:"doors",label:"WDS DOOR SYSTEM",desc:"Профиль дверной системы WDS 60 мм.",symbol:"▣",image:"images/wds/doors/wds-door-60.png"},
  {id:16,name:"Дверная система WDS 70 мм",category:"doors",label:"WDS DOOR SYSTEM",desc:"Профиль дверной системы WDS 70 мм.",symbol:"▣",image:"images/wds/doors/wds-door-70.png"},
  {id:12,name:"Секционные ворота",category:"gates",label:"ВОРОТА И РОЛЛЕТЫ",desc:"Подбор и заказ воротных систем.",symbol:"▥"},
  {id:24,name:"Защёлка дверная",category:"hardware",label:"ДВЕРНАЯ ФУРНИТУРА",desc:"Дверная защёлка.",symbol:"▣",price:5.45,unit:"шт."},
  {id:25,name:"Защёлка магнитная",category:"hardware",label:"МАГНИТНАЯ ФУРНИТУРА",desc:"Магнитная защёлка.",symbol:"▣",price:8.58,unit:"шт."},
  {id:26,name:"Защёлка оконная",category:"hardware",label:"ОКОННАЯ ФУРНИТУРА",desc:"Оконная защёлка.",symbol:"▣",price:5.45,unit:"шт."},
  {id:27,name:"Сетка москитная 1,2×30 м",category:"screens",label:"РУЛОН 1,2×30 М",desc:"Рулон москитного полотна.",symbol:"▣",price:848.76,unit:"рулон"},
  {id:28,name:"Сетка москитная 1,4×30 м",category:"screens",label:"РУЛОН 1,4×30 М",desc:"Рулон москитного полотна.",symbol:"▣",price:886.88,unit:"рулон"},
  {id:29,name:"Сетка москитная 1,6×30 м",category:"screens",label:"РУЛОН 1,6×30 М",desc:"Рулон москитного полотна.",symbol:"▣",price:931.26,unit:"рулон"},
  {id:30,name:"Петля дверная",category:"hardware",label:"ДВЕРНАЯ ФУРНИТУРА",desc:"Петля для дверей.",symbol:"▣",price:5.78,unit:"шт."},
  {id:31,name:"Петля оконная",category:"hardware",label:"ОКОННАЯ ФУРНИТУРА",desc:"Петля для окон.",symbol:"▣",price:4.62,unit:"шт."},
  {id:32,name:"Профиль дверной",category:"profiles",label:"ЦЕНА ЗА МЕТР",desc:"Дверной профиль ПВХ.",symbol:"▣",price:43.07,unit:"м"},
  {id:33,name:"Профиль оконный",category:"profiles",label:"ЦЕНА ЗА МЕТР",desc:"Оконный профиль ПВХ.",symbol:"▣",price:33.5,unit:"м"},
  {id:34,name:"Ручка под шнур",category:"screens",label:"МОСКИТНЫЕ СЕТКИ",desc:"Ручка для москитной сетки под закаточный шнур.",symbol:"▣",price:4.13,unit:"шт."},
  {id:36,name:"Уголок дверной",category:"hardware",label:"ДВЕРНАЯ ФУРНИТУРА",desc:"Уголок дверной.",symbol:"▣",price:5.12,unit:"шт."},
  {id:37,name:"Уголок оконный",category:"hardware",label:"ОКОННАЯ ФУРНИТУРА",desc:"Уголок оконный.",symbol:"▣",price:2.81,unit:"шт."},
  {id:38,name:"Резина серая",category:"hardware",label:"УПЛОТНИТЕЛИ",desc:"Серый уплотнитель.",symbol:"▣",price:3.14,unit:"шт."},
  {id:39,name:"Резина чёрная",category:"hardware",label:"УПЛОТНИТЕЛИ",desc:"Чёрный уплотнитель.",symbol:"▣",price:2.97,unit:"шт."},
  {id:40,name:"Ролик для закатки",category:"screens",label:"ИНСТРУМЕНТ",desc:"Ролик для установки москитного полотна.",symbol:"▣",price:61.22,unit:"шт."},
];

let cart = [];
let activeCategory = "all";

function formatPrice(value){
  return Number(value).toFixed(2).replace(".", ",") + " руб. ПМР";
}

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

function renderProducts(){
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter(p =>
    (activeCategory === "all" || p.category === activeCategory) &&
    (p.name + " " + p.desc + " " + p.label).toLowerCase().includes(query)
  );

  productGrid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-art ${p.image ? "has-photo" : ""}">
        ${p.image
          ? `<img class="product-photo" src="${p.image}" alt="${p.name}" loading="lazy"><span class="art-tag">${p.label}</span>`
          : `<span class="art-tag">${p.label}</span><span class="art-shape">${p.symbol}</span>`}
      </div>
      <div class="product-info">
        <span class="product-category">${p.label}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-bottom">
          <span class="product-price">${p.price != null ? formatPrice(p.price) + " / " + (p.unit || "шт.") : "Цена по запросу"}</span>
          <button class="add-button" data-add="${p.id}" aria-label="Добавить ${p.name}">+</button>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filtered.length > 0;
}

function setCategory(category){
  activeCategory = category;
  document.querySelectorAll("[data-category]").forEach(el => {
    el.classList.toggle("active", el.dataset.category === category);
  });
  renderProducts();
}

document.querySelectorAll(".category-card,.filter").forEach(button => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.category);
    document.getElementById("featured").scrollIntoView({behavior:"smooth"});
  });
});

searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if(!button) return;
  const product = products.find(p => p.id === Number(button.dataset.add));
  const existing = cart.find(item => item.id === product.id);
  if(existing) existing.qty++;
  else cart.push({...product,qty:1});
  updateCart();
  openCart();
});

const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("cartOverlay");

function openCart(){
  drawer.classList.add("open");
  overlay.classList.add("open");
}
function closeCart(){
  drawer.classList.remove("open");
  overlay.classList.remove("open");
}
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);

function updateCart(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = count;

  const container = document.getElementById("cartItems");
  if(!cart.length){
    container.innerHTML = '<div class="cart-empty">Корзина пока пуста.<br>Добавьте товары из каталога.</div>';
    return;
  }

  container.innerHTML = cart.map(item=>`
    <div class="cart-item">
      <div>
        <b>${item.name}</b>
        <small>${item.label} · ${item.price != null ? formatPrice(item.price) + " / " + (item.unit || "шт.") : "Цена по запросу"}</small>
        ${item.price != null ? `<small>Сумма: ${formatPrice(item.price * item.qty)}</small>` : ""}
      </div>
      <div class="quantity">
        <button data-minus="${item.id}">−</button>
        <b>${item.qty}</b>
        <button data-plus="${item.id}">+</button>
      </div>
    </div>
  `).join("");

  const total = cart.reduce((sum,item)=>
    sum + (item.price != null ? Math.round(item.price * 100) * item.qty : 0),0);
  const unknown = cart.some(item=>item.price == null);

  container.insertAdjacentHTML("beforeend",
    `<div class="cart-total"><b>Итого:</b><b>${formatPrice(total/100)}${unknown ? " + товары без цены" : ""}</b></div>`
  );
}

document.getElementById("cartItems").addEventListener("click",e=>{
  const plus = e.target.closest("[data-plus]");
  const minus = e.target.closest("[data-minus]");
  if(plus){
    const item=cart.find(p=>p.id===Number(plus.dataset.plus));
    if(item)item.qty++;
  }
  if(minus){
    const item=cart.find(p=>p.id===Number(minus.dataset.minus));
    if(item)item.qty--;
    cart=cart.filter(p=>p.qty>0);
  }
  updateCart();
});

document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){
    alert("Сначала добавьте товары в корзину.");
    return;
  }

  const lines = cart.map(item=>{
    const unit = item.unit || "шт.";
    if(item.price == null){
      return `• ${item.name} — ${item.qty} ${unit} (цена по запросу)`;
    }
    return `• ${item.name} — ${item.qty} ${unit} × ${formatPrice(item.price)} = ${formatPrice(item.price * item.qty)}`;
  }).join("\n");

  const total = cart.reduce((sum,item)=>
    sum + (item.price != null ? Math.round(item.price * 100) * item.qty : 0),0);
  const unknown = cart.some(item=>item.price == null);

  const message = `Здравствуйте! Хочу оформить заказ:\n\n${lines}\n\nИтого: ${formatPrice(total/100)}${unknown ? " + товары без цены" : ""}\n\nПрошу подтвердить наличие и заказ.`;
  const url = "https://t.me/share/url?url=https%3A%2F%2Fvitali3337.github.io%2Fwindow-systems-store%2F&text=" + encodeURIComponent(message);
  window.location.href = url;
});

document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll(".nav a").forEach(a=>{
  a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open"));
});

renderProducts();
updateCart();
