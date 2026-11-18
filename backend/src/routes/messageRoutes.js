import express from 'express';
import {
  getMessages,
  createMessage,
  deleteMessage,
  clearMessages,
  checkDbHealth,
} from '../controllers/messageController.js';

const router = express.Router();

// Message CRUD routes
router.route('/messages')
  .get(getMessages)
  .post(createMessage)
  .delete(clearMessages);

router.route('/messages/:id')
  .delete(deleteMessage);

export default router;

