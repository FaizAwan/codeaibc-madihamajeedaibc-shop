/* ShopBloomie.pk product catalog
   Prices are in PKR. Images are Unsplash photos (free to use).
   Each product: id, name, category, price, oldPrice, colors, sizes, stock,
   tags, badges, description, deliveryDays, images[], rating, reviews[] */

window.SB_CATEGORIES = [
  { slug: "handmade-keychains", name: "Handmade Keychains", icon: "🔑", blurb: "Little charms made by hand" },
  { slug: "crochet-keychains", name: "Crochet Keychains", icon: "🧶", blurb: "Soft, cuddly yarn friends" },
  { slug: "resin-keychains", name: "Resin Keychains", icon: "✨", blurb: "Glossy, glittery & sealed in resin" },
  { slug: "flower-bouquets", name: "Flower Bouquets", icon: "💐", blurb: "Fresh-look blooms for every day" },
  { slug: "crochet-flower-bouquets", name: "Crochet Flower Bouquets", icon: "🌷", blurb: "Blooms that last forever" },
  { slug: "artificial-flower-bouquets", name: "Artificial Flower Bouquets", icon: "🌸", blurb: "Lifelike, low-maintenance beauty" },
  { slug: "customized-gifts", name: "Customized Gifts", icon: "🎀", blurb: "Gifts with your personal touch" },
  { slug: "birthday-gifts", name: "Birthday Gifts", icon: "🎂", blurb: "Celebrate in pastel style" },
  { slug: "anniversary-gifts", name: "Anniversary Gifts", icon: "💕", blurb: "Love stories worth remembering" },
  { slug: "friendship-gifts", name: "Friendship Gifts", icon: "🤍", blurb: "For the bestie who gets you" },
  { slug: "couple-gifts", name: "Couple Gifts", icon: "💑", blurb: "Matching sweetness for two" },
  { slug: "gift-hampers", name: "Gift Hampers", icon: "🎁", blurb: "All-in-one gifting in a box" },
  { slug: "cute-accessories", name: "Cute Accessories", icon: "🎧", blurb: "Little extras that spark joy" },
  { slug: "mini-surprise-boxes", name: "Mini Surprise Boxes", icon: "📦", blurb: "Tiny boxes full of delight" },
  { slug: "personalized-gift-boxes", name: "Personalized Gift Boxes", icon: "💌", blurb: "Your name, your message, your box" }
];

const SB_IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

