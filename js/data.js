/* ==========================================================
   ShopBloomie.pk — Product catalog & shared helpers
   Exposes a single global namespace: window.SB
   (SB_* aliases are kept so older code keeps working.)
   ========================================================== */

(function (global) {
  "use strict";

  /* ---------- Helpers ---------- */
  function img(id, w) {
    w = w || 900;
    return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + w + "&q=80";
  }

  function formatPKR(n) {
    return "Rs. " + Number(n).toLocaleString("en-PK");
  }

  /* ---------- Categories ---------- */
  var categories = [
    { slug: "handmade-keychains",       name: "Handmade Keychains",       icon: "🔑", blurb: "Tiny charms made with love" },
    { slug: "crochet-keychains",        name: "Crochet Keychains",        icon: "🧶", blurb: "Soft, cuddly crochet charms" },
    { slug: "resin-keychains",          name: "Resin Keychains",          icon: "✨", blurb: "Glossy, glittery resin art" },
    { slug: "flower-bouquets",          name: "Flower Bouquets",          icon: "💐", blurb: "Fresh-look blooms for every mood" },
    { slug: "crochet-flower-bouquets",  name: "Crochet Flower Bouquets",  icon: "🌸", blurb: "Bouquets that never wilt" },
    { slug: "artificial-flower-bouquets", name: "Artificial Flower Bouquets", icon: "🌷", blurb: "Lasting beauty, zero fuss" },
    { slug: "customized-gifts",         name: "Customized Gifts",         icon: "🎀", blurb: "Made just for them" },
    { slug: "birthday-gifts",           name: "Birthday Gifts",           icon: "🎂", blurb: "Celebrate in pastel style" },
    { slug: "anniversary-gifts",        name: "Anniversary Gifts",        icon: "💕", blurb: "Love that keeps blooming" },
    { slug: "friendship-gifts",         name: "Friendship Gifts",         icon: "👯", blurb: "For your favourite people" },
    { slug: "couple-gifts",             name: "Couple Gifts",             icon: "💑", blurb: "Matching hearts, sweet moments" },
    { slug: "gift-hampers",             name: "Gift Hampers",             icon: "🧺", blurb: "All-in-one gifting bundles" },
    { slug: "cute-accessories",         name: "Cute Accessories",         icon: "🎧", blurb: "Little extras with big charm" },
    { slug: "mini-surprise-boxes",      name: "Mini Surprise Boxes",      icon: "🎁", blurb: "Tiny boxes, huge smiles" },
    { slug: "personalized-gift-boxes",  name: "Personalized Gift Boxes",  icon: "📦", blurb: "Your name, your story" }
  ];

  /* ---------- Products (sample catalog) ---------- */
  var products = [
    {
      id: "kc-001", slug: "pastel-bunny-keychain", name: "Pastel Bunny Keychain",
      category: "handmade-keychains", price: 650, oldPrice: 850,
      badge: "Best Seller", isNew: false, trending: true, personalized: false, rating: 4.9, reviews: 128,
      stock: 24, colors: ["Baby Pink", "Lavender", "Cream"], sizes: ["Standard"],
      customizable: true, shortDesc: "A soft handmade bunny charm with a pearl bow.",
      description: "Hand-sculpted bunny keychain finished in a pastel glaze with a tiny pearl bow. Perfect for bags, keys or gifting. Customize the name tag for a personal touch.",
      images: [img("1576091160399-112ba8d25d1d"), img("1607344645866-009c320b63e0"), img("1513475382585-d06e58bcb0e0")],
      reviewList: [
        { name: "Ayesha K.", rating: 5, text: "So cute! Packaging was gorgeous." },
        { name: "Hira M.", rating: 5, text: "Exactly like the picture, very soft." }
      ]
    },
    {
      id: "kc-002", slug: "crochet-strawberry-keychain", name: "Crochet Strawberry Keychain",
      category: "crochet-keychains", price: 480, oldPrice: 600,
      badge: "New", isNew: true, trending: true, personalized: false, rating: 4.8, reviews: 64,
      stock: 15, colors: ["Red", "Pink"], sizes: ["Small", "Medium"],
      customizable: false, shortDesc: "Sweet crochet strawberry with a leaf crown.",
      description: "Lovingly crocheted strawberry keychain using soft cotton yarn. A fruity little accessory for your keys or bag.",
      images: [img("1606813907291-d86efa9b94db"), img("1576091160399-112ba8d25d1d")],
      reviewList: [{ name: "Sara R.", rating: 5, text: "Adorable and well stitched!" }]
    },
    {
      id: "kc-003", slug: "resin-star-keychain", name: "Resin Star Keychain",
      category: "resin-keychains", price: 720, oldPrice: 900,
      badge: "Trending", isNew: false, trending: true, personalized: true, rating: 4.7, reviews: 52,
      stock: 9, colors: ["Lavender", "Gold Glitter"], sizes: ["Standard"],
      customizable: true, shortDesc: "Glossy resin star with glitter and dried petals.",
      description: "Clear resin keychain filled with gold glitter and real dried petals. Add an initial to personalize it.",
      images: [img("1611085583191-a2e07b27b5a7"), img("1513475382585-d06e58bcb0e0")],
      reviewList: [{ name: "Zara T.", rating: 4, text: "Pretty shine, gift was loved." }]
    },
    {
      id: "fb-001", slug: "blush-rose-bouquet", name: "Blush Rose Bouquet",
      category: "flower-bouquets", price: 2400, oldPrice: 2900,
      badge: "Best Seller", isNew: false, trending: false, personalized: false, rating: 4.9, reviews: 210,
      stock: 6, colors: ["Blush Pink", "Cream"], sizes: ["Small", "Large"],
      customizable: true, shortDesc: "Fresh roses wrapped in pastel tissue and ribbon.",
      description: "A romantic bouquet of fresh blush roses, styled with greenery and wrapped in premium pastel paper. Add a handwritten card.",
      images: [img("1526047932273-341f2a7631f9"), img("1563241527-3004b7be0ffd")],
      reviewList: [{ name: "Maha J.", rating: 5, text: "Roses were fresh and fragrant!" }]
    },
    {
      id: "cb-001", slug: "crochet-tulip-bouquet", name: "Crochet Tulip Bouquet",
      category: "crochet-flower-bouquets", price: 1850, oldPrice: 2200,
      badge: "New", isNew: true, trending: true, personalized: false, rating: 4.8, reviews: 40,
      stock: 11, colors: ["Pink", "Lavender", "White"], sizes: ["Medium"],
      customizable: true, shortDesc: "Handcrafted crochet tulips that last forever.",
      description: "Five crochet tulips hand-stitched in soft cotton, arranged in a keepsake wrap. No watering needed!",
      images: [img("1490750967868-88aa4486c946"), img("1518895949257-7621c3c786d7")],
      reviewList: [{ name: "Noor A.", rating: 5, text: "Looks real and so elegant." }]
    },
    {
      id: "ab-001", slug: "artificial-peony-bouquet", name: "Artificial Peony Bouquet",
      category: "artificial-flower-bouquets", price: 1600, oldPrice: 1900,
      badge: "Sale", isNew: false, trending: false, personalized: false, rating: 4.6, reviews: 77,
      stock: 18, colors: ["Peach", "Blush"], sizes: ["Medium", "Large"],
      customizable: false, shortDesc: "Lush silk peonies that look freshly picked.",
      description: "High-quality silk peonies with realistic texture. Dust-resistant and perfect for home decor or gifting.",
      images: [img("1487530811176-3780de880c2d"), img("1490750967868-88aa4486c946")],
      reviewList: [{ name: "Fatima S.", rating: 4, text: "Very realistic, lovely colours." }]
    },
    {
      id: "cg-001", slug: "name-engraved-mug", name: "Name Engraved Mug",
      category: "customized-gifts", price: 1200, oldPrice: 1450,
      badge: "Personalized", isNew: false, trending: false, personalized: true, rating: 4.8, reviews: 90,
      stock: 30, colors: ["Pastel Pink", "White"], sizes: ["11oz"],
      customizable: true, shortDesc: "Ceramic mug with a name and heart design.",
      description: "A soft pastel ceramic mug personalized with any name and a heart motif. Dishwasher-safe.",
      images: [img("1514228742587-6b1558fcca3d"), img("1517256064527-09c73fc73e38")],
      reviewList: [{ name: "Bushra L.", rating: 5, text: "The name print is crisp." }]
    },
    {
      id: "bd-001", slug: "birthday-glam-box", name: "Birthday Glam Box",
      category: "birthday-gifts", price: 2100, oldPrice: 2500,
      badge: "Trending", isNew: false, trending: true, personalized: false, rating: 4.9, reviews: 150,
      stock: 8, colors: ["Pink", "Gold"], sizes: ["Standard"],
      customizable: true, shortDesc: "Birthday box with candles, cards and treats.",
      description: "A celebration box with a mini bouquet, sweet treats, candles and a personalized card.",
      images: [img("1513885535751-8b9238bd345a"), img("1464349095431-e9a21285b5f3")],
      reviewList: [{ name: "Iqra B.", rating: 5, text: "Birthday girl was thrilled!" }]
    },
    {
      id: "an-001", slug: "anniversary-heart-hamper", name: "Anniversary Heart Hamper",
      category: "anniversary-gifts", price: 3200, oldPrice: 3800,
      badge: "Best Seller", isNew: false, trending: false, personalized: true, rating: 4.9, reviews: 118,
      stock: 5, colors: ["Blush", "Cream"], sizes: ["Large"],
      customizable: true, shortDesc: "Hamper with roses, chocolates and a love note.",
      description: "Luxurious anniversary hamper with flowers, chocolates, a keepsake and a custom love note.",
      images: [img("1518199266791-5375a83190b7"), img("1526047932273-341f2a7631f9")],
      reviewList: [{ name: "Saba Y.", rating: 5, text: "Made our anniversary magical." }]
    },
    {
      id: "fg-001", slug: "bestie-charm-set", name: "Bestie Charm Set",
      category: "friendship-gifts", price: 900, oldPrice: 1100,
      badge: "Sale", isNew: false, trending: true, personalized: false, rating: 4.7, reviews: 66,
      stock: 20, colors: ["Pink", "Lavender"], sizes: ["Set of 2"],
      customizable: false, shortDesc: "Matching keychains for your bestie.",
      description: "A pair of matching handmade charms, perfect for best friends to share.",
      images: [img("1607344645866-009c320b63e0"), img("1576091160399-112ba8d25d1d")],
      reviewList: [{ name: "Komal D.", rating: 5, text: "My bestie loved it!" }]
    },
    {
      id: "cp-001", slug: "couple-heart-keychains", name: "Couple Heart Keychains",
      category: "couple-gifts", price: 1100, oldPrice: 1300,
      badge: "Personalized", isNew: true, trending: false, personalized: true, rating: 4.8, reviews: 58,
      stock: 14, colors: ["Pink & Lavender"], sizes: ["Set of 2"],
      customizable: true, shortDesc: "Two halves of a heart, engraved with your names.",
      description: "A matching pair of heart charms. Add initials or a short date to make them unique.",
      images: [img("1516589178581-6cd7833ae3b2"), img("1607344645866-009c320b63e0")],
      reviewList: [{ name: "Anam F.", rating: 5, text: "Sweetest couple gift ever." }]
    },
    {
      id: "gh-001", slug: "pastel-gift-hamper", name: "Pastel Gift Hamper",
      category: "gift-hampers", price: 3800, oldPrice: 4500,
      badge: "Trending", isNew: false, trending: true, personalized: false, rating: 4.8, reviews: 88,
      stock: 7, colors: ["Pastel Mix"], sizes: ["Large"],
      customizable: true, shortDesc: "Hamper with bouquet, keychains and sweets.",
      description: "A complete gifting bundle with a mini bouquet, two keychains, sweets and a ribbon-wrapped box.",
      images: [img("1513201099705-a9746e1e201f"), img("1513885535751-8b9238bd345a")],
      reviewList: [{ name: "Rimsha P.", rating: 5, text: "Everything was beautifully packed." }]
    },
    {
      id: "ca-001", slug: "cute-bow-hair-clips", name: "Cute Bow Hair Clips",
      category: "cute-accessories", price: 350, oldPrice: 450,
      badge: "New", isNew: true, trending: false, personalized: false, rating: 4.6, reviews: 45,
      stock: 40, colors: ["Pink", "Lavender", "Cream"], sizes: ["Set of 3"],
      customizable: false, shortDesc: "Soft bow clips for everyday cuteness.",
      description: "Set of three satin bow hair clips in pastel shades. Lightweight and comfortable.",
      images: [img("1522335789203-aabd1fc54bc9"), img("1487412720507-e7ab37603c6f")],
      reviewList: [{ name: "Laiba H.", rating: 4, text: "So cute, very light." }]
    },
    {
      id: "ms-001", slug: "mini-surprise-box", name: "Mini Surprise Box",
      category: "mini-surprise-boxes", price: 750, oldPrice: 950,
      badge: "Best Seller", isNew: false, trending: false, personalized: false, rating: 4.9, reviews: 175,
      stock: 22, colors: ["Pastel Pink"], sizes: ["Mini"],
      customizable: false, shortDesc: "A tiny box packed with surprises.",
      description: "Open the pastel box to discover a mini charm, a sticker and a sweet treat.",
      images: [img("1513201099705-a9746e1e201f"), img("1549465220-1a8b9238cd48")],
      reviewList: [{ name: "Hafsa N.", rating: 5, text: "Tiny box, huge smile!" }]
    },
    {
      id: "pg-001", slug: "personalized-name-gift-box", name: "Personalized Name Gift Box",
      category: "personalized-gift-boxes", price: 2300, oldPrice: 2700,
      badge: "Personalized", isNew: false, trending: true, personalized: true, rating: 4.9, reviews: 96,
      stock: 12, colors: ["Pink", "Cream", "Lavender"], sizes: ["Medium"],
      customizable: true, shortDesc: "A keepsake box printed with the recipient's name.",
      description: "Pastel keepsake box with a custom name plate, a mini bouquet and personalized card.",
      images: [img("1549465220-1a8b9238cd48"), img("1513885535751-8b9238bd345a")],
      reviewList: [{ name: "Maryam G.", rating: 5, text: "The name plate is gorgeous." }]
    }
  ];

  /* ---------- Lookup helpers ---------- */
  function getProduct(idOrSlug) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === idOrSlug || products[i].slug === idOrSlug) return products[i];
    }
    return null;
  }

  function getCategory(slug) {
    for (var i = 0; i < categories.length; i++) {
      if (categories[i].slug === slug) return categories[i];
    }
    return null;
  }

  /* ---------- Single namespace ---------- */
  var SB = {
    brand: "ShopBloomie.pk",
    tagline: "Little Things, Big Smiles!",
    freeDeliveryMin: 3000,
    categories: categories,
    products: products,
    img: img,
    formatPKR: formatPKR,
    getProduct: getProduct,
    getCategory: getCategory
  };

  global.SB = SB;

  /* Backwards-compatible aliases used by js/main.js and older pages */
  global.SB_IMG = img;
  global.SB_formatPKR = formatPKR;
  global.SB_getProduct = getProduct;
  global.SB_getCategory = getCategory;
})(window);