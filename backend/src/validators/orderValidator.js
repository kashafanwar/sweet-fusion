const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[+]?[\d\s()-]{10,18}$/;

export const validateOrderPayload = (body) => {
  const errors = {};
  const customer = body?.customer || {};
  const items = Array.isArray(body?.items) ? body.items : [];

  if (!customer.fullName || String(customer.fullName).trim().length < 2) {
    errors.fullName = "Full name is required.";
  }
  if (!customer.email || !emailRegex.test(String(customer.email).trim())) {
    errors.email = "Valid email address is required.";
  }
  if (!customer.phone || !phoneRegex.test(String(customer.phone).trim())) {
    errors.phone = "Valid phone number is required.";
  }
  if (!customer.address || String(customer.address).trim().length < 5) {
    errors.address = "Delivery address is required.";
  }
  if (!customer.city || String(customer.city).trim().length < 2) {
    errors.city = "City is required.";
  }
  if (!customer.postalCode || String(customer.postalCode).trim().length < 3) {
    errors.postalCode = "Postal code is required.";
  }
  if (items.length === 0) {
    errors.items = "Cart cannot be empty.";
  } else {
    const hasInvalidItem = items.some(
      (item) => !item.productId || !item.quantity || Number(item.quantity) < 1
    );
    if (hasInvalidItem) {
      errors.items = "Every ordered item must have a valid product and quantity.";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
