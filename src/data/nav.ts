// Main menu, in the same order and with the same URLs as the Wix site.
// "Projects" opens a sub-menu with the four galleries.
export const galleries = [
  { label: 'Bespoke Murals', href: '/bespoke-murals', category: 'bespoke-murals' },
  { label: 'Patterns', href: '/patterns', category: 'patterns' },
  { label: 'Kids Mural', href: '/kids-murals', category: 'kids-mural' },
  { label: 'Explorations and Crafts', href: '/crafts', category: 'explorations-and-crafts' },
] as const;

export type GalleryCategory = (typeof galleries)[number]['category'];

export const nav = [
  { label: 'Our Process', href: '/process' },
  { label: 'About', href: '/about-us' },
  { label: 'Projects', href: '/bespoke-murals', children: galleries },
  { label: 'Contact', href: '/contact-us' },
];

export const legal = [
  { label: 'Privacy Policy', href: '/english-privacy-policy' },
  { label: 'Terms & Conditions', href: '/english-terms-conditions' },
  { label: 'Cancellations & Refunds', href: '/english-refund-policy' },
  { label: 'Delivery & Installation', href: '/english-shipping-policy' },
  { label: 'Accessibility Statement', href: '/accessibility-statement' },
];

export const contact = {
  email: 'info@allthatspainted.com',
  phone: '+91 96438 19757',
  // TODO: confirm with the owner that this number takes WhatsApp.
  whatsapp: '919643819757',
};

// Profile links, as linked from the Wix footer.
export const social = {
  instagram: 'https://www.instagram.com/all_thats_painted/',
  facebook: 'https://www.facebook.com/profile.php?id=61564983793594',
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
export const whatsappHref = (number: string) => `https://wa.me/${number}`;
