const express = require('express');
const {
  Banner,
  Service,
  Portfolio,
  ContentPage,
  SiteSetting,
} = require('../models');

const router = express.Router();

// Escape user input before building case-insensitive regex filters
const escapeRegex = (value = '') => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * @route   GET /api/public/home
 * @desc    Active banners (sorted by order), featured services (limit 6), featured portfolio items (limit 6)
 */
router.get('/home', async (req, res, next) => {
  try {
    const [banners, services, portfolio] = await Promise.all([
      Banner.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Service.find({ isActive: true, isFeatured: true })
        .sort({ createdAt: 1 })
        .limit(6)
        .lean(),
      Portfolio.find({ isFeatured: true })
        .sort({ date: -1, createdAt: -1 })
        .limit(6)
        .lean(),
    ]);

    res.status(200).json({
      success: true,
      data: {
        banners,
        services,
        portfolio,
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/public/services
 * @desc    All active services with optional ?category= and ?search= query filters
 */
router.get('/services', async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const filter = { isActive: true };

    if (category && category !== 'All') {
      filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, 'i');
    }

    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { title: regex },
        { category: regex },
        { shortDescription: regex },
        { fullDescription: regex },
      ];
    }

    const services = await Service.find(filter).sort({ createdAt: 1 }).lean();

    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/public/services/:slug
 * @desc    Single service detail by slug (plus 3 related services)
 */
router.get('/services/:slug', async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase().trim();
    const service = await Service.findOne({ slug, isActive: true }).lean();

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    const relatedServices = await Service.find({
      _id: { $ne: service._id },
      isActive: true,
    })
      .sort({ isFeatured: -1, createdAt: 1 })
      .limit(3)
      .lean();

    return res.status(200).json({
      success: true,
      data: service,
      related: relatedServices,
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * @route   GET /api/public/portfolio
 * @desc    Portfolio items with optional ?eventType= and ?search= query filters
 */
router.get('/portfolio', async (req, res, next) => {
  try {
    const { eventType, search } = req.query;
    const filter = {};

    if (eventType && eventType !== 'All') {
      filter.eventType = new RegExp(`^${escapeRegex(eventType.trim())}$`, 'i');
    }

    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { title: regex },
        { location: regex },
        { eventType: regex },
        { clientName: regex },
        { description: regex },
      ];
    }

    const items = await Portfolio.find(filter)
      .sort({ isFeatured: -1, date: -1, createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/public/portfolio/:slug
 * @desc    Single portfolio item detail by slug (plus 3 related items)
 */
router.get('/portfolio/:slug', async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase().trim();
    const item = await Portfolio.findOne({ slug }).lean();

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found',
      });
    }

    const related = await Portfolio.find({ _id: { $ne: item._id } })
      .sort({ isFeatured: -1, date: -1 })
      .limit(3)
      .lean();

    return res.status(200).json({
      success: true,
      data: item,
      related,
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * @route   GET /api/public/content/:pageKey
 * @desc    Content page document for 'about' or 'faqs'
 */
router.get('/content/:pageKey', async (req, res, next) => {
  try {
    const pageKey = req.params.pageKey.toLowerCase().trim();
    const allowedKeys = ['about', 'faqs', 'privacy', 'terms'];

    if (!allowedKeys.includes(pageKey)) {
      return res.status(400).json({
        success: false,
        message: `Unsupported content pageKey: '${pageKey}'. Allowed values: ${allowedKeys.join(', ')}`,
      });
    }

    const page = await ContentPage.findOne({ pageKey }).lean();

    if (!page) {
      return res.status(404).json({
        success: false,
        message: `Content for '${pageKey}' not found`,
      });
    }

    return res.status(200).json({
      success: true,
      data: page,
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * @route   GET /api/public/settings
 * @desc    Public SiteSetting fields
 */
router.get('/settings', async (req, res, next) => {
  try {
    const settings = await SiteSetting.findOne(
      {},
      {
        siteName: 1,
        tagline: 1,
        contactEmail: 1,
        contactPhone: 1,
        secondaryPhone: 1,
        address: 1,
        addressLine1: 1,
        addressLine2: 1,
        hours: 1,
        consultationNote: 1,
        socialLinks: 1,
        seoDefaults: 1,
        cookieConfig: 1,
        _id: 0,
      }
    ).lean();

    if (!settings) {
      return res.status(404).json({
        success: false,
        message: 'Site settings not configured yet',
      });
    }

    return res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
