const db = require("./config/db");

const products = [

  {
    name: "Assam Tea",
    category: "Tea",
    price: 220,
    image: "/images/products/assam-tea.jpg",
    description: "Strong and aromatic Assam black tea leaves.",
    stock: 45,
  },
  {
    name: "Herbal Tea",
    category: "Tea",
    price: 280,
    image: "/images/products/herbal-tea.jpg",
    description: "Natural herbal tea made with healthy ingredients.",
    stock: 35,
  },
  {
    name: "Black Pepper",
    category: "Spices",
    price: 180,
    image: "/images/products/black-pepper.jpg",
    description: "Premium whole black pepper with rich aroma.",
    stock: 60,
  },
  {
    name: "Cardamom",
    category: "Spices",
    price: 450,
    image: "/images/products/cardamom.jpg",
    description: "Fresh green cardamom pods with natural flavor.",
    stock: 30,
  },
  {
    name: "Cinnamon",
    category: "Spices",
    price: 300,
    image: "/images/products/cinnamon.jpg",
    description: "Premium cinnamon sticks with sweet aroma.",
    stock: 40,
  },
  {
    name: "Cloves",
    category: "Spices",
    price: 260,
    image: "/images/products/cloves.jpg",
    description: "High-quality whole cloves for cooking and tea.",
    stock: 55,
  },
  {
    name: "Masala Tea",
    category: "Tea",
    price: 320,
    image: "/images/products/masala-tea.jpg",
    description: "Traditional Indian masala tea with rich spices.",
    stock: 40,
  },
];

products.forEach((product) => {
  db.run(
    `INSERT INTO products(name, category, price, image, description, stock)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      product.name,
      product.category,
      product.price,
      product.image,
      product.description,
      product.stock,
    ],
    (err) => {
      if (err) {
        console.log("❌", err.message);
      } else {
        console.log("✅ Added:", product.name);
      }
    }
  );
});