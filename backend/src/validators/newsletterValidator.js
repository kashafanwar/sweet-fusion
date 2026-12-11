const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateNewsletterPayload = (body) => {
  const errors = {};
  if (!body?.email || !emailRegex.test(String(body.email).trim())) {
    errors.email = "Please enter a valid email address.";
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
