const mongoose = require('mongoose');

const contentPageSchema = new mongoose.Schema(
  {
    pageKey: {
      type: String,
      required: [true, 'Page key is required'],
      unique: true,
      enum: ['about', 'faqs', 'privacy', 'terms'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Page title is required'],
      trim: true,
      maxlength: 180,
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('ContentPage', contentPageSchema);
