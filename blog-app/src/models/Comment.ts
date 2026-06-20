import mongoose, { Schema, models } from 'mongoose';

const CommentSchema = new Schema(
  {
    postId: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    content: { type: String, required: true },
    isApproved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

CommentSchema.index({ postId: 1, isApproved: 1 });

const Comment = models.Comment || mongoose.model('Comment', CommentSchema);
export default Comment;
