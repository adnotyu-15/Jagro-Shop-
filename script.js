let passwordSet = "kanailalnoha"; // apna secret password yahan badlo

// Save and load product from localStorage
let products = JSON.parse(localStorage.getItem("products")) || [];

function displayProducts() {
  let list = document.getElementById("product-list");
  if (!list) return;
  list.innerHTML = "";
  products.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Price: ₹${p.price}</p>
        <a href="${p.link}" target="_blank"><button>Buy Now</button></a>
      </div>
    `;
  });
}

function login() {
  let pass = document.getElementById("password").value;
  if (pass === passwordSet) {
    document.getElementById("login-box").style.display = "none";
    document.getElementById("admin-area").style.display = "block";
    loadAdminProducts();
  } else {
    alert("Wrong Password!");
  }
}

function addProduct() {
  let name = document.getElementById("pname").value;
  let price = document.getElementById("pprice").value;
  let image = document.getElementById("pimage").value;
  let link = document.getElementById("plink").value;

  if (name && price && image && link) {
    products.push({ name, price, image, link });
    localStorage.setItem("products", JSON.stringify(products));
    alert("Product Added!");
    loadAdminProducts();
  } else {
    alert("Please fill all fields!");
  }
}

function loadAdminProducts() {
  let box = document.getElementById("admin-products");
  box.innerHTML = "";
  products.forEach((p, i) => {
    box.innerHTML += `
      <div>
        ${p.name} - ₹${p.price}
        <button onclick="deleteProduct(${i})">Delete</button>
      </div>
    `;
  });
}

function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  loadAdminProducts();
}

displayProducts();