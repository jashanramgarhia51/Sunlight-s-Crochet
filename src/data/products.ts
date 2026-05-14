export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Bags' | 'Toys' | 'Clothing' | 'Decor';
  image: string;
  isPopular?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Daisy Duo',
    price: 149,
    originalPrice: 250,
    category: 'Toys', 
    image: 'https://i.postimg.cc/YpDH4Ftp/daisy-duoo.jpg', 
    isPopular: true,
  },
  {
    id: '2',
    name: 'Mini Panda',
    price: 129,
    originalPrice: 179,
    category: 'Toys',
    image: 'https://i.postimg.cc/ncV1ZGbH/mini-panda.png',
    isPopular: true,
  },
  {
    id: '3',
    name: 'Swiss Roll',
    price: 79,
    originalPrice: 99,
    category: 'Decor',
    image: 'https://i.postimg.cc/9M1BKsKs/sw-iss-roll-main.jpg',
    isPopular: true,
  }
];
