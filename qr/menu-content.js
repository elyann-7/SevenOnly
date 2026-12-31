/* SEVEN QR menu: names, prices, descriptions and photos.
   To change a price: find the dish and edit the number after "price" (8500 = 8,500 IQD).
   null = "Price coming soon".  "soldOut": true = shows Sold out.  "visible": false = hidden. */
window.SEVEN_MENU_PUBLISHED = {
  "version": 2,
  "brand": {
    "logo": "seven-logo-red.png",
    "logoWhite": "seven-logo-white.png"
  },
  "welcome": {
    "video": "menu-film-phone.mp4",
    "videoWide": "menu-film-wide.mp4",
    "poster": "../assets/hero-still-phone.webp",
    "posterWide": "../assets/hero-still-wide.webp"
  },
  "look": {
    "red": "#b71923",
    "showStats": false,
    "showLanguages": true
  },
  "banner": {
    "seconds": 1,
    "photos": [
      {
        "image": "../assets/menu-slide-bun.webp",
        "visible": true
      },
      {
        "image": "../assets/menu-slide-bite.webp",
        "visible": true
      },
      {
        "image": "../assets/menu-slide-smash.webp",
        "visible": true
      },
      {
        "image": "../assets/menu-slide-sevenkie.webp",
        "visible": true
      },
      {
        "image": "../assets/menu-slide-beef.webp",
        "visible": true
      },
      {
        "image": "../assets/menu-slide-wrapped.webp",
        "visible": true
      },
      {
        "image": "../assets/menu-slide-shake.webp",
        "visible": true
      }
    ]
  },
  "categories": [
    {
      "id": "beef",
      "icon": "burger",
      "visible": true,
      "name": {
        "en": "Beef",
        "ckb": "گۆشت",
        "ar": "لحم"
      },
      "parts": [],
      "items": [
        {
          "id": "sevens-classic",
          "name": {
            "en": "Seven's Classic",
            "ckb": "کلاسیکی سێڤن",
            "ar": "كلاسيك سفن"
          },
          "description": {
            "en": "Juicy smashed beef with melted cheddar, pickles, onion, tomato, fresh lettuce and our Classic sauce.",
            "ckb": "گۆشتی مانگای پانکراو لەگەڵ چێدەری تواوە، خەیارشۆر، پیاز، تەماتە، کاهووی تازە و سۆسی کلاسیکی خۆمان.",
            "ar": "لحم بقري مهروس مع جبنة شيدر ذائبة، مخلل، بصل، طماطم، خس طازج وصلصتنا الكلاسيكية."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-classic-burger.webp",
          "imageFit": "cover",
          "part": "",
          "price": 8750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "truffle-smash",
          "name": {
            "en": "Truffle Smash",
            "ckb": "ترەفڵ سماش",
            "ar": "ترافل سماش"
          },
          "description": {
            "en": "Smashed beef with Swiss cheese, sautéed mushrooms, Parmesan, fresh rocca, crispy onions and creamy truffle sauce.",
            "ckb": "گۆشتی مانگای پانکراو لەگەڵ پەنیری سویسری، قارچکی سوورکراو، پارمێزان، ڕۆکای تازە، پیازی ترسکە و سۆسی کرێمی ترەفڵ.",
            "ar": "لحم بقري مهروس مع جبنة سويسرية، فطر سوتيه، بارميزان، جرجير طازج، بصل مقرمش وصلصة ترافل كريمية."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-truffle-burger.webp",
          "imageFit": "cover",
          "part": "",
          "price": 9750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "smokey-smash",
          "name": {
            "en": "Smokey Smash",
            "ckb": "سمۆکی سماش",
            "ar": "سموكي سماش"
          },
          "description": {
            "en": "Smashed beef with melted cheddar, beef bacon, crispy onions, lettuce and smoky BBQ sauce.",
            "ckb": "گۆشتی مانگای پانکراو لەگەڵ چێدەری تواوە، بەیکنی مانگا، پیازی ترسکە، کاهوو و سۆسی باربیکیوی دووکەڵاوی.",
            "ar": "لحم بقري مهروس مع جبنة شيدر ذائبة، بيكن بقري، بصل مقرمش، خس وصلصة باربكيو مدخنة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-bbq-burger.webp",
          "imageFit": "cover",
          "part": "",
          "price": 8750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "hot-seven",
          "name": {
            "en": "Hot Seven",
            "ckb": "هۆت سێڤن",
            "ar": "هوت سفن"
          },
          "description": {
            "en": "Beef smashed with jalapeño, melted cheddar, tangy pickles, lettuce and spicy mayo.",
            "ckb": "گۆشتی مانگای پانکراو لەگەڵ هالاپینۆ، چێدەری تواوە، خەیارشۆر، کاهوو و مایۆنێزی توون.",
            "ar": "لحم بقري مهروس مع هالبينو، جبنة شيدر ذائبة، مخلل، خس ومايونيز حار."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-spicy-burger.webp",
          "imageFit": "cover",
          "part": "",
          "price": 8750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        }
      ]
    },
    {
      "id": "chick",
      "icon": "chicken",
      "visible": true,
      "name": {
        "en": "Chicken",
        "ckb": "مریشک",
        "ar": "دجاج"
      },
      "parts": [],
      "items": [
        {
          "id": "crispy-sandwich",
          "name": {
            "en": "Crispy Sandwich",
            "ckb": "کریسپی ساندویچ",
            "ar": "كرسبي ساندويتش"
          },
          "description": {
            "en": "Crispy chicken breast with cheddar, tomato, crunchy iceberg and mayo in a buttery toasted bun.",
            "ckb": "سنگی مریشکی ترسکە لەگەڵ چێدەر، تەماتە، کاهووی ئایسبێرگ و مایۆنێز لە نانێکی برژاوی بە کەرە.",
            "ar": "صدر دجاج مقرمش مع شيدر، طماطم، خس آيسبرغ ومايونيز في خبز محمص بالزبدة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-chicken-sandwich.webp",
          "imageFit": "cover",
          "part": "",
          "price": 7500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "seven-wrap",
          "name": {
            "en": "Seven Wrap",
            "ckb": "سێڤن ڕاپ",
            "ar": "سفن راب"
          },
          "description": {
            "en": "Crispy chicken strips with cheddar, tomato, crunchy iceberg and pepper mayo in a soft tortilla.",
            "ckb": "ستریپسی مریشکی ترسکە لەگەڵ چێدەر، تەماتە، کاهووی ئایسبێرگ و مایۆنێزی بیبەر لە تۆرتیلای نەرم.",
            "ar": "شرائح دجاج مقرمشة مع شيدر، طماطم، خس آيسبرغ ومايونيز بالفلفل في خبز تورتيلا طري."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-chicken-wrap.webp",
          "imageFit": "cover",
          "part": "",
          "price": 6000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "golden-strips",
          "name": {
            "en": "Golden Strips",
            "ckb": "گۆڵدن ستریپس",
            "ar": "غولدن ستربس"
          },
          "description": {
            "en": "Golden, crunchy strips of tender chicken.",
            "ckb": "ستریپسی مریشکی نەرم، زێڕین و ترسکە.",
            "ar": "شرائح دجاج طرية، ذهبية ومقرمشة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-chicken-strips.webp",
          "imageFit": "cover",
          "part": "",
          "price": 7500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false,
          "pieces": 5
        }
      ]
    },
    {
      "id": "dipped-wings",
      "icon": "wings",
      "visible": true,
      "name": {
        "en": "Dipped Wings",
        "ckb": "باڵی مریشک بە سۆس",
        "ar": "أجنحة بالصلصة"
      },
      "parts": [],
      "items": [
        {
          "id": "wings-sweet-chilli",
          "name": {
            "en": "Sweet Chilli",
            "ckb": "سویت چیلی",
            "ar": "سويت تشيلي"
          },
          "description": {
            "en": "Crispy wings in a sweet, sticky chilli sauce.",
            "ckb": "باڵی مریشکی ترسکە لە سۆسی چیلی شیریندا.",
            "ar": "أجنحة مقرمشة بصلصة التشيلي الحلوة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-wings-sweet-chilli.webp",
          "imageFit": "cover",
          "part": "",
          "price": 6500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false,
          "pieces": 5
        },
        {
          "id": "wings-bbq",
          "name": {
            "en": "BBQ",
            "ckb": "باربیکیو",
            "ar": "باربكيو"
          },
          "description": {
            "en": "Crispy wings in a smoky BBQ sauce.",
            "ckb": "باڵی مریشکی ترسکە لە سۆسی باربیکیوی دووکەڵاویدا.",
            "ar": "أجنحة مقرمشة بصلصة الباربكيو المدخنة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-wings-bbq.webp",
          "imageFit": "cover",
          "part": "",
          "price": 6500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false,
          "pieces": 5
        },
        {
          "id": "wings-honey-mustard",
          "name": {
            "en": "Honey Mustard",
            "ckb": "خەردەل و هەنگوین",
            "ar": "خردل بالعسل"
          },
          "description": {
            "en": "Crispy wings in a sweet and tangy honey mustard sauce.",
            "ckb": "باڵی مریشکی ترسکە لە سۆسی خەردەل و هەنگویندا.",
            "ar": "أجنحة مقرمشة بصلصة الخردل بالعسل."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-wings-honey-mustard.webp",
          "imageFit": "cover",
          "part": "",
          "price": 6500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false,
          "pieces": 5
        }
      ]
    },
    {
      "id": "side",
      "icon": "sides",
      "visible": true,
      "name": {
        "en": "Side",
        "ckb": "لاوەکی",
        "ar": "جانبية"
      },
      "parts": [],
      "items": [
        {
          "id": "fries",
          "name": {
            "en": "Fries",
            "ckb": "پەتاتەی سوورکراو",
            "ar": "بطاطا مقلية"
          },
          "description": {
            "en": "Golden, crispy and served hot.",
            "ckb": "زێڕین، ترسکە و گەرم.",
            "ar": "ذهبية، مقرمشة وساخنة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-fries.webp",
          "imageFit": "cover",
          "part": "",
          "price": 3000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "scooper-fries",
          "name": {
            "en": "Scooper Fries",
            "ckb": "سکووپەر فرایز",
            "ar": "سكوبر فرايز"
          },
          "description": {
            "en": "Curved, golden potatoes made for dipping.",
            "ckb": "پەتاتەی زێڕینی چەماوە، گونجاو بۆ سۆس.",
            "ar": "بطاطا ذهبية مقوّسة، مثالية للتغميس."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-dipper-fries.webp",
          "imageFit": "cover",
          "part": "",
          "price": 4750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "twister-fries",
          "name": {
            "en": "Twister Fries",
            "ckb": "تویستەر فرایز",
            "ar": "تويستر فرايز"
          },
          "description": {
            "en": "Golden, crispy curly fries.",
            "ckb": "پەتاتەی لوولی زێڕین و ترسکە.",
            "ar": "بطاطا حلزونية ذهبية ومقرمشة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-twister-fries.webp",
          "imageFit": "cover",
          "part": "",
          "price": 3500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "onion-rings",
          "name": {
            "en": "Onion Rings",
            "ckb": "ئەڵقەی پیاز",
            "ar": "حلقات البصل"
          },
          "description": {
            "en": "Sweet onion in a crunchy golden coating.",
            "ckb": "پیازی شیرین بە ڕووپۆشێکی زێڕینی ترسکە.",
            "ar": "بصل حلو بطبقة ذهبية مقرمشة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-onion-rings.webp",
          "imageFit": "cover",
          "part": "",
          "price": 3500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false,
          "pieces": 6
        },
        {
          "id": "seven-pops",
          "name": {
            "en": "Seven Pops",
            "ckb": "سێڤن پۆپس",
            "ar": "سفن بوبس"
          },
          "description": {
            "en": "Golden, crispy bites with melted cheese and jalapeño inside.",
            "ckb": "پارچەی زێڕین و ترسکە، ناوەوەی پەنیری تواوە و هالاپینۆ.",
            "ar": "قطع ذهبية مقرمشة بداخلها جبن ذائب وهالبينو."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-seven-pops-cup.webp",
          "imageFit": "cover",
          "part": "",
          "price": 4750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false,
          "pieces": 5
        }
      ]
    },
    {
      "id": "homemade-sauce",
      "icon": "sauces",
      "visible": true,
      "name": {
        "en": "Homemade Sauce",
        "ckb": "سۆسی ماڵەوە",
        "ar": "صلصات منزلية"
      },
      "parts": [],
      "items": [
        {
          "id": "sauce-bbq",
          "name": {
            "en": "BBQ",
            "ckb": "باربیکیو",
            "ar": "باربكيو"
          },
          "description": {
            "en": "Dark, smoky and sweet.",
            "ckb": "تۆخ، دووکەڵاوی و شیرین.",
            "ar": "داكنة، مدخنة وحلوة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sauce-bbq.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sauce-honey-mustard",
          "name": {
            "en": "Honey Mustard",
            "ckb": "خەردەل و هەنگوین",
            "ar": "خردل بالعسل"
          },
          "description": {
            "en": "Sweet, tangy and smooth.",
            "ckb": "شیرین، مزر و نەرم.",
            "ar": "حلوة، منعشة وناعمة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sauce-honey-mustard.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sauce-garlic-mayo",
          "name": {
            "en": "Garlic Mayo",
            "ckb": "مایۆنێزی سیر",
            "ar": "مايونيز بالثوم"
          },
          "description": {
            "en": "Creamy, garlicky and smooth.",
            "ckb": "کرێمی، بە تامی سیر و نەرم.",
            "ar": "كريمية، بنكهة الثوم وناعمة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sauce-garlic-mayo.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sauce-spicy-mayo",
          "name": {
            "en": "Spicy Mayo",
            "ckb": "مایۆنێزی توون",
            "ar": "مايونيز حار"
          },
          "description": {
            "en": "Creamy, with a spicy kick.",
            "ckb": "کرێمی، لەگەڵ تامێکی توون.",
            "ar": "كريمية، مع لمسة حارة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sauce-spicy-mayo.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sauce-ranch",
          "name": {
            "en": "Ranch",
            "ckb": "ڕانچ",
            "ar": "رانش"
          },
          "description": {
            "en": "Cool, creamy and herby.",
            "ckb": "سارد، کرێمی و بە گیای بۆندار.",
            "ar": "باردة، كريمية وبالأعشاب."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sauce-ranch.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sauce-cheese",
          "name": {
            "en": "Cheddar Cheese",
            "ckb": "پەنیری چێدەر",
            "ar": "جبنة شيدر"
          },
          "description": {
            "en": "Smooth, rich and cheesy.",
            "ckb": "نەرم، دەوڵەمەند و پڕ پەنیر.",
            "ar": "ناعمة، غنية وبطعم الجبن."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sauce-cheese.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sauce-special",
          "name": {
            "en": "Special Sauce",
            "ckb": "سۆسی تایبەت",
            "ar": "الصلصة الخاصة"
          },
          "description": {
            "en": "Creamy, with herbs.",
            "ckb": "کرێمی، لەگەڵ گیای بۆندار.",
            "ar": "كريمية، بالأعشاب."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sauce-special.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        }
      ]
    },
    {
      "id": "sweet",
      "icon": "ice-cream",
      "visible": true,
      "name": {
        "en": "Sweet",
        "ckb": "شیرینی",
        "ar": "حلويات"
      },
      "parts": [],
      "items": [
        {
          "id": "ice-cream",
          "name": {
            "en": "Ice Cream",
            "ckb": "ئایس کرێم",
            "ar": "آيس كريم"
          },
          "description": {
            "en": "Smooth, cold and creamy.",
            "ckb": "نەرم، سارد و کرێمی.",
            "ar": "ناعم، بارد وكريمي."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-ice-cream.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "shake-vanilla",
          "name": {
            "en": "Vanilla Seven Shake",
            "ckb": "سێڤن شەیکی ڤانیلا",
            "ar": "سفن شيك فانيلا"
          },
          "description": {
            "en": "Cold, creamy vanilla.",
            "ckb": "ڤانیلای سارد و کرێمی.",
            "ar": "فانيلا باردة وكريمية."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-vanilla-shake.webp",
          "imageFit": "cover",
          "part": "",
          "price": 4500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "shake-lotus",
          "name": {
            "en": "Lotus Seven Shake",
            "ckb": "سێڤن شەیکی لۆتس",
            "ar": "سفن شيك لوتس"
          },
          "description": {
            "en": "Creamy, with caramelised Lotus biscuit.",
            "ckb": "کرێمی، لەگەڵ بسکیتی لۆتسی کارامێل.",
            "ar": "كريمي، مع بسكويت لوتس بالكراميل."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-lotus-shake.webp",
          "imageFit": "cover",
          "part": "",
          "price": 4500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "shake-oreo",
          "name": {
            "en": "Oreo Seven Shake",
            "ckb": "سێڤن شەیکی ئۆریۆ",
            "ar": "سفن شيك أوريو"
          },
          "description": {
            "en": "Creamy, with crushed Oreo.",
            "ckb": "کرێمی، لەگەڵ ئۆریۆی وردکراو.",
            "ar": "كريمي، مع أوريو مطحون."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-oreo-shake.webp",
          "imageFit": "cover",
          "part": "",
          "price": 4500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "cookie-cloud",
          "name": {
            "en": "Cookie Cloud",
            "ckb": "کوکی کلاود",
            "ar": "كوكي كلاود"
          },
          "description": {
            "en": "Warm, melty chocolate cookie on cold vanilla ice cream. Hot, cold and sweet in every bite.",
            "ckb": "کوکی چوکلێتی گەرم و تواوە لەسەر ئایس کرێمی ساردی ڤانیلا. گەرم، سارد و شیرین لە هەر پارووێکدا.",
            "ar": "كوكي شوكولاتة دافئة وذائبة على آيس كريم فانيلا بارد. ساخن وبارد وحلو في كل لقمة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sevenkies-on-ice-cream.webp",
          "imageFit": "cover",
          "part": "",
          "price": 5000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sevenkies",
          "name": {
            "en": "Cookie",
            "ckb": "کوکی",
            "ar": "كوكي"
          },
          "description": {
            "en": "Warm, melty and chocolatey, rich and sweet.",
            "ckb": "گەرم، تواوە و چوکلێتی، دەوڵەمەند و شیرین.",
            "ar": "دافئة، ذائبة وغنية بالشوكولاتة."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sevenkies.webp",
          "imageFit": "cover",
          "part": "",
          "price": 3500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        }
      ]
    },
    {
      "id": "kids-meal",
      "icon": "bear",
      "visible": true,
      "name": {
        "en": "Mini Seven Meal",
        "ckb": "مینی سێڤن میڵ",
        "ar": "ميني سفن ميل"
      },
      "parts": [],
      "items": [
        {
          "id": "mini-seven-beef",
          "name": {
            "en": "Mini Seven Meal - Beef",
            "ckb": "مینی سێڤن میڵ - گۆشت",
            "ar": "ميني سفن ميل - لحم"
          },
          "description": {
            "en": "Little smashed beef burger with melted cheddar, lettuce and ketchup, plus SunQuick or Coca-Cola and a SEVEN toy.",
            "ckb": "بەرگری بچووکی گۆشتی مانگا لەگەڵ چێدەری تواوە، کاهوو و کەچەپ، لەگەڵ سەنکویک یان کۆکاکۆلا و یارییەکی سێڤن.",
            "ar": "برغر لحم صغير مع شيدر ذائب، خس وكاتشب، مع صن كويك أو كوكاكولا ولعبة من سفن."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-kids-beef-meal.webp",
          "imageFit": "cover",
          "part": "",
          "price": 7000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "mini-seven-chicken",
          "name": {
            "en": "Mini Seven Meal - Chicken",
            "ckb": "مینی سێڤن میڵ - مریشک",
            "ar": "ميني سفن ميل - دجاج"
          },
          "description": {
            "en": "Little crispy chicken sandwich with cheddar and mayo, plus SunQuick or Coca-Cola and a SEVEN toy.",
            "ckb": "ساندویچی بچووکی مریشکی ترسکە لەگەڵ چێدەر و مایۆنێز، لەگەڵ سەنکویک یان کۆکاکۆلا و یارییەکی سێڤن.",
            "ar": "ساندويتش دجاج مقرمش صغير مع شيدر ومايونيز، مع صن كويك أو كوكاكولا ولعبة من سفن."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-kids-chicken-meal.webp",
          "imageFit": "cover",
          "part": "",
          "price": 7000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "mini-seven-strips",
          "name": {
            "en": "Mini Seven Meal - Strips",
            "ckb": "مینی سێڤن میڵ - ستریپس",
            "ar": "ميني سفن ميل - ستربس"
          },
          "description": {
            "en": "Crunchy chicken strips, plus SunQuick or Coca-Cola and a SEVEN toy.",
            "ckb": "ستریپسی مریشکی ترسکە، لەگەڵ سەنکویک یان کۆکاکۆلا و یارییەکی سێڤن.",
            "ar": "شرائح دجاج مقرمشة، مع صن كويك أو كوكاكولا ولعبة من سفن."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-kids-strips-meal.webp",
          "imageFit": "cover",
          "part": "",
          "price": 7000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        }
      ]
    },
    {
      "id": "extra",
      "icon": "plus",
      "visible": true,
      "name": {
        "en": "Extra",
        "ckb": "زیادە",
        "ar": "إضافات"
      },
      "parts": [],
      "items": [
        {
          "id": "make-it-a-meal",
          "name": {
            "en": "Make It a Meal",
            "ckb": "بیکە بە ژەم",
            "ar": "اجعلها وجبة"
          },
          "description": {
            "en": "Add fries and a drink.",
            "ckb": "پەتاتەی سوورکراو و خواردنەوەیەک زیاد بکە.",
            "ar": "أضف بطاطا مقلية ومشروباً."
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-make-it-a-meal.webp",
          "imageFit": "cover",
          "part": "",
          "price": 2750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "patty-cheese",
          "name": {
            "en": "Patty & Cheese",
            "ckb": "گۆشت و پەنیر",
            "ar": "قطعة لحم وجبن"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-patty-cheese.webp",
          "imageFit": "cover",
          "part": "",
          "price": 2750,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "extra-cheese",
          "name": {
            "en": "Cheese",
            "ckb": "پەنیر",
            "ar": "جبن"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-cheese-slices.webp",
          "imageFit": "cover",
          "part": "",
          "price": 500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "bacon",
          "name": {
            "en": "Bacon",
            "ckb": "بەیکن",
            "ar": "بيكن"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-bacon.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "fried-onion",
          "name": {
            "en": "Fried Onion",
            "ckb": "پیازی سوورکراو",
            "ar": "بصل مقلي"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-fried-onion.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        }
      ]
    },
    {
      "id": "drink",
      "icon": "drinks",
      "visible": true,
      "name": {
        "en": "Drink",
        "ckb": "خواردنەوە",
        "ar": "مشروبات"
      },
      "parts": [],
      "items": [
        {
          "id": "coca-cola",
          "name": {
            "en": "Coca-Cola",
            "ckb": "کۆکاکۆلا",
            "ar": "كوكاكولا"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-coca-cola.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "sprite",
          "name": {
            "en": "Sprite",
            "ckb": "سپرایت",
            "ar": "سبرايت"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-sprite.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "fanta",
          "name": {
            "en": "Fanta",
            "ckb": "فانتا",
            "ar": "فانتا"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-fanta.webp",
          "imageFit": "cover",
          "part": "",
          "price": 1000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "fresh",
          "name": {
            "en": "Fresh",
            "ckb": "فرێش",
            "ar": "فريش"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-fresh.webp",
          "imageFit": "cover",
          "part": "",
          "price": 2000,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        },
        {
          "id": "water",
          "name": {
            "en": "Water",
            "ckb": "ئاو",
            "ar": "ماء"
          },
          "description": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "ingredients": {
            "en": "",
            "ckb": "",
            "ar": ""
          },
          "image": "../assets/menu-water.webp",
          "imageFit": "cover",
          "part": "",
          "price": 500,
          "options": [],
          "soldOut": false,
          "visible": true,
          "sample": false
        }
      ]
    }
  ]
};
