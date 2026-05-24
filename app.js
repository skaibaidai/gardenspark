const plants = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    price: 250000,
    category: "indoor",
    difficulty: "easy",
    light: "medium",
    image:
      "https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=1200&auto=format&fit=crop",
    description: "Cây lá lớn phù hợp không gian hiện đại.",
  },
  {
    id: 2,
    name: "Snake Plant",
    price: 180000,
    category: "indoor",
    difficulty: "easy",
    light: "low",
    image:
      "https://images.unsplash.com/photo-1463154545680-d59320fd685d?q=80&w=1200&auto=format&fit=crop",
    description: "Dễ chăm sóc và sống tốt trong nhà.",
  },
  {
    id: 3,
    name: "Peace Lily",
    price: 220000,
    category: "flower",
    difficulty: "medium",
    light: "medium",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop",
    description: "Thanh lọc không khí cực tốt.",
  },
  {
    id: 4,
    name: "Pothos",
    price: 160000,
    category: "vines",
    difficulty: "easy",
    light: "low",
    image:
      "https://images.unsplash.com/photo-1512428813834-c702c7702b78?q=80&w=1200&auto=format&fit=crop",
    description: "Loại dây leo xanh cực phổ biến.",
  },
  {
    id: 5,
    name: "Fiddle Leaf Fig",
    price: 390000,
    category: "indoor",
    difficulty: "hard",
    light: "high",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=1200&auto=format&fit=crop",
    description: "Cây decor cao cấp cho phòng khách.",
  },
  {
    id: 6,
    name: "ZZ Plant",
    price: 210000,
    category: "indoor",
    difficulty: "easy",
    light: "low",
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?q=80&w=1200&auto=format&fit=crop",
    description: "Phù hợp dân văn phòng bận rộn.",
  },
];

let cart = JSON.parse(localStorage.getItem("gardenspark-cart")) || [];
let users = JSON.parse(localStorage.getItem("gardenspark-users")) || [];

document.addEventListener("DOMContentLoaded", () => {
  renderPlants();
  renderShop();
  updateCartCount();
  loadSavedTheme();
  setupScrollAnimation();
});

function renderPlants() {
  const plantContainer = document.getElementById("plantContainer");
  const allPlants = document.getElementById("allPlants");

  if (plantContainer) {
    plantContainer.innerHTML = "";

    plants.slice(0, 4).forEach((plant) => {
      plantContainer.innerHTML += `
<div class="plant-card fade-in">
<img src="${plant.image}" alt="${plant.name}">
<h3>${plant.name}</h3>
<p>${plant.description}</p>
<div class="card-price">${formatPrice(plant.price)}</div>
<button onclick="addToCart(${plant.id})">Mua Ngay</button>
</div>
`;
    });
  }

  if (allPlants) {
    allPlants.innerHTML = "";

    plants.forEach((plant) => {
      allPlants.innerHTML += `
<div class="plant-card fade-in">
<img src="${plant.image}" alt="${plant.name}">
<h3>${plant.name}</h3>
<p>${plant.description}</p>
<div class="card-price">${formatPrice(plant.price)}</div>
<button onclick="addToCart(${plant.id})">Thêm Vào Giỏ</button>
</div>
`;
    });
  }
}

function renderShop() {
  const shopItems = document.getElementById("shopItems");

  if (!shopItems) return;

  shopItems.innerHTML = "";

  plants.forEach((plant) => {
    shopItems.innerHTML += `
<div class="shop-card fade-in">
<img src="${plant.image}" alt="${plant.name}">
<h3>${plant.name}</h3>
<p>${plant.description}</p>
<div class="card-price">${formatPrice(plant.price)}</div>

<button onclick="addToCart(${plant.id})">
🛒 Thêm Vào Giỏ
</button>
</div>
`;
  });
}

function addToCart(id) {
  const selectedPlant = plants.find((plant) => plant.id === id);

  cart.push(selectedPlant);

  localStorage.setItem("gardenspark-cart", JSON.stringify(cart));

  updateCartCount();

  showToast(`${selectedPlant.name} đã thêm vào giỏ hàng`);
}

function removeFromCart(index) {
  cart.splice(index, 1);

  localStorage.setItem("gardenspark-cart", JSON.stringify(cart));

  updateCartCount();

  showToast("Đã xoá sản phẩm");
}

function updateCartCount() {
  const cartCounter = document.getElementById("cartCount");

  if (cartCounter) {
    cartCounter.innerText = cart.length;
  }
}

function formatPrice(price) {
  return price.toLocaleString("vi-VN") + "đ";
}

function subscribeNewsletter() {
  const email = document.getElementById("newsletterEmail");

  if (!email) return;

  if (email.value.trim() === "") {
    showToast("Vui lòng nhập email");
    return;
  }

  showToast("Đăng ký thành công");

  email.value = "";
}

