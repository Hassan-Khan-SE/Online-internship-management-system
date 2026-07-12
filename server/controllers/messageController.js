const Message = require('../models/Message');
const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

// Builds a deterministic conversation id from two user ids so the same
// pair of users always lands in the same conversation regardless of order.
const buildConversationId = (id1, id2) => {
  return [String(id1), String(id2)].sort().join('_');
};

// @desc    Send a message to another user
// @route   POST /api/messages
// @access  Private
exports.sendMessage = asyncHandler(async (req, res, next) => {
  const { receiverId, content } = req.body;

  if (!receiverId || !content) {
    return next(new ErrorResponse('receiverId and content are required', 400));
  }

  const conversationId = buildConversationId(req.user._id, receiverId);

  const message = await Message.create({
    conversationId,
    sender: req.user._id,
    receiver: receiverId,
    content,
  });

  await Notification.create({
    recipient: receiverId,
    type: 'message',
    title: 'New message',
    message: `${req.user.name} sent you a message`,
    link: `/dashboard/messages/${req.user._id}`,
    relatedId: message._id,
  });

  res.status(201).json({ success: true, data: message });
});

// @desc    Get full conversation history with a specific user
// @route   GET /api/messages/:userId
// @access  Private
exports.getConversation = asyncHandler(async (req, res, next) => {
  const conversationId = buildConversationId(req.user._id, req.params.userId);

  const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });

  // Mark incoming messages as read
  await Message.updateMany(
    { conversationId, receiver: req.user._id, isRead: false },
    { isRead: true }
  );

  res.status(200).json({ success: true, count: messages.length, data: messages });
});

// @desc    Get a list of all conversations for the logged-in user (inbox)
// @route   GET /api/messages
// @access  Private
exports.getInbox = asyncHandler(async (req, res, next) => {
  const userId = req.user._id;

  // Find the most recent message per conversation involving this user
  const messages = await Message.aggregate([
    { $match: { $or: [{ sender: userId }, { receiver: userId }] } },
    { $sort: { createdAt: -1 } },
    {
      $group: {
        _id: '$conversationId',
        lastMessage: { $first: '$$ROOT' },
      },
    },
    { $sort: { 'lastMessage.createdAt': -1 } },
  ]);

  res.status(200).json({ success: true, count: messages.length, data: messages });
});
