import { isDatabaseConnected } from "../config/db.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import { seedCategories, seedProducts } from "../data/seedCatalog.js";

const applyProductFilters = (items, query) => {
  let result = [...items];
  const { category, search, featured, bestseller, sort } = query;

  if (category && category !== "all") {
    result = result.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }

  if (featured === "true") {
    result = result.filter((p) => p.featured);
  }

  if (bestseller === "true") {
    result = result.filter((p) => p.bestseller);
  }

  if (search) {
    const term = String(search).trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.shortDescription.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }

  if (sort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "name-desc") {
    result.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sort === "rating-desc") {
    result.sort((a, b) => b.rating - a.rating);
  }

  return result;
};

export const getAllCategories = async () => {
  if (isDatabaseConnected()) {
    const dbCategories = await Category.find().sort({ order: 1 }).lean();
    if (dbCategories.length > 0) {
      return dbCategories;
    }
  }
  return seedCategories;
};

export const getAllProducts = async (query = {}) => {
  if (isDatabaseConnected()) {
    const dbProducts = await Product.find().lean();
    if (dbProducts.length > 0) {
      return applyProductFilters(dbProducts, query);
    }
  }
  return applyProductFilters(seedProducts, query);
};

export const getProductBySlugOrId = async (identifier) => {
  const numericId = Number(identifier);
  const isNumeric = !Number.isNaN(numericId);

  if (isDatabaseConnected()) {
    const dbProduct = await Product.findOne(
      isNumeric ? { productId: numericId } : { slug: identifier }
    ).lean();
    if (dbProduct) {
      return dbProduct;
    }
  }

  return (
    seedProducts.find((p) => (isNumeric ? p.productId === numericId : p.slug === identifier)) ||
    null
  );
};
