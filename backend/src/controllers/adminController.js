const User = require('../models/User');
const Task = require('../models/Task');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

/**
 * @desc    Get all users (admin only)
 * @route   GET /api/v1/admin/users
 * @access  Private/Admin
 */
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, role, search } = req.query;

  const filter = {};
  if (role) filter.role = role;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
    User.countDocuments(filter),
  ]);

  return ApiResponse.paginated(
    res,
    { users },
    {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
    'Users retrieved successfully'
  );
});

/**
 * @desc    Get user by ID (admin)
 * @route   GET /api/v1/admin/users/:id
 * @access  Private/Admin
 */
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw ApiError.notFound('User not found');
  }

  // Get task count for this user
  const taskCount = await Task.countDocuments({ user: user._id });

  return ApiResponse.success(res, {
    user,
    taskCount,
  }, 'User retrieved successfully');
});

/**
 * @desc    Update user role (admin)
 * @route   PUT /api/v1/admin/users/:id/role
 * @access  Private/Admin
 */
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  if (!['user', 'admin'].includes(role)) {
    throw ApiError.badRequest('Invalid role. Must be "user" or "admin"');
  }

  // Prevent admin from changing own role
  if (req.params.id === req.user._id.toString()) {
    throw ApiError.badRequest('Cannot change your own role');
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw ApiError.notFound('User not found');
  }

  return ApiResponse.success(res, { user }, 'User role updated successfully');
});

/**
 * @desc    Deactivate user (admin)
 * @route   PUT /api/v1/admin/users/:id/deactivate
 * @access  Private/Admin
 */
const deactivateUser = asyncHandler(async (req, res) => {
  if (req.params.id === req.user._id.toString()) {
    throw ApiError.badRequest('Cannot deactivate your own account');
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true }
  );

  if (!user) {
    throw ApiError.notFound('User not found');
  }

  return ApiResponse.success(res, { user }, 'User deactivated successfully');
});

/**
 * @desc    Get admin dashboard stats
 * @route   GET /api/v1/admin/stats
 * @access  Private/Admin
 */
const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    activeUsers,
    totalTasks,
    tasksByStatus,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ isActive: true }),
    Task.countDocuments(),
    Task.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  const statusMap = {};
  tasksByStatus.forEach((s) => {
    statusMap[s._id] = s.count;
  });

  return ApiResponse.success(res, {
    stats: {
      totalUsers,
      activeUsers,
      totalTasks,
      tasksByStatus: {
        pending: statusMap['pending'] || 0,
        'in-progress': statusMap['in-progress'] || 0,
        completed: statusMap['completed'] || 0,
      },
    },
  }, 'Dashboard stats retrieved');
});

module.exports = {
  getAllUsers,
  getUserById,
  updateUserRole,
  deactivateUser,
  getDashboardStats,
};
