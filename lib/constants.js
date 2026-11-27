// Sprite CDN and Dimensions Constants
const PROXY = 'https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=';
const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export const SHEETS = {
  Berry: PROXY + encodeURIComponent(CDN + 'hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png'),
  Kiwi: PROXY + encodeURIComponent(CDN + 'hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png'),
  Banana: PROXY + encodeURIComponent(CDN + 'hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png'),
  Strawberry: PROXY + encodeURIComponent(CDN + 'hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png'),
  Mango: PROXY + encodeURIComponent(CDN + 'hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png'),
  Cherry: PROXY + encodeURIComponent(CDN + 'hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png'),
  Guava: PROXY + encodeURIComponent(CDN + 'hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png'),
  Orange: PROXY + encodeURIComponent(CDN + 'hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png'),
  Peach: PROXY + encodeURIComponent(CDN + 'hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png'),
  Watermelon: PROXY + encodeURIComponent(CDN + 'hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png')
};

export const BOXES = {
  Berry: [[233, 60, 598, 917], [1209, 272, 569, 573], [265, 1230, 579, 572], [1192, 1192, 626, 641]],
  Kiwi: [[217, 90, 610, 874], [1204, 257, 619, 601], [250, 1197, 619, 522], [1200, 1186, 633, 650]],
  Banana: [[194, 76, 579, 873], [1205, 228, 596, 597], [230, 1181, 624, 648], [1193, 1182, 646, 659]],
  Strawberry: [[226, 88, 594, 887], [1190, 216, 561, 653], [257, 1168, 604, 662], [1240, 1169, 632, 686]],
  Mango: [[194, 76, 579, 873], [1205, 228, 596, 597], [230, 1181, 624, 648], [1193, 1182, 646, 659]],
  Cherry: [[226, 88, 594, 887], [1190, 216, 561, 653], [257, 1168, 604, 662], [1240, 1169, 632, 686]],
  Guava: [[226, 88, 594, 887], [1190, 216, 561, 653], [257, 1168, 604, 662], [1240, 1169, 632, 686]],
  Orange: [[217, 90, 610, 874], [1204, 257, 619, 601], [250, 1197, 619, 522], [1200, 1186, 633, 650]],
  Peach: [[194, 76, 579, 873], [1205, 228, 596, 597], [230, 1181, 624, 648], [1193, 1182, 646, 659]],
  Watermelon: [[226, 88, 594, 887], [1190, 216, 561, 653], [257, 1168, 604, 662], [1240, 1169, 632, 686]]
};

