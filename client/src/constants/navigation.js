import {
  LayoutDashboard,
  MessageSquareMore,
  Briefcase,
  FileText,
  Image,
  GalleryVerticalEnd,
  FolderOpen,
  Settings,
  Share2,
  BarChart3,
  Bell,
  GitBranch,
  ShieldCheck,
  SearchCheck,
} from 'lucide-react';

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About & FAQs', to: '/about-faqs' },
  { label: 'Contact', to: '/contact' },
  { label: 'Login', to: '/login' },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Overview', to: '/overview' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About & FAQs', to: '/about-faqs' },
  { label: 'Contact', to: '/contact' },
  { label: 'Event Enquiry', to: '/enquiry' },
];

export const FOOTER_PORTAL_LINKS = [
  { label: 'Client Login', to: '/login' },
  { label: 'My Enquiries', to: '/my-enquiries' },
  { label: 'Profile', to: '/profile' },
  { label: 'Admin Panel', to: '/admin/login' },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Cookie Preferences', to: '/cookies' },
];

export const FOOTER_SOCIAL_LINKS = [
  { label: 'Instagram', handle: '@chahalevents', href: '#instagram' },
  { label: 'Facebook', handle: 'Chahal Events', href: '#facebook' },
  { label: 'YouTube', handle: 'Chahal Events Studio', href: '#youtube' },
  { label: 'LinkedIn', handle: 'chahal-events', href: '#linkedin' },
];

export const ADMIN_SIDEBAR_GROUPS = [
  {
    group: 'Overview',
    items: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Enquiries', to: '/admin/enquiries', icon: MessageSquareMore },
      { label: 'Reports', to: '/admin/reports', icon: BarChart3 },
      { label: 'Notifications', to: '/admin/notifications', icon: Bell },
    ],
  },
  {
    group: 'Catalog & Content',
    items: [
      { label: 'Services', to: '/admin/services', icon: Briefcase },
      { label: 'Portfolio', to: '/admin/portfolio', icon: GalleryVerticalEnd },
      { label: 'Banners', to: '/admin/banners', icon: Image },
      { label: 'Content', to: '/admin/content', icon: FileText },
      { label: 'Media', to: '/admin/media', icon: FolderOpen },
    ],
  },
  {
    group: 'Configuration & System',
    items: [
      { label: 'Settings', to: '/admin/settings', icon: Settings },
      { label: 'Social Links', to: '/admin/social-links', icon: Share2 },
      { label: 'SEO', to: '/admin/seo', icon: SearchCheck },
      { label: 'App Versions', to: '/admin/app-versions', icon: GitBranch },
      { label: 'Audit Logs', to: '/admin/audit-logs', icon: ShieldCheck },
    ],
  },
];
