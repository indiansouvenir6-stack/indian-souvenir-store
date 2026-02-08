export type ThemeMode = "dark-minimal" | "glass" | "indian-gradient";

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  imagePosition?: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
};
