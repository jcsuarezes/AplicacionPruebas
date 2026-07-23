const products = [
  {
    id: 1,
    name: 'Hummingbird printed t-shirt',
    price: 23.9,
    category: 'Men',
    image: '👕',
    description: 'Regular fit, round neckline, short sleeves. Printed t-shirt.',
  },
  {
    id: 2,
    name: 'Brown bear printed sweater',
    price: 35.9,
    category: 'Women',
    image: '🧥',
    description: 'Regular fit, round neckline, long sleeves. 100% cotton.',
  },
  {
    id: 3,
    name: 'The best is yet to come Framed poster',
    price: 29.0,
    category: 'Art',
    image: '🖼️',
    description: 'Printed poster, size 40x60cm. Frame not included.',
  },
  {
    id: 4,
    name: 'The adventure begins Framed poster',
    price: 29.0,
    category: 'Art',
    image: '🎨',
    description: 'Printed poster, size 40x60cm. Frame not included.',
  },
  {
    id: 5,
    name: 'Today is a good day Framed poster',
    price: 29.0,
    category: 'Art',
    image: '🌅',
    description: 'Printed poster, size 40x60cm. Frame not included.',
  },
  {
    id: 6,
    name: 'Mug The best is yet to come',
    price: 11.9,
    category: 'Home',
    image: '☕',
    description: 'Ceramic mug, 325ml. Dishwasher safe.',
  },
];

function getAllProducts() {
  return products;
}

function getProductById(id) {
  return products.find((product) => product.id === Number(id)) || null;
}

module.exports = {
  getAllProducts,
  getProductById,
};
