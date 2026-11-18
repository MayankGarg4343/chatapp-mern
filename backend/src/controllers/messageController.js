import mongoose from 'mongoose';
import Message from '../models/Message.js';

// Helper to check MongoDB connection state
const isDbConnected = () => mongoose.connection.readyState === 1;

/**
 * @desc Get all messages ordered chronologically
 * @route GET /api/messages
 */
export const getMessages = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        title: 'Service Unavailable',
        status: 503,
        detail: 'Unable to retrieve messages from the database.',
      });
    }

    const messages = await Message.find().sort({ createdAt: 1 });
    return res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Create and save a new message
 * @route POST /api/messages
 */
export const createMessage = async (req, res, next) => {
  try {
    const { user, text } = req.body;

    if (!user || !text || !user.trim() || !text.trim()) {
      return res.status(400).json({
        error: 'User and text are required.',
      });
    }

    if (!isDbConnected()) {
      return res.status(503).json({
        title: 'Service Unavailable',
        status: 503,
        detail: 'Unable to save the message to the database.',
      });
    }

    const newMessage = await Message.create({
      user: user.trim(),
      text: text.trim(),
    });

    return res.status(201).json(newMessage);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Delete single message by id
 * @route DELETE /api/messages/:id
 */
export const deleteMessage = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        title: 'Service Unavailable',
        status: 503,
        detail: 'Database is offline.',
      });
    }

    const { id } = req.params;
    const deleted = await Message.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Message not found.' });
    }

    return res.status(200).json({ success: true, message: 'Message deleted' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Clear all messages (useful for resets or testing)
 * @route DELETE /api/messages
 */
export const clearMessages = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        title: 'Service Unavailable',
        status: 503,
        detail: 'Database is offline.',
      });
    }

    await Message.deleteMany({});
    return res.status(200).json({ success: true, message: 'All messages cleared' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Check database health
 * @route GET /health/database
 */
export const checkDbHealth = async (req, res) => {
  if (isDbConnected()) {
    return res.status(200).json({
      database: 'Connected',
      status: 'Healthy',
      engine: 'MongoDB',
    });
  }

  return res.status(503).json({
    database: 'Disconnected',
    status: 'Unhealthy',
    detail: 'Database connection failed.',
  });
};

