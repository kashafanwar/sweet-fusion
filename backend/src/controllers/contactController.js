import { asyncHandler } from "../utils/asyncHandler.js";
import { sendError, sendSuccess } from "../utils/apiResponse.js";
import { validateContactPayload } from "../validators/contactValidator.js";
import { isDatabaseConnected } from "../config/db.js";
import ContactMessage from "../models/ContactMessage.js";

const inMemoryMessages = [];

export const submitContactMessage = asyncHandler(async (req, res) => {
  const validation = validateContactPayload(req.body);
  if (!validation.isValid) {
    return sendError(res, 400, "Please complete all required fields.", validation.errors);
  }

  const payload = {
    name: String(req.body.name).trim(),
    email: String(req.body.email).trim().toLowerCase(),
    subject: String(req.body.subject).trim(),
    message: String(req.body.message).trim(),
    createdAt: new Date().toISOString(),
  };

  if (isDatabaseConnected()) {
    const saved = await ContactMessage.create(payload);
    return sendSuccess(res, 201, "Your message has been received.", saved);
  }

  inMemoryMessages.push(payload);
  return sendSuccess(res, 201, "Your message has been received.", payload);
});
