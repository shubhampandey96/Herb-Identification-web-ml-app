// seedHerb.js
//seedHerbs.js

const herbs = [
  {
    id: 1,
    name: "Aloe vera",
    scientificName: "Aloe barbadensis miller",
    category: "Herb",
    uses: [
      "Skin care and wound healing",
      "Improves digestion",
      "Boosts immunity"
    ],
    image: "/images/aloe_vera.jpg"
  },
  {
    id: 2,
    name: "Beans",
    scientificName: "Phaseolus vulgaris",
    category: "Vegetable",
    uses: [
      "Rich in protein and fiber",
      "Helps in weight management",
      "Supports heart health"
    ],
    image: "/images/beans.jpg"
  },
  {
    id: 3,
    name: "Camphor",
    scientificName: "Cinnamomum camphora",
    category: "Tree",
    uses: [
      "Used in medicine and Ayurveda",
      "Acts as insect repellent",
      "Used in worship rituals"
    ],
    image: "/images/camphor.jpg"
  },
  {
    id: 4,
    name: "Eucalyptus",
    scientificName: "Eucalyptus globulus",
    category: "Tree",
    uses: [
      "Oil used for cold and cough",
      "Antiseptic properties",
      "Relieves nasal congestion"
    ],
    image: "/images/eucalyptus.jpg"
  },
  {
    id: 5,
    name: "Ginger",
    scientificName: "Zingiber officinale",
    category: "Rhizome",
    uses: [
      "Used in cooking and tea",
      "Reduces nausea",
      "Improves digestion"
    ],
    image: "/images/ginger.jpg"
  },
  {
    id: 6,
    name: "Hibiscus",
    scientificName: "Hibiscus rosa-sinensis",
    category: "Shrub",
    uses: [
      "Used for hair care",
      "Helps lower blood pressure",
      "Consumed as tea"
    ],
    image: "/images/hibiscus.jpg"
  },
  {
    id: 7,
    name: "Jasmine",
    scientificName: "Jasminum officinale",
    category: "Flowering Plant",
    uses: [
      "Aromatic flowers used in perfumes",
      "Used in relaxation therapy",
      "Helps reduce stress"
    ],
    image: "/images/jasmine.jpg"
  },
  {
    id: 8,
    name: "Marigold",
    scientificName: "Tagetes erecta",
    category: "Flowering Plant",
    uses: [
      "Used in worship",
      "Promotes skin healing",
      "Acts as insect repellent"
    ],
    image: "/images/marigold.jpg"
  },
  {
    id: 9,
    name: "Mint",
    scientificName: "Mentha arvensis",
    category: "Herb",
    uses: [
      "Used in food and drinks",
      "Aids digestion",
      "Provides cooling effect"
    ],
    image: "/images/mint.jpg"
  },
  {
    id: 10,
    name: "Neem",
    scientificName: "Azadirachta indica",
    category: "Tree",
    uses: [
      "Powerful antibacterial properties",
      "Used in skincare",
      "Boosts immunity"
    ],
    image: "/images/neem.jpg"
  },
  {
    id: 11,
    name: "Onion",
    scientificName: "Allium cepa",
    category: "Vegetable",
    uses: [
      "Commonly used in cooking",
      "Lowers cholesterol",
      "Boosts immunity"
    ],
    image: "/images/onion.jpg"
  },
  {
    id: 12,
    name: "Radish",
    scientificName: "Raphanus sativus",
    category: "Vegetable",
    uses: [
      "Aids digestion",
      "Helps detoxify the body",
      "Rich in vitamins"
    ],
    image: "/images/radish.jpg"
  },
  {
    id: 13,
    name: "Seethapala (Custard Apple)",
    scientificName: "Annona squamosa",
    category: "Fruit",
    uses: [
      "Rich in vitamins",
      "Boosts energy",
      "Improves immunity"
    ],
    image: "/images/seethapala.jpg"
  },
  {
    id: 14,
    name: "Tomato",
    scientificName: "Solanum lycopersicum",
    category: "Fruit/Vegetable",
    uses: [
      "Rich in lycopene",
      "Good for heart health",
      "Widely used in food"
    ],
    image: "/images/tomato.jpg"
  },
  {
    id: 15,
    name: "Tulsi (Holy Basil)",
    scientificName: "Ocimum tenuiflorum",
    category: "Sacred Herb",
    uses: [
      "Boosts immunity",
      "Relieves cough and cold",
      "Reduces stress"
    ],
    image: "/images/tulsi.jpg"
  },
  {
    id: 16,
    name: "Turmeric",
    scientificName: "Curcuma longa",
    category: "Rhizome",
    uses: [
      "Anti-inflammatory and antiseptic",
      "Used in cooking",
      "Boosts immunity"
    ],
    image: "/images/turmeric.jpg"
  },
  {
    id: 17,
    name: "Amla (Indian Gooseberry)",
    scientificName: "Phyllanthus emblica",
    category: "Fruit",
    uses: [
      "Rich in Vitamin C",
      "Improves digestion",
      "Strengthens immunity"
    ],
    image: "/images/amla.jpg"
  },
  {
    id: 18,
    name: "Amruta Bali (Giloy)",
    scientificName: "Tinospora cordifolia",
    category: "Climber Herb",
    uses: [
      "Boosts immunity",
      "Treats fever",
      "Detoxifies body"
    ],
    image: "/images/amruta_bali.jpg"
  },
  
  {
    id: 19,
    name: "Arali (Oleander)",
    scientificName: "Nerium oleander",
    category: "Shrub",
    uses: [
      "Ornamental plant",
      "Toxic if consumed"
    ],
    image: "/images/arali.jpg"
  },
  {
    id: 20,
    name: "Ashoka",
    scientificName: "Saraca asoca",
    category: "Tree",
    uses: [
      "Supports women’s health",
      "Used in Ayurveda for uterine disorders"
    ],
    image: "/images/ashoka.jpg"
  },
  {
    id: 21,
    name: "Avocado",
    scientificName: "Persea americana",
    category: "Fruit",
    uses: [
      "Rich in healthy fats",
      "Good for skin and hair",
      "Supports heart health"
    ],
    image: "/images/avocado.jpg"
  },
  {
    id: 22,
    name: "Bamboo",
    scientificName: "Bambusoideae spp.",
    category: "Grass",
    uses: [
      "Used in construction and crafts",
      "Medicinal shoots are edible"
    ],
    image: "/images/bamboo.jpg"
  },
  {
    id: 23,
    name: "Basale (Malabar Spinach)",
    scientificName: "Basella alba",
    category: "Leafy Vegetable",
    uses: [
      "Rich in iron",
      "Good for digestion",
      "Improves skin health"
    ],
    image: "/images/basale.jpg"
  },
  {
    id: 24,
    name: "Betel (Paan)",
    scientificName: "Piper betle",
    category: "Climber",
    uses: [
      "Used in chewing with areca nut",
      "Medicinal in Ayurveda"
    ],
    image: "/images/betel.jpg"
  },
  {
    id: 25,
    name: "Brahmi",
    scientificName: "Bacopa monnieri",
    category: "Herb",
    uses: [
      "Improves memory",
      "Reduces stress",
      "Enhances brain function"
    ],
    image: "/images/brahmi.jpg"
  },
  {
    id: 26,
    name: "Castor",
    scientificName: "Ricinus communis",
    category: "Shrub",
    uses: [
      "Castor oil used for hair and skin",
      "Works as a laxative"
    ],
    image: "/images/castor.jpg"
  },
  {
    id: 27,
    name: "Ekka (Crown Flower)",
    scientificName: "Calotropis gigantea",
    category: "Shrub",
    uses: [
      "Used in Ayurveda for skin diseases",
      "Toxic in high doses"
    ],
    image: "/images/ekka.jpg"
  },
  {
    id: 28,
    name: "Lemon",
    scientificName: "Citrus limon",
    category: "Fruit",
    uses: [
      "Rich in Vitamin C",
      "Boosts immunity",
      "Detoxifies body"
    ],
    image: "/images/lemon.jpg"
  },
  {
    id: 29,
    name: "Lemongrass",
    scientificName: "Cymbopogon citratus",
    category: "Herb",
    uses: [
      "Used in teas",
      "Reduces anxiety",
      "Helps digestion"
    ],
    image: "/images/lemongrass.jpg"
  },
  {
    id: 30,
    name: "Mango",
    scientificName: "Mangifera indica",
    category: "Fruit",
    uses: [
      "Rich in vitamins",
      "Supports immunity",
      "Improves digestion"
    ],
    image: "/images/mango.jpg"
  },
  {
    id: 31,
    name: "Rose",
    scientificName: "Rosa indica",
    category: "Flower",
    uses: [
      "Used in perfumes",
      "Rose water for skincare",
      "Ornamental flower"
    ],
    image: "/images/rose.jpg"
  },
  {
    id: 32,
    name: "Sapota (Chikoo)",
    scientificName: "Manilkara zapota",
    category: "Fruit",
    uses: [
      "Sweet fruit rich in fiber",
      "Boosts energy"
    ],
    image: "/images/sapota.jpg"
  },

  {
    id: 33,
    name: "Insulin Plant",
    scientificName: "Costus igneus",
    category: "Medicinal Herb",
    uses: [
      "Helps control blood sugar levels",
      "Supports diabetic health"
    ],
    image: "/images/insulin_plant.jpg"
  },

  {
    id: 34,
    name: "Henna (Mehndi)",
    scientificName: "Lawsonia inermis",
    category: "Shrub",
    uses: [
      "Natural dye for hair and skin",
      "Cooling effect"
    ],
    image: "/images/henna.jpg"
  },

  {
    id: 35,
    name: "Geranium",
    scientificName: "Pelargonium graveolens",
    category: "Herb",
    uses: [
      "Used in aromatherapy",
      "Reduces stress",
      "Supports skincare"
    ],
    image: "/images/geranium.jpg"
  },

  {
    id: 36,
    name: "Guava",
    scientificName: "Psidium guajava",
    category: "Fruit",
    uses: [
      "Rich in Vitamin C",
      "Improves digestion",
      "Boosts immunity"
    ],
    image: "/images/guava.jpg"
  },
  {
    id: 37,
    name: "Pomegranate",
    scientificName: "Punica granatum",
    category: "Fruit",
    uses: [
      "Rich in antioxidants",
      "Improves heart health",
      "Boosts blood circulation"
    ],
    image: "/images/pomegranate.jpg"
  }
];
module.exports = herbs;





