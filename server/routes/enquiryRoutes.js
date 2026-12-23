const express = require('express');
const { Enquiry, Notification } = require('../models');
const { protect, optionalAuth } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * @route   POST /api/enquiries
 * @desc    Submit a new event enquiry (public; attaches req.user._id if authenticated)
 */
router.post('/', optionalAuth, async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone,
      eventType,
      eventDate,
      guestCount,
      budget,
      message,
    } = req.body || {};

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Full name is required.' });
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'A valid email address is required.' });
    }
    if (!phone || String(phone).trim().length < 7) {
      return res.status(400).json({ success: false, message: 'A valid phone number is required.' });
    }
    if (!eventType || !String(eventType).trim()) {
      return res.status(400).json({ success: false, message: 'Please select or specify an event type.' });
    }

    const parsedGuestCount =
      guestCount !== '' && guestCount !== undefined && guestCount !== null
        ? Number(guestCount)
        : null;

    if (parsedGuestCount !== null && (Number.isNaN(parsedGuestCount) || parsedGuestCount < 0)) {
      return res.status(400).json({ success: false, message: 'Guest count must be a valid positive number.' });
    }

    const enquiry = await Enquiry.create({
      userId: req.user ? req.user._id : null,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: String(phone).trim(),
      eventType: String(eventType).trim(),
      eventDate: eventDate ? new Date(eventDate) : null,
      guestCount: parsedGuestCount,
      budget: budget ? String(budget).trim() : '',
      message: message ? String(message).trim() : '',
      status: 'new',
    });

    // Trigger admin notification
    await Notification.create({
      title: 'New Event Enquiry',
      message: `${enquiry.name} submitted an enquiry for ${enquiry.eventType}${
        enquiry.guestCount ? ` (${enquiry.guestCount} guests)` : ''
      }.`,
      type: 'enquiry',
      isRead: false,
    });

    return res.status(201).json({
      success: true,
      message: 'Your event enquiry has been submitted successfully.',
      enquiryId: enquiry._id,
      referenceCode: `CE-${String(enquiry._id).slice(-6).toUpperCase()}`,
      data: enquiry,
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * @route   GET /api/enquiries/my
 * @desc    Return all enquiries submitted by the authenticated user (newest first)
 */
router.get('/my', protect, async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