export const PIECES_MAP = {
  Berry: {
    bottle: { x: 518, y: 138, w: 372 },
    items: [
      { item: 2, x: 383, y: 178, w: 104, rot: 0, mirror: false, corner: false },
      { item: 3, x: 960, y: 232, w: 118, rot: 0, mirror: false, corner: false },
      { item: 1, x: 295, y: 478, w: 129, rot: -8, mirror: false, corner: false },
      { item: 1, x: 1247, y: 455, w: 123, rot: 15, mirror: false, corner: false },
      { item: 2, x: 968, y: 590, w: 110, rot: 30, mirror: false, corner: false },
      { item: 1, x: -15, y: 590, w: 255, rot: 0, mirror: false, corner: true },
      { item: 3, x: 1282, y: 40, w: 200, rot: 0, mirror: false, corner: true }
    ]
  },
  Kiwi: {
    bottle: { x: 504, y: 135, w: 403 },
    items: [
      { item: 2, x: 376, y: 170, w: 144, rot: -150, mirror: true, corner: false },
      { item: 3, x: 960, y: 228, w: 152, rot: 0, mirror: false, corner: false },
      { item: 1, x: 303, y: 460, w: 168, rot: 0, mirror: false, corner: false },
      { item: 2, x: 1187, y: 462, w: 148, rot: -25, mirror: false, corner: false },
      { item: 2, x: 946, y: 606, w: 150, rot: 10, mirror: true, corner: false },
      { item: 1, x: -10, y: 575, w: 260, rot: 0, mirror: false, corner: true },
      { item: 3, x: 1285, y: 30, w: 200, rot: 0, mirror: false, corner: true }
    ]
  },
  Banana: {
    bottle: { x: 512, y: 135, w: 383 },
    items: [
      { item: 1, x: 387, y: 147, w: 123, rot: 0, mirror: false, corner: false },
      { item: 2, x: 970, y: 223, w: 136, rot: -10, mirror: true, corner: false },
      { item: 3, x: 298, y: 483, w: 132, rot: 15, mirror: false, corner: false },
      { item: 2, x: 1245, y: 462, w: 150, rot: 20, mirror: false, corner: false },
      { item: 3, x: 950, y: 582, w: 130, rot: -12, mirror: false, corner: false },
      { item: 3, x: 0, y: 585, w: 235, rot: 0, mirror: false, corner: true },
      { item: 1, x: 1280, y: 30, w: 190, rot: 0, mirror: false, corner: true }
    ]
  },
  Strawberry: {
    bottle: { x: 512, y: 135, w: 386 },
    items: [
      { item: 1, x: 372, y: 142, w: 128, rot: 0, mirror: false, corner: false },
      { item: 2, x: 955, y: 225, w: 117, rot: 20, mirror: false, corner: false },
      { item: 3, x: 290, y: 455, w: 140, rot: -10, mirror: false, corner: false },
      { item: 3, x: 1250, y: 432, w: 135, rot: 15, mirror: false, corner: false },
      { item: 2, x: 962, y: 558, w: 146, rot: -15, mirror: false, corner: false },
      { item: 1, x: -10, y: 555, w: 245, rot: 0, mirror: false, corner: true },
      { item: 1, x: 1285, y: 35, w: 200, rot: 20, mirror: false, corner: true }
    ]
  }
};

PIECES_MAP.Mango = PIECES_MAP.Banana;
PIECES_MAP.Cherry = PIECES_MAP.Strawberry;
PIECES_MAP.Guava = PIECES_MAP.Strawberry;
PIECES_MAP.Orange = PIECES_MAP.Kiwi;
PIECES_MAP.Peach = PIECES_MAP.Banana;
PIECES_MAP.Watermelon = PIECES_MAP.Strawberry;

