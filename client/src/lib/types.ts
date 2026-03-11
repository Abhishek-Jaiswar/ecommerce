export type TUser = {
  _id: string;
  email: string;
  name: string;
  role?: "user" | "admin";
  createdAt?: string;
};

export type TCategory = {
  _id: string;
  name: string;
  icon: TImage;
};

export type TSubCategory = {
  _id: string;
  name: string;
  categoryId: string;
};

export type TImage = {
  url: string;
  publicId?: string;
};

export type TProduct = {
  _id: string;
  name: string;
  mrp: number;
  discount: number;
  tax: number;
  description: string;
  category: string | TCategory;
  subCategory: string | TSubCategory;
  createdAt: string;
  image: TImage;
  updatedAt: string;
};
