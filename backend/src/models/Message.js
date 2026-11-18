import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: [true, 'User name / callsign is required'],
      trim: true,
      maxlength: [100, 'User name cannot exceed 100 characters'],
    },
    text: {
      type: String,
      required: [true, 'Message text is required'],
      trim: true,
      maxlength: [1000, 'Message text cannot exceed 1000 characters'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret.__v;
        return ret;
      },
    },
    toObject: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Index for chronological ordering
messageSchema.index({ createdAt: 1 });

const Message = mongoose.model('Message', messageSchema);

export default Message;

