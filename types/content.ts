export interface BrandIdentity {
  name: string;
  mainTag: string;
  subTag: string;
  mission: string;
  uniqueValueProposition: string[];
  values: string[]; // Pillars title/promise map to this or separate? User put Pillars separate.
  colors: {
    navy: string;
    blue: string;
    sky: string;
    aqua: string;
    red: string;
    orange: string;
    sand: string;
    charcoal: string;
    grey: string;
  };
  typography: {
    heading: string;
    body: string;
    accent: string;
  };
  voice: string;
  targetMarket: string[];
  reach: string[];
}

export interface Persona {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Amenity {
  title: string;
  description: string;
  icon: string;
}

export interface MembershipPlan {
  id: string;
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlight: boolean;
}


export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  tiktok?: string;
  twitter?: string;
}

export interface PhoneContactItem {
  number: string;
  channels: string;
}

export interface LocationContact {
  email: string;
  number: string;
  phones?: PhoneContactItem[];
  messenger?: string;
  landline?: string;
  hideLandline?: boolean;
  socials?: SocialLinks;
}

export interface LocationCapabilities {
  internetFailoverConfirmed?: boolean;
  highSpeedInternet?: boolean;
  privateOffices?: boolean;
  coworkingSpaces?: boolean;
}

export interface LocationPhoto {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CoworkingDetails {
  description: string;
  zones: string[];
  conferenceRooms: string;
  technology: string[];
  disclaimer: string;
  whatToBring?: string;
  activities: string[];
  photoNote?: string; // Small italic note shown beneath the coworking photos
  photos: LocationPhoto[];
}

export interface RoomRateTier {
  guests: number;
  php: number;
  usd: number;
}

export interface RoomRates {
  unit: string;
  indicativeNote?: string;
  inclusions: string;
  exclusions: string;
  maxRoomsPerRequest: number;
  maxGuestsPerRoom: number;
  availabilityNote: string;
  tiers: RoomRateTier[];
}

export interface AccommodationDetails {
  beds: string;
  amenities: string[];
  description: string;
  rates?: RoomRates;
  photos: LocationPhoto[];
}

export interface GettingHere {
  publicTransport: string;
  publicTransportDetails: string[];
  privateTransport: string;
  privateTransportDetails: string[];
  lateArrivalAlternative?: {
    title: string;
    description: string;
    note?: string;
  };
  parkingInfo?: string;
  shippingLines?: string;
  disclaimer?: string;
  mapEmbedUrl?: string; // Google Maps iframe src
  photos: string[];
}

export interface LocationPolicyInfoNote {
  title: string;
  text: string;
}

export interface LocationPolicies {
  guidelines: string[];
  infoNotes?: LocationPolicyInfoNote[];
  checkIn: string;
  checkOut: string;
  deposit: string;
  cancellation: string;
}

export type LocationStatus = 'Open' | 'Soft Open' | 'Soon' | 'open' | 'soft open' | 'coming soon';

export interface Location {
  id: string;
  slug: string; // Keep slug for routing
  name: string;
  tagline: string;
  address: string;
  status: LocationStatus;
  hideStatus?: boolean; // If true, hide the status badge (e.g., for Work 'n Wave)
  description?: string;
  overviewHighlights?: string[]; // For Overview section
  image: string; // Hero Background Image
  overviewPhoto?: LocationPhoto;
  logoUrl?: string; // Location specific logo
  amenities: string[];
  rooms?: string;
  contact?: LocationContact;
  cta: string;

  coworking?: CoworkingDetails;
  accommodation?: AccommodationDetails;

  activitiesDescription?: string;
  activitiesDisclaimer?: string;
  activities?: { category: string; items: string[] }[];
  activityPhotos?: LocationPhoto[];

  targetActivities?: string[]; // Additional activities for Target Market section

  gallery?: LocationPhoto[];
  galleryNote?: string; // Small italic note shown above the gallery photos
  gettingHere?: GettingHere;
  locationPolicies?: LocationPolicies;

  features?: string[];
  highlights?: string[];
  coworkingFeatures?: string[];
  roomSummary?: string[];
  capabilities?: LocationCapabilities;
  bookingForm?: string;
  bookingType?: 'request' | 'waitlist';
  faqs?: FaqItem[];
}

export interface Pillar {
  id: string;
  title: string;
  promise: string; // e.g. "Professional-grade..."
  description?: string;
  icon?: string; // For UI
  color?: string; // For UI
}

export interface BrandConfig {
  identity: BrandIdentity;
  pillars: Pillar[];
  locations: Location[];
  personas: Persona[]; // Keep for UI "Built For People Like You"
  amenities: Amenity[]; // Keep for UI "Standard Amenities"
  membershipPlans: MembershipPlan[];
}



export interface FaqGroup {
  name: string;
  faqs: FaqItem[];
}

export interface FaqPage {
  title: string;
  description: string;
  groups: FaqGroup[];
  disclaimer?: string;
}

export interface ContactPage {
  title: string;
  description: string;
  contactInfo: {
    mobile: string;
    phones?: PhoneContactItem[];
    landline?: string;
    hideLandline?: boolean;
    email: string;
    address: string;
    socials?: SocialLinks;
    globalContactFormUrl?: string;
  };
}

export interface PolicySubsection {
  subtitle?: string;
  type: 'list' | 'text' | 'text-list';
  text?: string;
  items?: string[];
}

export interface PolicySection {
  title: string;
  content?: string;
  subsections?: PolicySubsection[];
}

export interface PoliciesPage {
  title: string;
  intro: string;
  sections: PolicySection[];
  disclaimer: string;
}

export interface SiteConfig {
  navigation: {
    locationsOrder: string[];
  };
  site: {
    name: string;
    url: string;
    mainTag: string;
    tagline: string;
    description: string;
    ogImage: string;
    contact: {
      mobile: string;
      phones?: PhoneContactItem[];
      landline?: string;
      hideLandline?: boolean;
      email: string;
    };
    socials?: SocialLinks;
  };
}
