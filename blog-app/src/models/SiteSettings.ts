import mongoose, { Schema, models } from 'mongoose';

const SiteSettingsSchema = new Schema(
  {
    siteName: { type: String, default: 'My Blog' },
    siteDescription: { type: String, default: 'A personal blog' },
    logo: { type: String, default: '' },
    favicon: { type: String, default: '' },
    socialLinks: {
      twitter: { type: String, default: '' },
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    aboutText: { type: String, default: '' },
    contactEmail: { type: String, default: '' },
  },
  { timestamps: true }
);

const SiteSettings = models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);
export default SiteSettings;
