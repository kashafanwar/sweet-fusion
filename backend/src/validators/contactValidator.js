const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateContactPayload = (body) => {
  const errors = {};

  if (!body?.name || String(body.name).trim().length < 2) {
    errors.name = "Name is required.";
  }
  if (!body?.email || !emailRegex.test(String(body.email).trim())) {
    errors.email = "Valid email address is required.";
  }
  if (!body?.subject || String(body.subject).trim().length < 3) {
    errors.subject = "Subject is required.";
  }
  if (!body?.message || String(body.message).trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
