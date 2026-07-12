const Category = require('../models/Category');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all active categories
// @route   GET /api/categories
// @access  Public
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort('name');
  res.status(200).json({ success: true, count: categories.length, data: categories });
});

// @desc    Create a category
// @route   POST /api/categories
// @access  Private (admin only)
exports.createCategory = asyncHandler(async (req, res, next) => {
  const { name, icon } = req.body;
  const slug = name.toLowerCase().trim().replace(/\s+/g, '-');

  const exists = await Category.findOne({ slug });
  if (exists) {
    return next(new ErrorResponse('A category with this name already exists', 400));
  }

  const category = await Category.create({ name, slug, icon });
  res.status(201).json({ success: true, data: category });
});

// @desc    Update a category
// @route   PUT /api/categories/:id
// @access  Private (admin only)
exports.updateCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) {
    return next(new ErrorResponse('Category not found', 404));
  }
  res.status(200).json({ success: true, data: category });
});

// @desc    Delete (deactivate) a category
// @route   DELETE /api/categories/:id
// @access  Private (admin only)
exports.deleteCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!category) {
    return next(new ErrorResponse('Category not found', 404));
  }
  res.status(200).json({ success: true, data: {} });
});
