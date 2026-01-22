export interface ProductData {
  id: string;
  name: string;
  englishName: string;
  subtitle: string;
  productId: string;
  price: number;
  originalPrice: number;
  trialPrice: number;
  image: string;
  description: string;
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
  detailDescription: string;
  personality: {
    title: string;
    enTitle: string;
    description: string;
  };
  features: {
    title: string;
    tags: string[];
  }[];
  review: {
    author: string;
    date: string;
    title: string;
    content: string;
  };
}

