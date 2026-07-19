const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/multerMiddleware");
const { validateZod } = require("../middleware/zodMiddleware");
const {
  createCategoryValidator,
  updateCategoryValidator,
} = require("../validators/category.validator");
const {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

router.post(
  "/",
  protect,
  admin,
  upload.single("image"),
  validateZod(createCategoryValidator),
  createCategory,
);

router.get("/", getCategories);

router.get("/:id", getCategoryById);

router.put(
  "/:id",
  protect,
  admin,
  upload.single("image"),
  validateZod(updateCategoryValidator),
  updateCategory,
);

router.delete("/:id", protect, admin, deleteCategory);

module.exports = router;
