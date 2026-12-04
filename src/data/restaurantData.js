export const RESTAURANT_INFO = {
  name: 'Aurelia',
  tagline: 'Wood-Fired Kitchen & Wine Bar',
  address: '418 Linden Alley, Hayes Valley, San Francisco, CA 94102',
  phone: '(415) 555-0194',
  email: 'reservations@aureliakitchen.com',
  hours: [
    { days: 'Tue – Thu', time: '5:00 PM – 10:00 PM' },
    { days: 'Fri – Sat', time: '5:00 PM – 11:00 PM' },
    { days: 'Sunday', time: '4:30 PM – 9:30 PM' },
    { days: 'Monday', time: 'Closed' },
  ],
};

export const FOOD_CATEGORIES = [
  {
    id: 'antipasti',
    name: 'Antipasti & Flatbreads',
    shortName: 'Antipasti',
    subtitle: 'Small plates, blistered sourdough, and coastal crudo to start the table.',
    image: '/images/dish-burrata.jpg',
    priceRange: '$14 – $24',
  },
  {
    id: 'pasta',
    name: 'Handmade Pasta',
    shortName: 'Pasta',
    subtitle: 'Extruded and hand-rolled daily using organic heritage semolina and farm eggs.',
    image: '/images/dish-pasta.jpg',
    priceRange: '$24 – $34',
  },
  {
    id: 'hearth',
    name: 'From the Wood Hearth',
    shortName: 'Wood Hearth',
    subtitle: 'Line-caught fish, pasture-raised meats, and seasonal roasts cooked over white oak.',
    image: '/images/dish-hearth.jpg',
    priceRange: '$32 – $56',
  },
  {
    id: 'sides',
    name: 'Market Sides',
    shortName: 'Sides',
    subtitle: 'Seasonal California produce kissed by embers, cold-pressed olive oil, and sea salt.',
    image: '/images/dish-burrata.jpg',
    priceRange: '$11 – $15',
  },
  {
    id: 'dolci',
    name: 'Dolci & Aperitifs',
    shortName: 'Dolci & Drinks',
    subtitle: 'Old-world sweets, house-infused digestifs, and coastal spritzes.',
    image: '/images/dish-dolci.jpg',
    priceRange: '$13 – $19',
  },
];

