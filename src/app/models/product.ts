interface ImageData {
  thumbnail: string;
  mobile: string;
  tablet: string;
  desktop: string;
}

export interface Product {
  image: ImageData;
  name: string;
  category: string;
  price: number;
}