export const FRUIT_PRESETS = {
  Mango: {
    key: 'Mango',
    emoji: '🥭',
    bg: '#FFB347',
    baseFlavour: 'Banana',
    title: 'Sunburst Golden Mango',
    desc: 'Sun-kissed Ratnagiri Alphonso mangoes chilled with mint and tender coconut water.',
    macros: [['Vitamin A', 92], ['Vitamin C', 88], ['Digestive Fibre', 84]],
    stats: [['155 kcal', 'Energy'], ['0g', 'Added Sugar'], ['320g', 'Whole Fruit']]
  },
  Cherry: {
    key: 'Cherry',
    emoji: '🍒',
    bg: '#C93B4E',
    baseFlavour: 'Strawberry',
    title: 'Ruby Orchard Cherry',
    desc: 'Dark sweet Himalayan cherries cold-pressed with tart pomegranate & crisp apple.',
    macros: [['Antioxidants', 96], ['Melatonin', 90], ['Polyphenols', 88]],
    stats: [['138 kcal', 'Energy'], ['0g', 'Added Sugar'], ['280g', 'Whole Fruit']]
  },
  Guava: {
    key: 'Guava',
    emoji: '🍈',
    bg: '#E28C8C',
    baseFlavour: 'Strawberry',
    title: 'Pink Guava Glow',
    desc: 'Lush Allahabad pink guavas blended with rock salt, lime zest, and cold-pressed pear.',
    macros: [['Vitamin C', 99], ['Natural Lycopene', 92], ['Fibre', 90]],
    stats: [['122 kcal', 'Energy'], ['4x Vit-C', 'Daily Need'], ['295g', 'Whole Fruit']]
  },
  Orange: {
    key: 'Orange',
    emoji: '🍊',
    bg: '#FF944D',
    baseFlavour: 'Kiwi',
    title: 'Valencia Orange Sunrise',
    desc: 'Juicy Valencia citrus pulp blended with crisp ginger, turmeric root and sweet apple.',
    macros: [['Vitamin C', 98], ['Bioflavonoids', 92], ['Hydration', 95]],
    stats: [['130 kcal', 'Energy'], ['120%', 'Daily Vit-C'], ['300g', 'Whole Fruit']]
  },
  Peach: {
    key: 'Peach',
    emoji: '🍑',
    bg: '#F8A978',
    baseFlavour: 'Banana',
    title: 'Velvet Orchard Peach',
    desc: 'Tender sun-blushed peaches churned with almond milk and a touch of wild honey.',
    macros: [['Beta-Carotene', 88], ['Potassium', 85], ['Natural Fibre', 82]],
    stats: [['135 kcal', 'Energy'], ['0g', 'Added Sugar'], ['290g', 'Whole Fruit']]
  },
  Watermelon: {
    key: 'Watermelon',
    emoji: '🍉',
    bg: '#F27878',
    baseFlavour: 'Strawberry',
    title: 'Cool Crimson Watermelon',
    desc: 'Crisp sugar-baby watermelon crushed with garden mint, fresh lime, and black salt.',
    macros: [['Hydration', 99], ['Lycopene', 94], ['Electrolytes', 90]],
    stats: [['98 kcal', 'Energy'], ['92%', 'Water Content'], ['340g', 'Whole Fruit']]
  },
  Strawberry: {
    key: 'Strawberry',
    emoji: '🍓',
    bg: '#F2AFC0',
    baseFlavour: 'Strawberry',
    title: 'Sunburst Strawberry',
    desc: 'Hand-picked winter strawberries blended within 6 hours of harvest for bright ruby sweetness.',
    macros: [['Vitamin C', 90], ['Polyphenols', 86], ['Hydration', 92]],
    stats: [['134 kcal', 'Energy'], ['0g', 'Preservatives'], ['295g', 'Whole Fruit']]
  },
  Kiwi: {
    key: 'Kiwi',
    emoji: '🥝',
    bg: '#B4D58A',
    baseFlavour: 'Kiwi',
    title: 'Orchard Kiwi Splash',
    desc: 'Zesty green kiwi paired with juicy Bartlett pear and crushed garden mint leaves for pure Vitamin C.',
    macros: [['Vitamin C', 98], ['Electrolytes', 84], ['Natural Fibre', 80]],
    stats: [['128 kcal', 'Energy'], ['145%', 'Daily Vit-C'], ['285g', 'Whole Fruit']]
  },
  Banana: {
    key: 'Banana',
    emoji: '🍌',
    bg: '#F3DA8A',
    baseFlavour: 'Banana',
    title: 'Velvet Banana Oat',
    desc: 'Sun-ripened bananas whipped with creamy gluten-free oat milk and real Madagascar vanilla bean.',
    macros: [['Potassium', 92], ['Plant Fibre', 88], ['Sustained Energy', 95]],
    stats: [['175 kcal', 'Energy'], ['4.8g', 'Plant Fiber'], ['310g', 'Whole Fruit']]
  },
  Berry: {
    key: 'Berry',
    emoji: '🫐',
    bg: '#C2B0DC',
    baseFlavour: 'Berry',
    title: 'Wild Forest Berry',
    desc: 'High-altitude strawberries, plump blueberries & blackberries cold-pressed with crisp orchard apple.',
    macros: [['Antioxidants', 94], ['Vitamin C', 82], ['Natural Fibre', 76]],
    stats: [['142 kcal', 'Energy'], ['0g', 'Added Sugar'], ['290g', 'Whole Fruit']]
  }
};

