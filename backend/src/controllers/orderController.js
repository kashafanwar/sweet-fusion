import { asyncHandler } from "../utils/asyncHandler.js";
import { sendError, sendSuccess } from "../utils/apiResponse.js";
import { validateOrderPayload } from "../validators/orderValidator.js";
import { createOrderRecord, listOrders } from "../services/orderService.js";

export const placeOrder = asyncHandler(async (req, res) => {
  const validation = validateOrderPayload(req.body);
  if (!validation.isValid) {
    return sendError(res, 400, "Please correct the checkout form errors.", validation.errors);
  }

  const result = await createOrderRecord(req.body);
  return sendSuccess(res, 201, "Order placed successfully.", result);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await listOrders();
  return sendSuccess(res, 200, "Orders retrieved successfully.", orders);
});