const SB_RAW_PRODUCTS = [
  {
    id: "hk-001", name: "Pastel Daisy Acrylic Keychain", category: "handmade-keychains",
    price: 450, oldPrice: 600, colors: ["Pink", "Lavender", "Cream"], sizes: ["Standard"],
    stock: 24, tags: ["keychain", "daisy", "acrylic"], badges: ["Best Seller"],
    description: "A hand-painted acrylic daisy charm on a sturdy metal ring. Light, cute and perfect for bags, keys or phone straps.",
    deliveryDays: "2-4", rating: 4.8,
    images: [SB_IMG("1617038260897-41a1f14a8ca0"), SB_IMG("1490750967868-88aa4486c946")],
    reviews: [
      { name: "Ayesha K.", rating: 5, text: "Adorable! The colours are even prettier in person." },
      { name: "Hira M.", rating: 5, text: "Packed beautifully, arrived in 3 days." }
    ]
  },
  {
    id: "hk-002", name: "Bow & Pearl Charm Keychain", category: "handmade-keychains",
    price: 520, oldPrice: 700, colors: ["Baby Pink", "White"], sizes: ["Standard"],
    stock: 15, tags: ["bow", "pearl", "keychain"], badges: ["New"],
    description: "A delicate satin bow with a faux pearl accent, hung on a silver-tone ring. Feminine and elegant.",
    deliveryDays: "2-4", rating: 4.7,
    images: [SB_IMG("1584344533721-8ebe3bcd56c0"), SB_IMG("1606760227091-3dd870d97f1d")],
    reviews: [{ name: "Sana R.", rating: 5, text: "So cute for my handbag!" }]
  },
  {
    id: "ck-001", name: "Crochet Bunny Keychain", category: "crochet-keychains",
    price: 780, oldPrice: 950, colors: ["Cream", "Pink", "Lilac"], sizes: ["Small", "Medium"],
    stock: 12, tags: ["crochet", "bunny", "amigurumi"], badges: ["Best Seller"],
    description: "A tiny amigurumi bunny crocheted with soft cotton yarn. Huggable, durable and handmade in our studio.",
    deliveryDays: "3-5", rating: 4.9,
    images: [SB_IMG("1586952518485-72ff1dbfe5c8"), SB_IMG("1452860606245-08befc0ff44b")],
    reviews: [
      { name: "Maryam T.", rating: 5, text: "Looks exactly like the picture. Super soft!" },
      { name: "Zoya A.", rating: 4, text: "Lovely quality, slightly smaller than I expected." }
    ]
  },
  {
    id: "ck-002", name: "Crochet Strawberry Keychain", category: "crochet-keychains",
    price: 650, oldPrice: 800, colors: ["Red & Cream", "Pink & Green"], sizes: ["Small"],
    stock: 20, tags: ["crochet", "strawberry", "fruit"], badges: [],
    description: "A plump little strawberry with a leafy top, crocheted in soft cotton yarn. Sweet enough to eat!",
    deliveryDays: "3-5", rating: 4.6,
    images: [SB_IMG("1464965911861-746a04b4bca6"), SB_IMG("1586952518485-72ff1dbfe5c8")],
    reviews: [{ name: "Fatima N.", rating: 5, text: "My sister loved it!" }]
  },
  {
    id: "rk-001", name: "Glitter Resin Flower Keychain", category: "resin-keychains",
    price: 890, oldPrice: 1100, colors: ["Pink Glitter", "Lavender Shimmer"], sizes: ["Standard"],
    stock: 9, tags: ["resin", "glitter", "flower"], badges: ["Trending"],
    description: "Real dried flowers sealed in glossy UV resin with gold glitter flakes. A timeless, glowing keepsake.",
    deliveryDays: "3-5", rating: 4.9,
    images: [SB_IMG("1490750967868-88aa4486c946"), SB_IMG("1617038260897-41a1f14a8ca0")],
    reviews: [{ name: "Noor S.", rating: 5, text: "Stunning shine, looks premium." }]
  },
  {
    id: "rk-002", name: "Resin Heart Charm Keychain", category: "resin-keychains",
    price: 750, oldPrice: 900, colors: ["Pink", "Clear", "Pastel Mix"], sizes: ["Standard"],
    stock: 18, tags: ["resin", "heart", "keychain"], badges: [],
    description: "A translucent heart-shaped resin charm with glitter swirls. Light as a feather and full of sparkle.",
    deliveryDays: "2-4", rating: 4.5,
    images: [SB_IMG("1606760227091-3dd870d97f1d"), SB_IMG("1584344533721-8ebe3bcd56c0")],
    reviews: [{ name: "Laiba J.", rating: 4, text: "Pretty sparkle, nice gift." }]
  },
  {
    id: "fb-001", name: "Blush Rose Hand Bouquet", category: "flower-bouquets",
    price: 2200, oldPrice: 2600, colors: ["Blush Pink", "Soft Peach", "Ivory"], sizes: ["Small", "Medium", "Large"],
    stock: 8, tags: ["rose", "bouquet", "fresh"], badges: ["Best Seller"],
    description: "A hand-tied bouquet of blush roses, baby's breath and eucalyptus wrapped in cream kraft paper and satin ribbon.",
    deliveryDays: "1-2", rating: 4.9,
    images: [SB_IMG("1562690868-60bbe7293e94"), SB_IMG("1487530811176-3780de880c2d")],
    reviews: [
      { name: "Hina B.", rating: 5, text: "Looked like a luxury florist bouquet!" },
      { name: "Komal D.", rating: 5, text: "Fresh and fragrant. Lovely packaging." }
    ]
  },
  {
    id: "fb-002", name: "Pastel Tulip Bouquet", category: "flower-bouquets",
    price: 1900, oldPrice: 2200, colors: ["Pastel Mix", "Pink & White"], sizes: ["Small", "Medium"],
    stock: 11, tags: ["tulip", "bouquet", "spring"], badges: ["New"],
    description: "Soft pastel tulips arranged in a wrap of pearl-coloured paper. A fresh spring feeling in every bunch.",
    deliveryDays: "1-2", rating: 4.7,
    images: [SB_IMG("1490750967868-88aa4486c946"), SB_IMG("1487530811176-3780de880c2d")],
    reviews: [{ name: "Amna Q.", rating: 5, text: "Beautiful colours, perfect gift." }]
  },
  {
    id: "cfb-001", name: "Crochet Rose Bouquet", category: "crochet-flower-bouquets",
    price: 3200, oldPrice: 3800, colors: ["Pink", "Red", "Lilac"], sizes: ["Small", "Medium", "Large"],
    stock: 6, tags: ["crochet", "rose", "bouquet"], badges: ["Trending"],
    description: "Handcrafted crochet roses that never wilt. Each petal is stitched by hand and tied with a satin ribbon.",
    deliveryDays: "4-6", rating: 4.8,
    images: [SB_IMG("1487530811176-3780de880c2d"), SB_IMG("1562690868-60bbe7293e94")],
    reviews: [{ name: "Rabia F.", rating: 5, text: "Gorgeous and lasts forever!" }]
  },
  {
    id: "cfb-002", name: "Crochet Sunflower Mini Bouquet", category: "crochet-flower-bouquets",
    price: 1800, oldPrice: 2100, colors: ["Yellow", "Cream"], sizes: ["Small"],
    stock: 14, tags: ["crochet", "sunflower", "mini"], badges: [],
    description: "A mini bouquet of crochet sunflowers. Bright, cheerful and a perfect desk or shelf decor.",
    deliveryDays: "4-6", rating: 4.6,
    images: [SB_IMG("1462275646964-a0e3386b89fa"), SB_IMG("1487530811176-3780de880c2d")],
    reviews: [{ name: "Sadia I.", rating: 4, text: "Very cute and cheerful." }]
  },
  {
    id: "afb-001", name: "Artificial Peony Bouquet", category: "artificial-flower-bouquets",
    price: 2700, oldPrice: 3100, colors: ["Blush", "White", "Burgundy"], sizes: ["Medium", "Large"],
    stock: 10, tags: ["artificial", "peony", "bouquet"], badges: ["Best Seller"],
    description: "Realistic silk peonies with soft leaves. Zero watering, endless beauty, ideal for home or as a gift.",
    deliveryDays: "2-4", rating: 4.7,
    images: [SB_IMG("1487530811176-3780de880c2d"), SB_IMG("1490750967868-88aa4486c946")],
    reviews: [{ name: "Iqra W.", rating: 5, text: "Looks almost real. Very elegant." }]
  },
  {
    id: "afb-002", name: "Faux Lavender Bundle", category: "artificial-flower-bouquets",
    price: 1400, oldPrice: 1650, colors: ["Lavender", "Lilac"], sizes: ["Standard"],
    stock: 22, tags: ["artificial", "lavender", "dried"], badges: [],
    description: "A fragrance-free faux lavender bundle that smells like a calm summer garden. Long lasting and easy to style.",
    deliveryDays: "2-4", rating: 4.5,
    images: [SB_IMG("1462275646964-a0e3386b89fa"), SB_IMG("1487530811176-3780de880c2d")],
    reviews: [{ name: "Shazia L.", rating: 4, text: "Beautiful lavender tone." }]
  },
  {
    id: "cg-001", name: "Name Engraved Acrylic Plaque", category: "customized-gifts",
    price: 1600, oldPrice: 1900, colors: ["Pastel Pink", "Lavender", "Cream"], sizes: ["Small", "Medium"],
    stock: 16, tags: ["custom", "name", "acrylic"], badges: ["Personalized"],
    description: "A custom acrylic plaque with your name or message in elegant script. Send us the text at checkout.",
    deliveryDays: "4-6", rating: 4.8,
    images: [SB_IMG("1513475382585-d06e58bcb0e0"), SB_IMG("1549465220-1a8b9238cd48")],
    reviews: [{ name: "Anum G.", rating: 5, text: "She cried happy tears. Thank you!" }]
  },
  {
    id: "bd-001", name: "Birthday Pastel Surprise Set", category: "birthday-gifts",
    price: 3500, oldPrice: 4100, colors: ["Pastel Mix"], sizes: ["Standard"],
    stock: 7, tags: ["birthday", "set", "gift"], badges: ["Trending"],
    description: "A birthday set with a mini bouquet, keychain, sticker sheet and handwritten card in a pastel box.",
    deliveryDays: "3-5", rating: 4.9,
    images: [SB_IMG("1513885535751-8b9238bd345a"), SB_IMG("1464349095431-e9a21285b5f3")],
    reviews: [{ name: "Mehwish K.", rating: 5, text: "Best birthday surprise ever!" }]
  },
  {
    id: "an-001", name: "Anniversary Rose & Photo Frame", category: "anniversary-gifts",
    price: 2900, oldPrice: 3400, colors: ["Blush", "Gold"], sizes: ["Small", "Medium"],
    stock: 5, tags: ["anniversary", "frame", "rose"], badges: ["Best Seller"],
    description: "A slim photo frame with a single preserved rose and a personalised note. A memory worth keeping.",
    deliveryDays: "3-5", rating: 4.8,
    images: [SB_IMG("1518199266791-5375a83190b7"), SB_IMG("1487530811176-3780de880c2d")],
    reviews: [{ name: "Saba H.", rating: 5, text: "Our anniversary was made!" }]
  },
  {
    id: "fg-001", name: "Bestie Friendship Keychain Pair", category: "friendship-gifts",
    price: 990, oldPrice: 1200, colors: ["Pink & Lilac", "Pearl & Cream"], sizes: ["Pair"],
    stock: 19, tags: ["friendship", "pair", "keychain"], badges: ["New"],
    description: "Two matching charms, one for you and one for your bestie. Little halves of one big friendship.",
    deliveryDays: "2-4", rating: 4.7,
    images: [SB_IMG("1529333166437-7750a6dd5a70"), SB_IMG("1606760227091-3dd870d97f1d")],
    reviews: [{ name: "Tooba A.", rating: 5, text: "My bestie and I love them!" }]
  },
  {
    id: "cp-001", name: "Couple Matching Keychains", category: "couple-gifts",
    price: 1150, oldPrice: 1350, colors: ["Pink", "Blue", "Lavender"], sizes: ["Pair"],
    stock: 13, tags: ["couple", "matching", "keychain"], badges: [],
    description: "Matching heart keychains for two. One says yes, one says forever. Sold as a pair.",
    deliveryDays: "2-4", rating: 4.6,
    images: [SB_IMG("1518199266791-5375a83190b7"), SB_IMG("1529333166437-7750a6dd5a70")],
    reviews: [{ name: "Kinza P.", rating: 4, text: "Cute matching set." }]
  },
  {
    id: "gh-001", name: "Luxury Gift Hamper", category: "gift-hampers",
    price: 5500, oldPrice: 6500, colors: ["Pastel Pink", "Cream"], sizes: ["Medium", "Large"],
    stock: 4, tags: ["hamper", "luxury", "gift"], badges: ["Best Seller"],
    description: "A premium hamper with a bouquet, chocolates, candles, a keychain and a handwritten card in a ribbon-tied box.",
    deliveryDays: "4-6", rating: 4.9,
    images: [SB_IMG("1513885535751-8b9238bd345a"), SB_IMG("1549465220-1a8b9238cd48")],
    reviews: [{ name: "Javeria T.", rating: 5, text: "Stunning. Worth every rupee." }]
  },
  {
    id: "ca-001", name: "Pastel Phone Charm Set", category: "cute-accessories",
    price: 620, oldPrice: 800, colors: ["Pastel Mix"], sizes: ["Set of 3"],
    stock: 30, tags: ["phone", "charm", "accessory"], badges: ["New"],
    description: "Three mini charms for your phone or bag: a bow, a star and a cloud. Easy to clip on and swap.",
    deliveryDays: "2-4", rating: 4.5,
    images: [SB_IMG("1606760227091-3dd870d97f1d"), SB_IMG("1584344533721-8ebe3bcd56c0")],
    reviews: [{ name: "Warda Z.", rating: 4, text: "So cute, perfect size." }]
  },
  {
    id: "msb-001", name: "Mini Surprise Box", category: "mini-surprise-boxes",
    price: 1300, oldPrice: 1550, colors: ["Pink", "White"], sizes: ["Standard"],
    stock: 17, tags: ["surprise", "box", "mini"], badges: ["Trending"],
    description: "A tiny pastel box with a mini flower, sticker, candy and a note. Small size, big smiles.",
    deliveryDays: "2-4", rating: 4.7,
    images: [SB_IMG("1513885535751-8b9238bd345a"), SB_IMG("1464349095431-e9a21285b5f3")],
    reviews: [{ name: "Ruqayya M.", rating: 5, text: "Opened it and squealed!" }]
  },
  {
    id: "pgb-001", name: "Personalized Name Gift Box", category: "personalized-gift-boxes",
    price: 2400, oldPrice: 2800, colors: ["Blush", "Lavender", "Cream"], sizes: ["Small", "Medium"],
    stock: 9, tags: ["personalized", "box", "name"], badges: ["Personalized"],
    description: "A pastel gift box with your name printed on a ribbon tag and a custom message card inside.",
    deliveryDays: "3-5", rating: 4.8,
    images: [SB_IMG("1549465220-1a8b9238cd48"), SB_IMG("1513475382585-d06e58bcb0e0")],
    reviews: [{ name: "Nimra O.", rating: 5, text: "Name tag was beautifully done." }]
  }
];

/* Build final products with computed discount */
window.SB_PRODUCTS = SB_RAW_PRODUCTS.map((p) => ({
  ...p,
  discountPercent: Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
}));

window.SB_getProduct = (id) => window.SB_PRODUCTS.find((p) => p.id === id);
window.SB_getCategory = (slug) => window.SB_CATEGORIES.find((c) => c.slug === slug);
window.SB_formatPKR = (n) => "Rs. " + Number(n).toLocaleString("en-PK");