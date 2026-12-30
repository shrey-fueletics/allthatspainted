import type { ImageMetadata } from 'astro';
import jainMural from '../assets/images/home/testimonial-jain.jpg';
import desaiMural from '../assets/images/testimonials/desai.jpg';
import aggarwalMural from '../assets/images/testimonials/aggarwal-embroidered.jpg';
import joshiMural from '../assets/images/testimonials/joshi.jpg';
import kidsCarTrack from '../assets/images/testimonials/kids-car-track.jpg';
import jajuMural from '../assets/images/testimonials/jaju.jpg';
import nayyarPattern from '../assets/images/testimonials/nayyar.jpg';
import oberoiPattern from '../assets/images/testimonials/oberoi.jpg';
import nihiraaCeiling from '../assets/images/testimonials/nihiraa.jpg';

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
  {
    quote:
      "It reminds me of my roots, the place where I grew up, and the images etched in my memory. Every brushstroke feels personal. She didn't just design a wallpaper — she brought a piece of my heart to life.",
    name: "Richa Desai",
    project: "Bespoke Mural, USA",
    image: desaiMural,
    imageAlt: "A hand-painted landscape mural along a dining room wall, under a chandelier",
    rating: 5,
  },
  {
    quote:
      "Studio ATP understood my idea of having portraits of my grand-children into a wallpaper. They asked me about how i spend my day and anecdotes about my grand-children and wove everything together into a story as a delightful surprise.",
    name: "Ashok Aggarwal",
    project: "Custom Embroidered Mural, Delhi",
    image: aggarwalMural,
    imageAlt: "Detail of an embroidered mural: a little girl in a blue dress among flowering branches",
    rating: 5,
  },
  {
    quote:
      "I came across All That's Painted on Instagram and instantly felt a connection. The conversation about customisation was easy and comforting — and soon we had something truly personal on our walls.",
    name: "Aarti Joshi",
    project: "Bespoke Mural, Mumbai",
    image: joshiMural,
    imageAlt: "A mural of Krishna playing the flute beside a cow, painted on a wall by a doorway",
    rating: 5,
  },
  {
    quote:
      "The kids named every character after family members. The car track became a functional storage — and now they organise their toy cars on their own. It's a room that truly belongs to them.",
    name: "Nivan & Uday Aggarwal",
    project: "Kid's Mural, Delhi",
    image: kidsCarTrack,
    imageAlt: "Two boys playing with toy cars on a shelf that runs along the road in their bedroom mural",
    rating: 5,
  },
  {
    quote:
      "Just amazing. No words. It transformed the whole look — the colours are blending so well with our drawing room.",
    name: "Vaidehi Jaju",
    project: "Bespoke Mural, Navi Mumbai",
    image: jajuMural,
    imageAlt: "A lit arched niche painted with a peacock and pink flowering branches",
    rating: 5,
  },
  {
    quote:
      "Priyanka didn't just design an aesthetic wallpaper for me — she captured my essence and made my space truly mine with every little detail. If walls could give life to a room and be a warm hug when you walk in, this would be it.",
    name: "Aarushi Nayyar",
    project: "Seamless Repeat Pattern, Gurgaon",
    image: nayyarPattern,
    imageAlt: "A bedroom with a sage green botanical pattern wallpaper behind a cane bed",
    rating: 5,
  },
  {
    quote:
      "She surprised me with a brand new custom designed wallpaper that reflected my son's interest and career in sports. I agreed within a blink of an eye — and soon we had the wallpaper installed.",
    name: "Binni Oberoi",
    project: "Seamless Repeat Pattern, Delhi",
    image: oberoiPattern,
    imageAlt: "A bedroom with a blue and white sports-themed pattern wallpaper behind the bed",
    rating: 5,
  },
  {
    quote:
      "Priyanka was the perfect person to understand what we needed. She listens, understands, and creates something you'd love. We had a flawless experience — if you're looking to do something creative on your walls, we'd recommend her without a thought.",
    name: "Nihiraa Jewellery Brand",
    project: "Custom Ceiling Mural, Jaipur",
    image: nihiraaCeiling,
    imageAlt: "A pink ceiling mural of line-drawn faces, hands and handwritten words above lit shelves",
    rating: 5,
  },
];
