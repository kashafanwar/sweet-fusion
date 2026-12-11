import { asyncHandler } from "../utils/asyncHandler.js";
import { sendError, sendSuccess } from "../utils/apiResponse.js";
import { validateNewsletterPayload } from "../validators/newsletterValidator.js";
import { isDatabaseConnected } from "../config/db.js";
import NewsletterSubscriber from "../models/NewsletterSubscriber.js";

const inMemorySubscribers = new Set();

export const subscribeNewsletter = asyncHandler(async (req, res) => {
  const validation = validateNewsletterPayload(req.body);
  if (!validation.isValid) {
    return sendError(res, 400, "Invalid email address.", validation.errors);
  }

  const email = String(req.body.email).trim().toLowerCase();

  if (isDatabaseConnected()) {
    const existing = await NewsletterSubscriber.findOne({ email });
    if (existing) {
      return sendSuccess(res, 200, "You are already subscribed to Sweet Fusion updates.", { email });
    }
    await NewsletterSubscriber.create({ email });
    return sendSuccess(res, 201, "Subscribed to Sweet Fusion newsletter.", { email });
  }

  inMemorySubscribers.add(email);
  return sendSuccess(res, 201, "Subscribed to Sweet Fusion newsletter.", { email });
});
