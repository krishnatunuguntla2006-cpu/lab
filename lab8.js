// Parent class
class Product {
  constructor(name, price, image) {
    this.name = name;
    this.price = price;
    this.image = image;
  }

  getCardHTML() {
    return `
      <div class="product-card">
        <img src="${this.image}" alt="${this.name}">
        <h3>${this.name}</h3>
        <p>Price: ₹${this.price}</p>
        <button class="buy-btn">Buy Now</button>
      </div>
    `;
  }
}

// Child class
class ElectronicProduct extends Product {
  constructor(name, price, image, warranty) {
    super(name, price, image);
    this.warranty = warranty;
  }

  getCardHTML() {
    return `
      <div class="product-card">
        <img src="${this.image}" alt="${this.name}">
        <h3>${this.name}</h3>
        <p>Price: ₹${this.price}</p>
        <p class="small">Warranty: ${this.warranty} years</p>
        <button class="buy-btn">Buy Now</button>
      </div>
    `;
  }
}

// Create product objects
const products = [
  new Product("Wooden Chair", 1200, "https://via.placeholder.com/200"),
  new ElectronicProduct("Smartphone X1", 18000, "https://via.placeholder.com/200", 2),
  new Product("Modern Lamp", 850, "https://via.placeholder.com/200"),
  new ElectronicProduct("Laptop Pro", 55000, "https://via.placeholder.com/200", 1),
];

// Render products
const container = document.getElementById("productContainer");
container.innerHTML = products.map(p => p.getCardHTML()).join("");

// Theme toggle using CSS variables
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});
