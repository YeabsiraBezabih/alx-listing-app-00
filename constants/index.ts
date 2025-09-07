// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Application Constants
export const APP_NAME = 'ALX Listing App';
export const APP_DESCRIPTION = 'An Airbnb clone for property listings';

// UI Constants
export const MAX_RATING = 5;
export const ITEMS_PER_PAGE = 12;

// Property Types
export const PROPERTY_TYPES = [
  'Apartment',
  'House',
  'Villa',
  'Condo',
  'Studio',
  'Loft',
  'Townhouse',
  'Cottage',
] as const;

// Amenities
export const AMENITIES = [
  'WiFi',
  'Kitchen',
  'Parking',
  'Pool',
  'Gym',
  'Air Conditioning',
  'Heating',
  'Washer',
  'Dryer',
  'TV',
  'Balcony',
  'Garden',
] as const;

// Button Variants
export const BUTTON_VARIANTS = ['primary', 'secondary', 'outline', 'ghost'] as const;

// Button Sizes
export const BUTTON_SIZES = ['sm', 'md', 'lg'] as const;

// Default Images
export const DEFAULT_PROPERTY_IMAGE = '/assets/placeholder-property.jpg';
export const DEFAULT_AVATAR_IMAGE = '/assets/placeholder-avatar.jpg';

// Routes
export const ROUTES = {
  HOME: '/',
  LISTINGS: '/listings',
  PROPERTY: '/property',
  BOOKING: '/booking',
  PROFILE: '/profile',
} as const;
