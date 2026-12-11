import { isDatabaseConnected } from "../config/db.js";
import Order from "../models/Order.js";
import { seedProducts } from "../data/seedCatalog.js";

const inMemoryOrders = [];

const resolveItemPrice = (item) => {
  const catalogProduct = seedProducts.find((p) => p.productId === Number(item.productId));
  if (!catalogProduct) {
    return {
      productId: Number(item.productId),
      name: item.name || "Bakery Item",
      variant: item.variant || "Standard",
      price: Math.max(Number(item.price) || 0, 0),
      quantity: Math.max(Number(item.quantity) || 1, 1),
      image: item.image || "",
    };
  }

  const matchedVariant = catalogProduct.variants.find((v) => v.label === item.variant);
  const unitPrice = catalogProduct.price + (matchedVariant ? matchedVariant.priceModifier : 0);

  return {
    productId: catalogProduct.productId,
    name: catalogProduct.name,
    variant: matchedVariant ? matchedVariant.label : catalogProduct.variants[0]?.label || "Standard",
    price: unitPrice,
    quantity: Math.max(Number(item.quantity) || 1, 1),
    image: catalogProduct.image,
  };
};

export const createOrderRecord = async (payload) => {
  const normalizedItems = payload.items.map(resolveItemPrice);
  const subtotal = normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 3000 ? 0 : 250;
  const total = subtotal + deliveryFee;
  const orderNumber = `SF-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

  const orderData = {
    orderNumber,
    customer: {
      fullName: String(payload.customer.fullName).trim(),
      email: String(payload.customer.email).trim().toLowerCase(),
      phone: String(payload.customer.phone).trim(),
      address: String(payload.customer.address).trim(),
      city: String(payload.customer.city).trim(),
      postalCode: String(payload.customer.postalCode).trim(),
    },
    items: normalizedItems,
    subtotal,
    deliveryFee,
    total,
    paymentMethod: "cash_on_delivery",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  if (isDatabaseConnected()) {
    const created = await Order.create(orderData);
    return { order: created.toObject(), persistedToDatabase: true };
  }

  inMemoryOrders.push(orderData);
  return { order: orderData, persistedToDatabase: false };
};

export const listOrders = async () => {
  if (isDatabaseConnected()) {
    return Order.find().sort({ createdAt: -1 }).limit(50).lean();
  }
  return [...inMemoryOrders].reverse();
};
