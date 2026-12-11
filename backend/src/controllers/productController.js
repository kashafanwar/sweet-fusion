import { asyncHandler } from "../utils/asyncHandler.js";
import { sendError, sendSuccess } from "../utils/apiResponse.js";
import { getAllProducts, getProductBySlugOrId } from "../services/catalogService.js";

export const listProducts = asyncHandler(async (req, res) => {
  const products = await getAllProducts(req.query);
  return sendSuccess(res, 200, "Products retrieved successfully.", products);
});

export const getProductDetail = asyncHandler(async (req, res) => {
  const product = await getProductBySlugOrId(req.params.identifier);
  if (!product) {
    return sendError(res, 404, "Product not found.");
  }
  return sendSuccess(res, 200, "Product retrieved successfully.", product);
});