export const DEFAULT_FLAVOURS = [
  {
    key: 'Berry',
    bg: '#C2B0DC',
    title: 'Wild Forest Berry',
    desc: 'High-altitude strawberries, plump blueberries & blackberries cold-pressed with crisp orchard apple.',
    macros: [['Antioxidants', 94], ['Vitamin C', 82], ['Natural Fibre', 76]],
    stats: [['142 kcal', 'Energy'], ['0g', 'Added Sugar'], ['290g', 'Whole Fruit']]
  },
  {
    key: 'Kiwi',
    bg: '#B4D58A',
    title: 'Orchard Kiwi Splash',
    desc: 'Zesty green kiwi paired with juicy Bartlett pear and crushed garden mint leaves for pure Vitamin C.',
    macros: [['Vitamin C', 98], ['Electrolytes', 84], ['Natural Fibre', 80]],
    stats: [['128 kcal', 'Energy'], ['145%', 'Daily Vit-C'], ['285g', 'Whole Fruit']]
  },
  {
    key: 'Banana',
    bg: '#F3DA8A',
    title: 'Velvet Banana Oat',
    desc: 'Sun-ripened bananas whipped with creamy gluten-free oat milk and real Madagascar vanilla bean.',
    macros: [['Potassium', 92], ['Plant Fibre', 88], ['Sustained Energy', 95]],
    stats: [['175 kcal', 'Energy'], ['4.8g', 'Plant Fiber'], ['310g', 'Whole Fruit']]
  },
  {
    key: 'Strawberry',
    bg: '#F2AFC0',
    title: 'Sunburst Strawberry',
    desc: 'Hand-picked winter strawberries blended within 6 hours of harvest for bright ruby sweetness.',
    macros: [['Vitamin C', 90], ['Polyphenols', 86], ['Hydration', 92]],
    stats: [['134 kcal', 'Energy'], ['0g', 'Preservatives'], ['295g', 'Whole Fruit']]
  }
];

export const DEFAULT_PRODUCTS = [
  { _id: 'p-berry', flavour: 'Berry', category: 'single', name: 'Wild Forest Berry', price: 149, stock: 64, bg: '#C2B0DC', badge: 'Bestseller', description: 'Strawberry, blueberry, blackberry & cold-pressed apple (250 ml).' },
  { _id: 'p-kiwi', flavour: 'Kiwi', category: 'single', name: 'Orchard Kiwi Splash', price: 149, stock: 52, bg: '#B4D58A', badge: 'Vitamin C+', description: 'Green kiwi, Bartlett pear & fresh garden mint leaf (250 ml).' },
  { _id: 'p-banana', flavour: 'Banana', category: 'single', name: 'Velvet Banana Oat', price: 139, stock: 48, bg: '#F3DA8A', badge: 'Post-Workout', description: 'Ripe banana, gluten-free oat cream & Madagascar vanilla (250 ml).' },
  { _id: 'p-strawberry', flavour: 'Strawberry', category: 'single', name: 'Sunburst Strawberry', price: 149, stock: 70, bg: '#F2AFC0', badge: 'Most Loved', description: 'Vine-ripened strawberries & crisp orchard apple (250 ml).' },
  { _id: 'p-box4', flavour: 'Berry', category: 'pack', name: '4-Flavour Tasting Box', price: 549, stock: 30, bg: '#E3D7F4', badge: 'Save ₹47', description: 'One chilled 250 ml glass bottle of Berry, Kiwi, Banana & Strawberry.' },
  { _id: 'p-box6', flavour: 'Strawberry', category: 'pack', name: 'Weekly Harvest 6-Pack', price: 799, stock: 25, bg: '#FAD4DF', badge: 'Free Delivery', description: 'Six assorted morning smoothies packed in insulated ice-wrap.' }
];

export const DEFAULT_REVIEWS = [
  { _id: 'r-1', customerName: 'Riya Kapoor', flavour: 'Strawberry', rating: 5, comment: 'Tastes like biting straight into chilled strawberries—zero artificial syrup taste and super velvety!' },
  { _id: 'r-2', customerName: 'Devansh Shah', flavour: 'Kiwi', rating: 5, comment: 'The Orchard Kiwi Splash is my 7 AM post-run ritual. Super crisp, zesty, and genuinely pulpy.' },
  { _id: 'r-3', customerName: 'Ananya Nair', flavour: 'Banana', rating: 5, comment: 'Velvet Banana Oat feels like a dessert milkshake without a single gram of refined sugar.' }
];