function login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "admin@gardenspark.vn" && password === "123456") {
    localStorage.setItem(
      "gardenspark-user",
      JSON.stringify({
        email: email,
        role: "admin",
      }),
    );

    showToast("Đăng nhập thành công");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } else {
    showToast("Sai email hoặc mật khẩu");
  }
}

function register(name, email, password) {
  const newUser = {
    name: name,
    email: email,
    password: password,
  };

  users.push(newUser);

  localStorage.setItem("gardenspark-users", JSON.stringify(users));

  showToast("Tạo tài khoản thành công");
}

function logout() {
  localStorage.removeItem("gardenspark-user");

  showToast("Đã đăng xuất");

  setTimeout(() => {
    window.location.reload();
  }, 1000);
}

function findPlant() {
  const light = document.getElementById("light").value;
  const care = document.getElementById("care").value;
  const result = document.getElementById("result");

  let matchedPlant = plants.find((plant) => {
    return (
      (light.includes("thấp") && plant.light === "low") ||
      (light.includes("vừa") && plant.light === "medium") ||
      (light.includes("mạnh") && plant.light === "high")
    );
  });

  if (!matchedPlant) {
    matchedPlant = plants[0];
  }

  result.innerHTML = `
<div class="plant-card fade-in" style="margin-top:30px;">
<img src="${matchedPlant.image}">
<h3>${matchedPlant.name}</h3>
<p>${matchedPlant.description}</p>
<div class="card-price">
${formatPrice(matchedPlant.price)}
</div>

<button onclick="addToCart(${matchedPlant.id})">
Thêm Vào Giỏ
</button>
</div>
`;
}

function filterPlants(category) {
  const allPlants = document.getElementById("allPlants");

  if (!allPlants) return;

  allPlants.innerHTML = "";

  const filtered = plants.filter((plant) => {
    if (category === "all") return true;

    return plant.category === category;
  });

  filtered.forEach((plant) => {
    allPlants.innerHTML += `
<div class="plant-card fade-in">
<img src="${plant.image}">
<h3>${plant.name}</h3>
<p>${plant.description}</p>
<div class="card-price">${formatPrice(plant.price)}</div>
<button onclick="addToCart(${plant.id})">
Mua Ngay
</button>
</div>
`;
  });
}

function searchPlants() {
  const searchInput = document.getElementById("searchInput");

  if (!searchInput) return;

  const keyword = searchInput.value.toLowerCase();

  const allPlants = document.getElementById("allPlants");

  allPlants.innerHTML = "";

  const results = plants.filter((plant) => {
    return plant.name.toLowerCase().includes(keyword);
  });

  if (results.length === 0) {
    allPlants.innerHTML = `
<h2>Không tìm thấy cây phù hợp</h2>
`;

    return;
  }

  results.forEach((plant) => {
    allPlants.innerHTML += `
<div class="plant-card fade-in">
<img src="${plant.image}">
<h3>${plant.name}</h3>
<p>${plant.description}</p>
<div class="card-price">${formatPrice(plant.price)}</div>
<button onclick="addToCart(${plant.id})">
Mua Ngay
</button>
</div>
`;
  });
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  localStorage.setItem("gardenspark-theme", isDark ? "dark" : "light");
}

function loadSavedTheme() {
  const theme = localStorage.getItem("gardenspark-theme");

  if (theme === "dark") {
    document.body.classList.add("dark-mode");
  }
}

function setupScrollAnimation() {
  const cards = document.querySelectorAll(
    ".plant-card,.blog-card,.step-card,.shop-card",
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
      }
    });
  });

  cards.forEach((card) => {
    observer.observe(card);
  });
}

function showToast(message) {
  const existingToast = document.querySelector(".toast");

  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement("div");

  toast.classList.add("toast");

  toast.innerText = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

window.addEventListener("scroll", () => {
  const topButton = document.getElementById("scrollTopBtn");

  if (!topButton) return;

  if (window.scrollY > 500) {
    topButton.classList.remove("hidden");
  } else {
    topButton.classList.add("hidden");
  }
});

function checkout() {
  if (cart.length === 0) {
    showToast("Giỏ hàng đang trống");
    return;
  }

  showToast("Thanh toán thành công");

  cart = [];

  localStorage.setItem("gardenspark-cart", JSON.stringify(cart));

  updateCartCount();
}

function createCommunityPost() {
  const input = document.getElementById("communityInput");
  const posts = document.getElementById("communityPosts");

  if (!input || input.value.trim() === "") {
    showToast("Nhập nội dung bài viết");
    return;
  }

  posts.innerHTML += `
<div class="community-post fade-in">
<h3>Người dùng GardenSpark</h3>
<p>${input.value}</p>
</div>
`;

  input.value = "";

  showToast("Đăng bài thành công");
}

function contactSupport() {
  showToast("Đã gửi yêu cầu hỗ trợ");
}

function randomPlant() {
  const random = plants[Math.floor(Math.random() * plants.length)];

  showToast(`Hôm nay thử trồng ${random.name} 🌱`);
}

console.log("GardenSpark MVP Loaded");
