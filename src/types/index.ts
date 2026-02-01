/**
 * Type definitions for Wedding Invitation Website
 */

/**
 * Bride/Groom Profile
 */
export interface Person {
  name: string;
  nickname: string;
  age: number;
  bio: string;
  phone: string;
  instagram: string;
}

/**
 * Wedding Location
 */
export interface Location {
  name: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  maps: string;
}

/**
 * Event Schedule
 */
export interface EventSchedule {
  date: string;
  time: string;
  location: string;
}

/**
 * Schedule Object
 */
export interface Schedule {
  akad: EventSchedule;
  reception: EventSchedule;
}

/**
 * Wedding Data
 */
export interface WeddingData {
  weddingDate: Date;
  bride: Person;
  groom: Person;
  location: Location;
  schedule: Schedule;
}

/**
 * Gallery Image
 */
export interface GalleryImage {
  id: number;
  url: string;
  alt: string;
  category: 'engagement' | 'prewedding' | 'lovestory';
}

/**
 * Countdown Time
 */
export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * RSVP Form Data
 */
export interface RSVPFormData {
  name: string;
  email: string;
  phone: string;
  attendance: 'akan-hadir' | 'tidak-hadir';
  guests: number;
  message: string;
}

/**
 * Color Palette
 */
export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  light: string;
  dark: string;
}

/**
 * Navigation Item
 */
export interface NavItem {
  label: string;
  to: string;
}

/**
 * API Response
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/**
 * RSVP API Response
 */
export interface RSVPResponse extends ApiResponse<RSVPFormData> {
  id: string;
  createdAt: string;
}
