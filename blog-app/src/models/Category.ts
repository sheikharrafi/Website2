import mongoose, { Schema, models } from 'mongoose';

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
    image: { type: String, default: '' },
    postCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Category = models.Category || mongoose.model('Category', CategorySchema);
export default Category;
