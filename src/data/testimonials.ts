import type { ImageMetadata } from 'astro';
import jainMural from '../assets/images/home/testimonial-jain.jpg';

// Client quotes for the home page slider. Add a new object to show another slide.
export interface Testimonial {
  quote: string;
  name: string;
  project: string; // e.g. "Custom mural, Delhi"
  image: ImageMetadata; // import the photo from src/assets/images/ at the top of this file
  imageAlt: string;
  rating?: number; // 1 to 5; leave out to hide the stars
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "This is India's most meaningful artwork — it has a heirloom quality. A way to pass on the knowledge, trust, beliefs and customs of Jainism from one generation to the next.",
    name: 'Kashish Jain',
    project: 'Custom mural, Delhi',
    image: jainMural,
    imageAlt: 'The Aagamdhara Jain heritage mural in a family temple room',
    rating: 5,
  },
];
