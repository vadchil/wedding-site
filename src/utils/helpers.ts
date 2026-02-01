/**
 * Format date untuk Indonesian locale
 * @param date - Date object
 * @returns Formatted date string (e.g., "15 Juni 2026")
 */
export const formatDateIndonesian = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Intl.DateTimeFormat('id-ID', options).format(date);
};

/**
 * Format time untuk Indonesian locale
 * @param time - Time string (e.g., "10:00")
 * @returns Formatted time with WIB
 */
export const formatTimeIndonesian = (time: string): string => {
  return `${time} WIB`;
};

/**
 * Scroll to specific section
 * @param sectionId - ID of the section
 */
export const scrollToSection = (sectionId: string): void => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

/**
 * Copy text to clipboard
 * @param text - Text to copy
 * @returns Promise<boolean>
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy:', error);
    return false;
  }
};

/**
 * Share invitation via WhatsApp
 * @param message - Message to share
 * @returns WhatsApp share URL
 */
export const shareViaWhatsApp = (message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/?text=${encodedMessage}`;
};

/**
 * Validate email format
 * @param email - Email string
 * @returns boolean
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number (Indonesian format)
 * @param phone - Phone string
 * @returns boolean
 */
export const isValidPhoneIndonesian = (phone: string): boolean => {
  const phoneRegex = /^(0|\+62)[0-9]{9,12}$/;
  return phoneRegex.test(phone);
};

/**
 * Get days until wedding
 * @param weddingDate - Wedding date
 * @returns Number of days
 */
export const getDaysUntilWedding = (weddingDate: Date): number => {
  const today = new Date();
  const timeDiff = weddingDate.getTime() - today.getTime();
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
};

/**
 * Format currency to Indonesian Rupiah
 * @param amount - Amount number
 * @returns Formatted string
 */
export const formatCurrencyIDR = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * Get Instagram profile URL
 * @param handle - Instagram handle (with or without @)
 * @returns Instagram profile URL
 */
export const getInstagramProfileUrl = (handle: string): string => {
  const cleanHandle = handle.replace(/^@/, '');
  return `https://instagram.com/${cleanHandle}`;
};

/**
 * Debounce function for input handlers
 * @param func - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Check if device is mobile
 * @returns boolean
 */
export const isMobileDevice = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

/**
 * Get random element from array
 * @param array - Array to get element from
 * @returns Random element
 */
export const getRandomElement = <T,>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};
