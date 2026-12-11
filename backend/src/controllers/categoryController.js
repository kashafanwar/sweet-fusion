import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { getAllCategories } from "../services/catalogService.js";

export const listCategories = asyncHandler(async (req, res) => {
  const categories = await getAllCategories();
  return sendSuccess(res, 200, "Categories retrieved successfully.", categories);
});
