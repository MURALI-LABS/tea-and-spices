import assam from "../assets/images/products/assam-tea.jpg";
import green from "../assets/images/products/green-tea.jpg";
import masala from "../assets/images/products/masala-tea.jpg";
import cardamom from "../assets/images/products/cardamom.jpg";
import pepper from "../assets/images/products/black-pepper.jpg";
import cinnamon from "../assets/images/products/cinnamon.jpg";

const products = [
  {
    id: 1,
    name: "Premium Assam Tea",
    image: assam,
    price: 799,
    rating: 4.9,
    category: "Tea",
    bestseller: true,
  },
  {
    id: 2,
    name: "Organic Green Tea",
    image: green,
    price: 899,
    rating: 4.8,
    category: "Tea",
    bestseller: true,
  },
  {
    id: 3,
    name: "Masala Chai",
    image: masala,
    price: 449,
    rating: 4.9,
    category: "Tea",
    bestseller: true,
  },
  {
    id: 4,
    name: "Cardamom",
    image: cardamom,
    price: 599,
    rating: 4.7,
    category: "Spices",
    bestseller: true,
  },
  {
    id: 5,
    name: "Black Pepper",
    image: pepper,
    price: 799,
    rating: 4.8,
    category: "Spices",
    bestseller: true,
  },
  {
    id: 6,
    name: "Cinnamon",
    image: cinnamon,
    price: 699,
    rating: 4.6,
    category: "Spices",
    bestseller: true,
  },
];

export default products;