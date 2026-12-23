const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema(
  {
    eyebrow: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    title: {
      type: String,
      required: [true, 'Banner title is required'],
      trim: true,
      maxlength: 180,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
      maxlength: 320,
    },
    imageUrl: {
      type: String,
      required: [true, 'Banner image URL is required'],
      trim: true,
    },
    ctaText: {
      type: String,
      default: 'Explore Services',
      trim: true,
    },
    ctaLink: {
      type: String,
      default: '/services',
      trim: true,
    },
    secondaryCtaText: {
      type: String,
      default: 'Enquire Now',
      trim: true,
    },
    secondaryCtaLink: {
      type: String,
      default: '/enquiry',
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Banner', bannerSchema);