export const MENU_ITEMS = [
  // Antipasti & Flatbreads
  {
    id: 'burrata-flatbread',
    category: 'antipasti',
    name: 'Pugliese Burrata & Charred Sourdough',
    description:
      'Wood-blistered heritage sourdough, torn creamy burrata, roasted heirloom cherry tomatoes, basil oil, and Maldon sea salt.',
    price: 21,
    tags: ['V', 'Signature'],
    image: '/images/dish-burrata.jpg',
  },
  {
    id: 'hamachi-crudo',
    category: 'antipasti',
    name: 'Coastal Yellowtail Crudo',
    description:
      'Mandarin agrumato olive oil, shaved fennel, Meyer lemon zest, crispy capers, and pink peppercorn.',
    price: 23,
    tags: ['GF'],
  },
  {
    id: 'hearth-octopus',
    category: 'antipasti',
    name: 'Ember-Roasted Spanish Octopus',
    description:
      'Saffron chickpea purée, pickled shallots, smoked paprika oil, and grilled Castelvetrano olives.',
    price: 24,
    tags: ['GF', 'Signature'],
  },
  {
    id: 'arancini-funghi',
    category: 'antipasti',
    name: 'Wild Mushroom & Fontina Arancini',
    description:
      'Crisp carnaroli risotto spheres filled with chanterelles, aged fontina, and black truffle aioli.',
    price: 16,
    tags: ['V'],
  },
  {
    id: 'whipped-ricotta',
    category: 'antipasti',
    name: 'Whipped Sheep’s Milk Ricotta',
    description:
      'Wildflower honeycomb, toasted Sicilian pistachios, rosemary sea salt, and grilled focaccia.',
    price: 17,
    tags: ['V'],
  },

  // Handmade Pasta
  {
    id: 'saffron-tagliolini',
    category: 'pasta',
    name: 'Saffron Tagliolini & Wild Prawns',
    description:
      'Hand-cut saffron ribbons, seared Mediterranean king prawns, Calabrian chili butter, charred lemon, and sweet basil.',
    price: 34,
    tags: ['Signature'],
    image: '/images/dish-pasta.jpg',
  },
  {
    id: 'cacio-e-pepe',
    category: 'pasta',
    name: 'Tonnarelli Cacio e Pepe',
    description:
      'Thick hand-pulled egg pasta emulsified with 24-month Pecorino Romano and toasted Sarawak black pepper.',
    price: 25,
    tags: ['V'],
  },
  {
    id: 'duck-ragu-pappardelle',
    category: 'pasta',
    name: 'Braised Duck Ragù Pappardelle',
    description:
      'Wide silk ribbons tossed with slow-braised Sonoma duck leg, San Marzano tomato, rosemary, and aged Parmigiano.',
    price: 31,
    tags: ['Signature'],
  },
  {
    id: 'ricotta-gnudi',
    category: 'pasta',
    name: 'Sage Brown-Butter Ricotta Gnudi',
    description:
      'Pillow-soft ricotta dumplings, crispy sage, toasted hazelnuts, and nutmeg-infused Parmigiano cream.',
    price: 26,
    tags: ['V'],
  },
  {
    id: 'spicy-rigatoni',
    category: 'pasta',
    name: 'Mezzi Rigatoni alla Vodka',
    description:
      'Bronze-die rigatoni, Calabrian chili tomato cream, crisp pancetta pangrattato, and basil.',
    price: 27,
    tags: [],
  },

  // From the Wood Hearth
  {
    id: 'herb-sea-bass',
    category: 'hearth',
    name: 'Wood-Fired Coastal Sea Bass',
    description:
      'Crispy-skin branzino roasted over white oak with heirloom carrots, charred fennel, caper salsa verde, and grilled lemon.',
    price: 42,
    tags: ['GF', 'Signature'],
    image: '/images/dish-hearth.jpg',
  },
  {
    id: 'bistecca-strip',
    category: 'hearth',
    name: 'Oak-Grilled Prime New York Strip',
    description:
      'Dry-aged 14oz cut finished with rosemary bone marrow butter, blistered shallots, and aged balsamic jus.',
    price: 54,
    tags: ['GF', 'Signature'],
  },
  {
    id: 'herb-half-chicken',
    category: 'hearth',
    name: 'Brick-Pressed Heritage Half Chicken',
    description:
      'Marinated in preserved lemon, oregano, and garlic, served over braised white beans and salsa verde.',
    price: 34,
    tags: ['GF'],
  },
  {
    id: 'roasted-cauliflower-steak',
    category: 'hearth',
    name: 'Charred Romanesco & Tahini Farro',
    description:
      'Hearth-roasted cauliflower steak glazed in pomegranate molasses over spiced farro, pine nuts, and mint.',
    price: 29,
    tags: ['V'],
  },

  // Market Sides
  {
    id: 'charred-broccolini',
    category: 'sides',
    name: 'Ember-Charred Broccolini',
    description:
      'Garlic confit, Calabrian chili flakes, and fresh lemon zest.',
    price: 13,
    tags: ['V', 'GF'],
  },
  {
    id: 'crispy-fingerlings',
    category: 'sides',
    name: 'Smashed Rosemary Fingerling Potatoes',
    description:
      'Crisp golden potatoes tossed in rosemary sea salt with roasted garlic aioli.',
    price: 12,
    tags: ['V', 'GF'],
  },
  {
    id: 'little-gem-salad',
    category: 'sides',
    name: 'Little Gem & Shaved Radicchio',
    description:
      'Champagne vinaigrette, toasted breadcrumbs, and shaved aged Pecorino.',
    price: 14,
    tags: ['V'],
  },
  {
    id: 'wood-oven-focaccia',
    category: 'sides',
    name: 'Rosemary & Flaky Salt Focaccia',
    description:
      'Warm from the hearth with early-harvest Tuscan olive oil.',
    price: 11,
    tags: ['V'],
  },

  // Dolci & Aperitifs
  {
    id: 'olive-oil-cake',
    category: 'dolci',
    name: 'Citrus Olive Oil Cake & Roasted Figs',
    description:
      'Warm almond-citrus sponge, whipped mascarpone cream, caramelized black mission figs, and Bronte pistachio crumble.',
    price: 16,
    tags: ['V', 'Signature'],
    image: '/images/dish-dolci.jpg',
  },
  {
    id: 'espresso-tiramisu',
    category: 'dolci',
    name: 'Classic Espresso Tiramisu',
    description:
      'Marsala-soaked savoiardi, velvety mascarpone mousse, and bitter Valrhona cocoa dust.',
    price: 15,
    tags: ['V'],
  },
  {
    id: 'blood-orange-spritz',
    category: 'dolci',
    name: 'Aurelia Blood Orange Spritz',
    description:
      'Italian bitter aperitivo, Sicilian blood orange, prosecco, and rosemary sprig.',
    price: 17,
    tags: ['V', 'GF'],
  },
  {
    id: 'amaro-negroni',
    category: 'dolci',
    name: 'Smoked Fig Boulevardier',
    description:
      'Small-batch bourbon, sweet vermouth, Campari, and fig-infused amaro over hand-cut ice.',
    price: 19,
    tags: ['GF', 'Signature'],
  },
];

export const SEATING_OPTIONS = [
  {
    id: 'main-dining',
    label: 'Main Dining Room',
    description: 'Candlelit oak tables & warm architectural arches',
  },
  {
    id: 'hearth-counter',
    label: "Chef's Hearth Counter",
    description: 'Front-row seats beside the open wood fire',
  },
  {
    id: 'garden-patio',
    label: 'Covered Courtyard Patio',
    description: 'Heated olive-tree terrace under string lights',
  },
];

export const TIME_SLOT_GROUPS = [
  {
    period: 'Early Evening',
    slots: [
      { time: '5:00 PM', status: 'available' },
      { time: '5:30 PM', status: 'available' },
      { time: '6:00 PM', status: 'limited' },
    ],
  },
  {
    period: 'Prime Dinner',
    slots: [
      { time: '6:30 PM', status: 'limited' },
      { time: '7:00 PM', status: 'available' },
      { time: '7:30 PM', status: 'available' },
      { time: '8:00 PM', status: 'limited' },
    ],
  },
  {
    period: 'Late Supper',
    slots: [
      { time: '8:30 PM', status: 'available' },
      { time: '9:00 PM', status: 'available' },
      { time: '9:30 PM', status: 'available' },
    ],
  },
];
