// Site configuration for Dinesh Parab portfolio.

export const site = {
  // Display name used in the header and hero (as specified).
  name: 'Dinesh Parab',
  fullName: 'Dinesh Ramdas Parab',

  // Short line shown in the hero under the name.
  tagline: 'Traditional and Candid Photography · Malad East, Mumbai',

  // Location / base city.
  location: 'Malad East, Mumbai',
  address: 'Sai Chawl Committee, Room No. 52, Tanaji Nagar, Malad East, Mumbai – 400097',

  // Photography type
  photographyType: 'Traditional and Candid Photography',

  // Short, factual About copy (no invented experience or claims).
  about: [
    'Dinesh Ramdas Parab — Traditional and Candid Photography, based in Malad East, Mumbai.',
    'Works with his own Canon EOS R6, RF and EF lenses, and Godox lighting setup.',
  ],

  // Pricing rows
  services: [
    { name: 'Traditional Photography', price: '₹5,000/-' },
    { name: 'Candid Photography', price: '₹8,000/-' },
  ],

  contact: {
    phoneDisplay: '+91 88986 50566',
    whatsappNumber: '918898650566',
    whatsappUrl: 'https://wa.me/918898650566',
    email: 'dineshparab1605@gmail.com',
    instagramHandle: '@dineshparab99',
    // Instagram handle/URL. Leave empty to hide Instagram links on the site.
    instagram: 'https://www.instagram.com/dineshparab99/',
  },

  // Web3Forms access key — paste key from https://web3forms.com to enable the form
  web3formsAccessKey: '',

  defaultOgImage: '/og-image.jpg',
};

export const hasInstagram = Boolean(site.contact.instagram && site.contact.instagram.trim());
