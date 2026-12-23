const mongoose = require('mongoose');

const siteSettingSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: 'Chahal Events',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Luxury Event Management & Production Studio',
      trim: true,
    },
    contactEmail: {
      type: String,
      default: '',
      lowercase: true,
      trim: true,
    },
    contactPhone: {
      type: String,
      default: '',
      trim: true,
    },
    secondaryPhone: {
      type: String,
      default: '',
      trim: true,
    },
    address: {
      type: String,
      default: '',
      trim: true,
    },
    addressLine1: {
      type: String,
      default: '',
      trim: true,
    },
    addressLine2: {
      type: String,
      default: '',
      trim: true,
    },
    hours: {
      type: String,
      default: '',
      trim: true,
    },
    consultationNote: {
      type: String,
      default: '',
      trim: true,
    },
    socialLinks: {
      instagram: { type: String, default: '' },
      facebook: { type: String, default: '' },
      youtube: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      pinterest: { type: String, default: '' },
      twitter: { type: String, default: '' },
    },
    seoDefaults: {
      metaTitle: { type: String, default: 'Chahal Events — Luxury Event Management' },
      metaDescription: {
        type: String,
        default: 'Curated weddings, corporate galas, and bespoke celebrations by Chahal Events.',
      },
      metaKeywords: { type: [String], default: ['events', 'weddings', 'corporate events', 'Chahal Events'] },
      ogImage: { type: String, default: '' },
      canonicalBaseUrl: { type: String, default: '' },
    },
    cookieConfig: {
      enabled: { type: Boolean, default: true },
      bannerText: {
        type: String,
        default: 'We use cookies to enhance your browsing experience and analyze site traffic.',
      },
      essentialOnlyDefault: { type: Boolean, default: false },
      analyticsEnabled: { type: Boolean, default: true },
      marketingEnabled: { type: Boolean, default: false },
    },
    appVersion: {
      current: { type: String, default: '1.0.0' },
      releaseDate: { type: Date, default: Date.now },
      notes: { type: String, default: 'Initial platform foundation release.' },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SiteSetting', siteSettingSchema);
