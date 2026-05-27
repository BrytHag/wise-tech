/**
 * Smooth Scroll Utility
 * Handles navigation to sections with proper navbar offset consideration
 */

const NAVBAR_HEIGHT = 72; // Fixed navbar height in pixels

/**
 * Smoothly scroll to an element by ID, accounting for navbar offset
 */
export function scrollToSectionById(elementId: string, offset: number = NAVBAR_HEIGHT) {
  // Add a small delay to ensure DOM is fully rendered after navigation
  setTimeout(() => {
    const element = document.getElementById(elementId);
    if (!element) {
      console.warn(`Element with ID "${elementId}" not found`);
      return;
    }

    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }, 100);
}

/**
 * Navigate to a page and scroll to a section
 * Used with React Router
 */
export function navigateToSection(sectionId: string, delay: number = 500) {
  return new Promise((resolve) => {
    setTimeout(() => {
      scrollToSectionById(sectionId);
      resolve(true);
    }, delay);
  });
}
