const companies = [
    {
        id: 1,
        name: "Samsung",
        logo: "fab fa-galactic-republic",
        logo: "./imge/download (1).png",
        color: "#1428A0",
        description: "الرائدة عالمياً في تكنولوجيا الهواتف الذكية والأجهزة الإلكترونية",
        phones: [
            {
                id: 101,
                name: "Samsung Galaxy S24 Ultra",
                price_egp: 56999,
                price_usd: 1199,
                logo: "./images/phones/samsung/s24-ultra.png",
                release_date: "يناير 2024",
                specs: {
                    Display: "6.8-inch Dynamic AMOLED 2X, 1440×3088, 120Hz LTPO, 2600 nits",
                    Processor: "Snapdragon 8 Gen 3 for Galaxy (4nm)",
                    GPU: "Adreno 750",
                    RAM: "12GB LPDDR5X",
                    Storage: "256GB / 512GB / 1TB UFS 4.0",
                    Rear_Camera: "200MP (f/1.7) + 50MP (5x periscope) + 12MP (ultrawide) + 10MP (3x telephoto)",
                    Front_Camera: "12MP (f/2.2)",
                    Video: "8K@24fps, 4K@60fps, 1080p@240fps",
                    Battery: "5000mAh",
                    Charging: "45W wired, 15W wireless, 4.5W reverse",
                    OS: "Android 14 with One UI 6.1",
                    Dimensions: "162.3 × 79 × 8.6 mm",
                    Weight: "233g",
                    Protection: "IP68, Gorilla Glass Victus 2",
                    Connectivity: "5G, Wi-Fi 7, Bluetooth 5.3, NFC",
                    Colors: "Titanium Black, Titanium Gray, Titanium Yellow, Titanium Blue",
                    Features: "S-Pen, Under-display fingerprint, AI features, DeX support"
                },
                features: [
                    "كاميرا 200 ميجابكسل مع مستشعر ISOCELL HP2S",
                    "تكبير بصري 5x وتكبير رقمي حتى 100x",
                    "قلم S-Pen مدمج مع استجابة 2.8ms",
                    "شاشة Dynamic AMOLED 2X ساطعة تصل إلى 2600 شمعة",
                    "معالج Snapdragon 8 Gen 3 مخصص لسامسونج",
                    "بطارية 5000mAh تدوم 26 ساعة فيديو",
                    "دعم الذكاء الاصطناعي في الكاميرا والبحث",
                    "مقاوم للماء والغبار IP68",
                    "شحن سريع 45W لاسلكي",
                    "دعم Wi-Fi 7 الجيل السابع"
                ],
                cons: [
                    "السعر مرتفع جداً مقارنة بالمنافسين",
                    "التصميم الخارجي لم يتغير كثيراً",
                    "الحجم الكبير قد لا يناسب الجميع",
                    "لا يأتي مع شاحن في العلبة",
                    "وزن ثقيل نسبياً"
                ]
            },
            {
                id: 102,
                name: "Samsung Galaxy Z Fold5",
                price_egp: 74999,
                price_usd: 1799,
                image: "./images/phones/samsung/z-fold5.png",
                release_date: "أغسطس 2023",
                specs: {
                    Main_Display: "7.6-inch Dynamic AMOLED 2X, 2176×1812, 120Hz",
                    Cover_Display: "6.2-inch Super AMOLED, 904×2316, 120Hz",
                    Processor: "Snapdragon 8 Gen 2 for Galaxy (4nm)",
                    RAM: "12GB LPDDR5X",
                    Storage: "256GB / 512GB / 1TB UFS 4.0",
                    Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 10MP (telephoto)",
                    Cover_Camera: "10MP",
                    Under_Display_Camera: "4MP",
                    Battery: "4400mAh",
                    Charging: "25W wired, 15W wireless, 4.5W reverse",
                    OS: "Android 13 with One UI 5.1.1",
                    Dimensions: "Unfolded: 154.9 x 129.9 x 6.1mm, Folded: 154.9 x 67.1 x 13.4mm",
                    Weight: "253g",
                    Protection: "IPX8, Armor Aluminum frame",
                    Colors: "Phantom Black, Cream, Icy Blue, Gray"
                },
                features: [
                    "شاشة قابلة للطي بدون فجوة",
                    "تصميم مقاوم للماء IPX8",
                    "متعدد المهام مع 3 تطبيقات متزامنة",
                    "كاميرا تحت الشاشة",
                    "مفصلات Flex Hinge المحسنة",
                    "دعم S-Pen Fold Edition",
                    "شاشة خارجية عملية",
                    "تصميم أنحف وأخف من الأجيال السابقة"
                ],
                cons: [
                    "سعر مرتفع جداً",
                    "البطارية محدودة للحجم الكبير",
                    "سمك الهاتف عند الطي",
                    "الكاميرا تحت الشاشة واضحة",
                    "لا يدعم الشحن السريع 45W"
                ]
            },
            {
                id: 103,
                name: "Samsung Galaxy A54 5G",
                price_egp: 11999,
                price_usd: 349,
                image: "./images/phones/samsung/a54.png",
                release_date: "مارس 2023",
                specs: {
                    Display: "6.4-inch Super AMOLED, 1080×2340, 120Hz",
                    Processor: "Exynos 1380 (5nm)",
                    RAM: "6GB / 8GB",
                    Storage: "128GB / 256GB (expandable)",
                    Rear_Camera: "50MP (OIS) + 12MP (ultrawide) + 5MP (macro)",
                    Front_Camera: "32MP",
                    Battery: "5000mAh",
                    Charging: "25W wired",
                    OS: "Android 13",
                    Protection: "IP67",
                    Colors: "Awesome Black, Awesome White, Awesome Violet, Awesome Lime"
                },
                features: [
                    "أفضل هاتف متوسط المواصفات",
                    "مقاوم للماء والغبار IP67",
                    "شاشة 120Hz سلسة",
                    "سعر مناسب جداً",
                    "كاميرا 50MP مع تثبيت بصرى",
                    "تحديثات أمنية لمدة 5 سنوات",
                    "تصميم زجاجي مميز",
                    "بطارية تدوم طوال اليوم"
                ],
                cons: [
                    "المعالج ليس الأقوى",
                    "لا يدعم الشحن اللاسلكي",
                    "لا يدعم الفيديو 4K 60fps",
                    "الشحن 25W فقط"
                ]
            },
            {
                id: 104,
                name: "Samsung Galaxy S23+",
                price_egp: 32999,
                price_usd: 999,
                image: "./images/phones/samsung/s23-plus.png",
                release_date: "فبراير 2023",
                specs: {
                    Display: "6.6-inch Dynamic AMOLED 2X, 1080×2340, 120Hz",
                    Processor: "Snapdragon 8 Gen 2 for Galaxy",
                    RAM: "8GB",
                    Storage: "256GB / 512GB",
                    Rear_Camera: "50MP (OIS) + 12MP (ultrawide) + 10MP (telephoto)",
                    Front_Camera: "12MP",
                    Battery: "4700mAh",
                    Charging: "45W wired, 15W wireless",
                    OS: "Android 13",
                    Protection: "IP68",
                    Colors: "Phantom Black, Cream, Green, Lavender"
                },
                features: [
                    "شاشة كبيرة وواضحة",
                    "بطارية قوية",
                    "أداء ممتاز",
                    "سعر معقول",
                    "كاميرا محسنة للتصوير الليلي",
                    "تصميم بيئي مستدام",
                    "أداء ألعاب استثنائي"
                ],
                cons: [
                    "لا يوجد فرق كبير عن S23 العادي",
                    "الكاميرا متوسطة مقارنة بالمنافسين"
                ]
            },
            {
                id: 105,
                name: "Samsung Galaxy M54 5G",
                price_egp: 12999,
                price_usd: 379,
                image: "./images/phones/samsung/m54.png",
                release_date: "أبريل 2023",
                specs: {
                    Display: "6.7-inch Super AMOLED Plus, 1080×2400, 120Hz",
                    Processor: "Exynos 1380",
                    RAM: "8GB",
                    Storage: "256GB",
                    Rear_Camera: "108MP + 8MP + 2MP",
                    Front_Camera: "32MP",
                    Battery: "6000mAh",
                    Charging: "25W wired"
                },
                features: [
                    "كاميرا 108 ميجابكسل",
                    "بطارية 6000mAh ضخمة",
                    "شاشة 120Hz سلسة",
                    "أداء جيد للألعاب",
                    "تصميم متميز بسعر مناسب"
                ],
                cons: [
                    "التصميم بلاستيكي",
                    "الشحن 25W فقط",
                    "لا يدعم مقاومة الماء"
                ]
            },
            {
                id: 106,
                name: "Samsung Galaxy Z Flip5",
                price_egp: 49999,
                price_usd: 999,
                image: "./images/phones/samsung/z-flip5.png",
                release_date: "أغسطس 2023",
                specs: {
                    Main_Display: "6.7-inch Dynamic AMOLED 2X, 1080×2640, 120Hz",
                    Cover_Display: "3.4-inch Super AMOLED",
                    Processor: "Snapdragon 8 Gen 2 for Galaxy",
                    RAM: "8GB",
                    Storage: "256GB / 512GB",
                    Rear_Camera: "12MP + 12MP",
                    Front_Camera: "10MP",
                    Battery: "3700mAh",
                    Charging: "25W wired, 15W wireless"
                },
                features: [
                    "تصميم قابل للطي عمودياً",
                    "شاشة خارجية كبيرة",
                    "حجم صغير عند الطي",
                    "سعر مناسب للهواتف القابلة للطي"
                ],
                cons: [
                    "البطارية ضعيفة",
                    "الكاميرا متوسطة",
                    "سعر مرتفع للمواصفات"
                ]
            },
            {
                id: 107,
                name: "Samsung Galaxy S22 Ultra",
                price_egp: 28999,
                price_usd: 899,
                image: "./images/phones/samsung/s22-ultra.png",
                release_date: "فبراير 2022",
                specs: {
                    Display: "6.8-inch Dynamic AMOLED 2X, 1440×3088, 120Hz",
                    Processor: "Exynos 2200 / Snapdragon 8 Gen 1",
                    RAM: "8GB / 12GB",
                    Storage: "128GB / 256GB / 512GB / 1TB",
                    Rear_Camera: "108MP + 10MP + 10MP + 12MP",
                    Battery: "5000mAh",
                    Charging: "45W wired, 15W wireless"
                },
                features: [
                    "كاميرا 108 ميجابكسل",
                    "قلم S-Pen مدمج",
                    "تصميم فريد ومميز",
                    "شاشة رائعة"
                ],
                cons: [
                    "المعالج يسخن بسرعة",
                    "البطارية متوسطة",
                    "سعر مرتفع حالياً"
                ]
            },
            {
                id: 108,
                name: "Samsung Galaxy A34 5G",
                price_egp: 9999,
                price_usd: 299,
                image: "./images/phones/samsung/a34.png",
                release_date: "مارس 2023",
                specs: {
                    Display: "6.6-inch Super AMOLED, 1080×2340, 120Hz",
                    Processor: "MediaTek Dimensity 1080",
                    RAM: "6GB / 8GB",
                    Storage: "128GB / 256GB",
                    Rear_Camera: "48MP + 8MP + 5MP",
                    Front_Camera: "13MP",
                    Battery: "5000mAh",
                    Charging: "25W wired"
                },
                features: [
                    "شاشة 120Hz بجودة AMOLED",
                    "تصميم شبيه بالهواتف الرائدة",
                    "أداء جيد للألعاب الخفيفة",
                    "بطارية تدوم يومين"
                ],
                cons: [
                    "الكاميرا متوسطة",
                    "لا يدعم الشحن السريع الكامل"
                ]
            },
            {
                id: 109,
                name: "Samsung Galaxy Tab S9 Ultra",
                price_egp: 44999,
                price_usd: 1199,
                image: "./images/phones/samsung/tab-s9-ultra.png",
                release_date: "أغسطس 2023",
                specs: {
                    Display: "14.6-inch Dynamic AMOLED 2X, 2960×1848, 120Hz",
                    Processor: "Snapdragon 8 Gen 2 for Galaxy",
                    RAM: "12GB / 16GB",
                    Storage: "256GB / 512GB / 1TB",
                    Cameras: "13MP + 8MP (front), 13MP + 8MP (rear)",
                    Battery: "11200mAh",
                    Charging: "45W wired",
                    S_Pen: "Included with 2.8ms latency",
                    Protection: "IP68"
                },
                features: [
                    "شاشة AMOLED كبيرة",
                    "قلم S-Pen مدمج",
                    "مقاوم للماء IP68",
                    "أداء قوي للألعاب",
                    "متعدد المهام المتقدم"
                ],
                cons: [
                    "سعر مرتفع جداً",
                    "حجم كبير جداً",
                    "وزن ثقيل"
               
             ]
            },
            {
                id: 110,
                name: "Samsung Galaxy Watch6 Classic",
                price_egp: 8999,
                price_usd: 399,
                image: "./images/phones/samsung/watch6-classic.png",
                release_date: "يوليو 2023",
                specs: {
                    Display: "1.5-inch Super AMOLED, 480×480",
                    Processor: "Exynos W930",
                    RAM: "2GB",
                    Storage: "16GB",
                    Battery: "425mAh",
                    Sensors: "ECG, Blood Pressure, SpO2, Accelerometer, Gyroscope",
                    Connectivity: "Bluetooth 5.3, Wi-Fi, LTE (optional)",
                    Durability: "5ATM + IP68, Sapphire Crystal"
                },
                features: [
                    "شاشة Super AMOLED ممتازة",
                    "قياس ECG وضغط الدم",
                    "تصميم دوار فيزيائي",
                    "بطارية تدوم 40 ساعة",
                    "مقاوم للماء 5ATM"
                ],
                cons: [
                    "سعر مرتفع",
                    "البطارية محدودة",
                    "ينافسه أبل وسامسونج بقوة"
                ]
            },
      {
    id: 111,
    name: "Samsung Galaxy S24 Ultra",
    price_egp: 56999,
    price_usd: 1299,
    image: "./images/phones/samsung/s24-ultra.png",
    release_date: "يناير 2024",
    specs: {
      Display: "6.8-inch Dynamic AMOLED 2X, 3120×1440, 120Hz, 2600 nits",
      Processor: "Snapdragon 8 Gen 3 (4nm) / Exynos 2400",
      RAM: "12GB",
      Storage: "256GB / 512GB / 1TB",
      Rear_Camera: "200MP (f/1.7) + 12MP (ultrawide) + 50MP (5x telephoto) + 10MP (3x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "5000mAh",
      Charging: "45W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Titanium frame, Gorilla Glass Armor",
      Protection: "IP68, Dust resistant",
      Colors: "Titanium Black, Titanium Gray, Titanium Violet, Titanium Yellow"
    },
    features: [
      "قلم S-Pen مدمج",
      "كاميرا 200 ميجابكسل فائقة الدقة",
      "تكبير بصري 5x و 10x رقمي",
      "بطارية تدوم طوال اليوم",
      "شاشة ساطعة بدرجة 2600 نيت",
      "معالجة الذكاء الاصطناعي المتقدمة",
      "تصميم تيتانيوم مقاوم للخدوش",
      "دعم 7 سنوات من التحديثات"
    ],
    cons: [
      "سعر مرتفع جداً",
      "ثقيل الوزن (232 جرام)",
      "لا يوجد شاحن في العلبة",
      "تكلفة الصيانة باهظة"
    ]
  },

  {
    id: 302,
    name: "Samsung Galaxy S24+",
    price_egp: 43999,
    price_usd: 999,
    image: "./images/phones/samsung/s24-plus.png",
    release_date: "يناير 2024",
    specs: {
      Display: "6.7-inch Dynamic AMOLED 2X, 3088×1440, 120Hz, 2600 nits",
      Processor: "Snapdragon 8 Gen 3 (4nm) / Exynos 2400",
      RAM: "12GB",
      Storage: "256GB / 512GB",
      Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 10MP (3x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "4900mAh",
      Charging: "45W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Aluminum frame, Gorilla Glass Victus 2",
      Protection: "IP68, Dust resistant",
      Colors: "Onyx Black, Marble Gray, Cobalt Violet, Amber Yellow"
    },
    features: [
      "شاشة كبيرة بدقة QHD+",
      "معالج Snapdragon 8 Gen 3",
      "كاميرا 50 ميجابكسل رئيسية",
      "ذكاء اصطناعي متقدم للصور",
      "بطارية 4900 مللي أمبير",
      "تصميم أنيق ومقاوم للماء",
      "دعم 7 سنوات تحديثات"
    ],
    cons: [
      "لا يوجد قلم S-Pen",
      "لا يوجد كاميرا 200 ميجابكسل",
      "لا يوجد تخزين 1 تيرابايت"
    ]
  },

  {
    id: 303,
    name: "Samsung Galaxy S24",
    price_egp: 34999,
    price_usd: 799,
    image: "./images/phones/samsung/s24.png",
    release_date: "يناير 2024",
    specs: {
      Display: "6.2-inch Dynamic AMOLED 2X, 2340×1080, 120Hz, 2600 nits",
      Processor: "Snapdragon 8 Gen 3 (4nm) / Exynos 2400",
      RAM: "8GB",
      Storage: "128GB / 256GB",
      Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 10MP (3x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "4000mAh",
      Charging: "25W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Aluminum frame, Gorilla Glass Victus 2",
      Protection: "IP68, Dust resistant",
      Colors: "Onyx Black, Marble Gray, Cobalt Violet, Amber Yellow"
    },
    features: [
      "حجم مثالي للاستخدام بيد واحدة",
      "ذكاء اصطناعي في التصوير",
      "شاشة 120Hz سلسة",
      "تصميم مضاد للماء والغبار",
      "أداء قوي للغاية",
      "كاميرا تيليفوتو 3x",
      "تجربة مستخدم سلسة"
    ],
    cons: [
      "بطارية 4000 مللي أمبير فقط",
      "شحن 25 واط فقط",
      "ذاكرة عشوائية 8 جيجابايت"
    ]
  },

  {
    id: 304,
    name: "Samsung Galaxy Z Fold 5",
    price_egp: 64999,
    price_usd: 1799,
    image: "./images/phones/samsung/z-fold5.png",
    release_date: "أغسطس 2023",
    specs: {
      Display: "7.6-inch Dynamic AMOLED 2X (داخلي), 6.2-inch Cover Display, 120Hz",
      Processor: "Snapdragon 8 Gen 2 (4nm)",
      RAM: "12GB",
      Storage: "256GB / 512GB / 1TB",
      Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 10MP (3x telephoto)",
      Front_Camera: "10MP (f/2.2) - Cover, 4MP (f/1.8) - Under Display",
      Battery: "4400mAh",
      Charging: "25W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Armor Aluminum frame, Gorilla Glass Victus 2",
      Protection: "IPX8, Dust resistant",
      Colors: "Icy Blue, Phantom Black, Cream, Gray, Blue"
    },
    features: [
      "هاتف قابل للطي بشاشة كبيرة",
      "تصميم رفيع ومتطور",
      "مفصل عديم الفراغ",
      "شاشة داخلية خالية من الثنيات",
      "قلم S-Pen متوافق",
      "متعدد المهام متقدم",
      "كاميرات احترافية"
    ],
    cons: [
      "سعر مرتفع للغاية",
      "بطارية متوسطة",
      "لا يوجد شاحن في العلبة",
      "ثقيل الوزن (253 جرام)"
    ]
  },

  {
    id: 305,
    name: "Samsung Galaxy Z Flip 5",
    price_egp: 43999,
    price_usd: 999,
    image: "./images/phones/samsung/z-flip5.png",
    release_date: "أغسطس 2023",
    specs: {
      Display: "6.7-inch Dynamic AMOLED 2X (داخلي), 3.4-inch Cover Display, 120Hz",
      Processor: "Snapdragon 8 Gen 2 (4nm)",
      RAM: "8GB",
      Storage: "256GB / 512GB",
      Rear_Camera: "12MP (f/1.8) + 12MP (ultrawide)",
      Front_Camera: "10MP (f/2.2)",
      Battery: "3700mAh",
      Charging: "25W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Armor Aluminum frame, Gorilla Glass Victus 2",
      Protection: "IPX8, Dust resistant",
      Colors: "Mint, Graphite, Cream, Lavender, Gray, Blue, Green, Yellow"
    },
    features: [
      "تصميم قابل للطي عمودياً",
      "شاشة غطاء كبيرة ومفيدة",
      "حجم صغير عند الطي",
      "تصميم عصري وأنيق",
      "كاميرا سيلفي ممتازة",
      "متانة محسنة"
    ],
    cons: [
      "بطارية صغيرة",
      "لا يوجد كاميرا تيليفوتو",
      "شحن 25 واط فقط",
      "الشاشة الخارجية محدودة الوظائف"
    ]
  },

  {
    id: 306,
    name: "Samsung Galaxy S23 Ultra",
    price_egp: 47999,
    price_usd: 1199,
    image: "./images/phones/samsung/s23-ultra.png",
    release_date: "فبراير 2023",
    specs: {
      Display: "6.8-inch Dynamic AMOLED 2X, 3088×1440, 120Hz, 1750 nits",
      Processor: "Snapdragon 8 Gen 2 (4nm)",
      RAM: "8GB / 12GB",
      Storage: "256GB / 512GB / 1TB",
      Rear_Camera: "200MP (f/1.7) + 12MP (ultrawide) + 10MP (3x telephoto) + 10MP (10x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "5000mAh",
      Charging: "45W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Armor Aluminum frame, Gorilla Glass Victus 2",
      Protection: "IP68, Dust resistant",
      Colors: "Phantom Black, Cream, Green, Lavender"
    },
    features: [
      "كاميرا 200 ميجابكسل",
      "تكبير بصري 10x",
      "قلم S-Pen مدمج",
      "بطارية 5000 مللي أمبير",
      "أداء ألعاب استثنائي",
      "تصوير فيديو 8K",
      "شاشة ساطعة للغاية"
    ],
    cons: [
      "ثقيل الوزن (234 جرام)",
      "سعر مرتفع",
      "تصميم مشابه للإصدارات السابقة"
    ]
  },

  {
    id: 307,
    name: "Samsung Galaxy S23+",
    price_egp: 38999,
    price_usd: 999,
    image: "./images/phones/samsung/s23-plus.png",
    release_date: "فبراير 2023",
    specs: {
      Display: "6.6-inch Dynamic AMOLED 2X, 2340×1080, 120Hz, 1750 nits",
      Processor: "Snapdragon 8 Gen 2 (4nm)",
      RAM: "8GB",
      Storage: "256GB / 512GB",
      Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 10MP (3x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "4700mAh",
      Charging: "45W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Armor Aluminum frame, Gorilla Glass Victus 2",
      Protection: "IP68, Dust resistant",
      Colors: "Phantom Black, Cream, Green, Lavender"
    },
    features: [
      "معالج Snapdragon 8 Gen 2 مخصص",
      "بطارية كبيرة 4700 مللي أمبير",
      "شحن سريع 45 واط",
      "كاميرا 50 ميجابكسل",
      "تصميم متين ومقاوم"
    ],
    cons: [
      "لا يوجد قلم S-Pen",
      "شاشة بدقة FHD+ فقط",
      "لا يوجد كاميرا 200 ميجابكسل"
    ]
  },

  {
    id: 308,
    name: "Samsung Galaxy S23",
    price_egp: 32999,
    price_usd: 799,
    image: "./images/phones/samsung/s23.png",
    release_date: "فبراير 2023",
    specs: {
      Display: "6.1-inch Dynamic AMOLED 2X, 2340×1080, 120Hz, 1750 nits",
      Processor: "Snapdragon 8 Gen 2 (4nm)",
      RAM: "8GB",
      Storage: "128GB / 256GB",
      Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 10MP (3x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "3900mAh",
      Charging: "25W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Armor Aluminum frame, Gorilla Glass Victus 2",
      Protection: "IP68, Dust resistant",
      Colors: "Phantom Black, Cream, Green, Lavender"
    },
    features: [
      "حجم مثالي للاستخدام اليومي",
      "أداء قوي ومستقر",
      "كاميرات متعددة الاستخدامات",
      "تصميم أنيق ومتين",
      "شاشة ساطعة وسلسة"
    ],
    cons: [
      "بطارية صغيرة نسبياً",
      "شحن 25 واط فقط",
      "لا يوجد تحسينات كبيرة عن S22"
    ]
  },

  {
    id: 309,
    name: "Samsung Galaxy A54 5G",
    price_egp: 14999,
    price_usd: 449,
    image: "./images/phones/samsung/a54.png",
    release_date: "مارس 2023",
    specs: {
      Display: "6.4-inch Super AMOLED, 2340×1080, 120Hz, 1000 nits",
      Processor: "Exynos 1380 (5nm)",
      RAM: "6GB / 8GB",
      Storage: "128GB / 256GB (قابلة للتوسيع)",
      Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 5MP (macro)",
      Front_Camera: "32MP (f/2.2)",
      Battery: "5000mAh",
      Charging: "25W wired",
      Port: "USB-C 2.0",
      Materials: "Plastic frame, Glass front & back",
      Protection: "IP67, Dust resistant",
      Colors: "Awesome Lime, Awesome Graphite, Awesome Violet, Awesome White"
    },
    features: [
      "أفضل هاتف متوسط من سامسونج",
      "مقاوم للماء والغبار IP67",
      "شاشة 120Hz سلسة",
      "بطارية 5000 مللي أمبير",
      "كاميرا 50 ميجابكسل",
      "سعر معقول",
      "4 سنوات تحديثات أمنية"
    ],
    cons: [
      "لا يوجد شحن لاسلكي",
      "معالج متوسط المستوى",
      "لا يوجد كاميرا تيليفوتو"
    ]
  },

  {
    id: 310,
    name: "Samsung Galaxy A34 5G",
    price_egp: 11999,
    price_usd: 399,
    image: "./images/phones/samsung/a34.png",
    release_date: "مارس 2023",
    specs: {
      Display: "6.6-inch Super AMOLED, 2340×1080, 120Hz, 1000 nits",
      Processor: "MediaTek Dimensity 1080 (6nm)",
      RAM: "6GB / 8GB",
      Storage: "128GB / 256GB (قابلة للتوسيع)",
      Rear_Camera: "48MP (f/1.8) + 8MP (ultrawide) + 5MP (macro)",
      Front_Camera: "13MP (f/2.2)",
      Battery: "5000mAh",
      Charging: "25W wired",
      Port: "USB-C 2.0",
      Materials: "Plastic frame, Glass front",
      Protection: "IP67, Dust resistant",
      Colors: "Awesome Lime, Awesome Graphite, Awesome Violet, Awesome Silver"
    },
    features: [
      "شاشة 120Hz OLED",
      "بطارية كبيرة تدوم طويلاً",
      "مقاوم للماء والغبار",
      "كاميرات متعددة",
      "سعر اقتصادي",
      "تصميم حديث"
    ],
    cons: [
      "معالج متوسط الأداء",
      "لا يوجد شحن لاسلكي",
      "كاميرا أمامية 13 ميجابكسل فقط"
    ]
  },

  {
    id: 311,
    name: "Samsung Galaxy S22 Ultra",
    price_egp: 35999,
    price_usd: 1199,
    image: "./images/phones/samsung/s22-ultra.png",
    release_date: "فبراير 2022",
    specs: {
      Display: "6.8-inch Dynamic AMOLED 2X, 3088×1440, 120Hz, 1750 nits",
      Processor: "Snapdragon 8 Gen 1 (4nm) / Exynos 2200",
      RAM: "8GB / 12GB",
      Storage: "128GB / 256GB / 512GB / 1TB",
      Rear_Camera: "108MP (f/1.8) + 12MP (ultrawide) + 10MP (3x telephoto) + 10MP (10x telephoto)",
      Front_Camera: "40MP (f/2.2)",
      Battery: "5000mAh",
      Charging: "45W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Armor Aluminum frame, Gorilla Glass Victus+",
      Protection: "IP68, Dust resistant",
      Colors: "Phantom Black, White, Burgundy, Green, Graphite, Sky Blue, Red"
    },
    features: [
      "دمج بين سلسلة S و Note",
      "قلم S-Pen مدمج",
      "كاميرا 108 ميجابكسل",
      "تكبير بصري 10x",
      "شاشة متطورة",
      "بطارية كبيرة"
    ],
    cons: [
      "استهلاك بطارية مرتفع",
      "يسخن عند الاستخدام المكثف",
      "سعر مرتفع عند الإصدار"
    ]
  },

  {
    id: 312,
    name: "Samsung Galaxy Z Fold 4",
    price_egp: 54999,
    price_usd: 1799,
    image: "./images/phones/samsung/z-fold4.png",
    release_date: "أغسطس 2022",
    specs: {
      Display: "7.6-inch Dynamic AMOLED 2X (داخلي), 6.2-inch Cover Display, 120Hz",
      Processor: "Snapdragon 8+ Gen 1 (4nm)",
      RAM: "12GB",
      Storage: "256GB / 512GB / 1TB",
      Rear_Camera: "50MP (f/1.8) + 12MP (ultrawide) + 10MP (3x telephoto)",
      Front_Camera: "10MP (f/2.2) - Cover, 4MP (f/1.8) - Under Display",
      Battery: "4400mAh",
      Charging: "25W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Armor Aluminum frame, Gorilla Glass Victus+",
      Protection: "IPX8, Dust resistant",
      Colors: "Graygreen, Phantom Black, Beige, Burgundy"
    },
    features: [
      "تجربة متعددة المهام فريدة",
      "تصميم قابل للطي متطور",
      "كاميرا تحت الشاشة",
      "قلم S-Pen دعم كامل",
      "أداء قوي للغاية"
    ],
    cons: [
      "سعر مرتفع جداً",
      "البطارية تحتاج شحن يومي",
      "سميك عند الطي"
    ]
  },

  {
    id: 313,
    name: "Samsung Galaxy A14 5G",
    price_egp: 8999,
    price_usd: 199,
    image: "./images/phones/samsung/a14.png",
    release_date: "يناير 2023",
    specs: {
      Display: "6.6-inch PLS LCD, 2408×1080, 90Hz",
      Processor: "MediaTek Dimensity 700 (7nm)",
      RAM: "4GB / 6GB",
      Storage: "64GB / 128GB (قابلة للتوسيع)",
      Rear_Camera: "50MP (f/1.8) + 2MP (macro) + 2MP (depth)",
      Front_Camera: "13MP (f/2.0)",
      Battery: "5000mAh",
      Charging: "15W wired",
      Port: "USB-C 2.0",
      Materials: "Plastic frame, Plastic back",
      Protection: "No official rating",
      Colors: "Black, Light Green, Dark Red, Silver"
    },
    features: [
      "أرخص هاتف 5G من سامسونج",
      "بطارية 5000 مللي أمبير",
      "شاشة 90Hz",
      "كاميرا 50 ميجابكسل",
      "سعر اقتصادي جداً",
      "ذاكرة قابلة للتوسيع"
    ],
    cons: [
      "شاشة LCD وليس OLED",
      "شحن بطيء 15 واط",
      "كاميرات إضافية غير مفيدة",
      "لا يوجد مقاومة للماء"
    ]
  },

  {
    id: 314,
    name: "Samsung Galaxy M54 5G",
    price_egp: 12999,
    price_usd: 349,
    image: "./images/phones/samsung/m54.png",
    release_date: "أبريل 2023",
    specs: {
      Display: "6.7-inch Super AMOLED Plus, 2400×1080, 120Hz",
      Processor: "Exynos 1380 (5nm)",
      RAM: "8GB",
      Storage: "128GB / 256GB (قابلة للتوسيع)",
      Rear_Camera: "108MP (f/1.8) + 8MP (ultrawide) + 2MP (macro)",
      Front_Camera: "32MP (f/2.2)",
      Battery: "6000mAh",
      Charging: "25W wired",
      Port: "USB-C 2.0",
      Materials: "Plastic frame, Plastic back",
      Protection: "IP67, Dust resistant",
      Colors: "Dark Blue, Silver"
    },
    features: [
      "بطارية ضخمة 6000 مللي أمبير",
      "كاميرا 108 ميجابكسل",
      "شاشة 120Hz OLED",
      "مقاوم للماء والغبار",
      "أداء جيد للألعاب",
      "سعر معقول"
    ],
    cons: [
      "ثقيل الوزن (199 جرام)",
      "لا يوجد شحن لاسلكي",
      "معالج متوسط المستوى"
    ]
  },

  {
    id: 315,
    name: "Samsung Galaxy S21 FE 5G",
    price_egp: 18999,
    price_usd: 699,
    image: "./images/phones/samsung/s21-fe.png",
    release_date: "يناير 2022",
    specs: {
      Display: "6.4-inch Dynamic AMOLED 2X, 2340×1080, 120Hz",
      Processor: "Snapdragon 888 (5nm) / Exynos 2100",
      RAM: "6GB / 8GB",
      Storage: "128GB / 256GB",
      Rear_Camera: "12MP (f/1.8) + 12MP (ultrawide) + 8MP (3x telephoto)",
      Front_Camera: "32MP (f/2.2)",
      Battery: "4500mAh",
      Charging: "25W wired, 15W wireless, 4.5W reverse",
      Port: "USB-C 3.2",
      Materials: "Aluminum frame, Plastic back",
      Protection: "IP68, Dust resistant",
      Colors: "Olive, Lavender, White, Graphite"
    },
    features: [
      "نسخة Fan Edition بمواصفات عالية",
      "سعر أقل من الأعلامي",
      "كاميرا تيليفوتو 3x",
      "مقاوم للماء والغبار",
      "شاشة 120Hz سلسة",
      "أداء قوي"
    ],
    cons: [
      "تصميم بلاستيكي",
      "شحن 25 واط فقط",
      "معالج الجيل السابق"
    ]}
        ]
  },

                          
    
    {
        id: 2,
        name: "Apple",
        logo: "fab fa-apple",
        logo: "./imge/download (9).png",
        color: "#000000",
        description: "التميز في التصميم والأداء مع نظام iOS",
phones: [
  {
    id: 201,
    name: "iPhone 15 Pro Max",
    price_egp: 62999,
    price_usd: 1199,
    image: "./images/phones/apple/15-pro-max.png",
    release_date: "سبتمبر 2023",
    specs: {
      Display: "6.7-inch Super Retina XDR, 2796×1290, 120Hz ProMotion",
      Processor: "A17 Pro (3nm)",
      RAM: "8GB",
      Storage: "256GB / 512GB / 1TB",
      Rear_Camera: "48MP (f/1.78) + 12MP (ultrawide) + 12MP (5x telephoto)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "4441mAh",
      Charging: "27W wired, 15W MagSafe",
      Port: "USB-C 3.2 (10Gbps)",
      Materials: "Titanium frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Black Titanium, White Titanium, Blue Titanium, Natural Titanium"
    },
    features: [
      "معالج A17 Pro الأقوى في العالم",
      "كاميرا رئيسية 48 ميجابكسل",
      "تكبير بصري 5x مع عدسة بيريسكوب",
      "تصميم التيتانيوم خفيف الوزن",
      "شاشة Always-On Display",
      "دعم Dynamic Island",
      "منفذ USB-C لأول مرة",
      "جودة تصنيع فائقة"
    ],
    cons: [
      "لا يوجد شاحن سريع في العلبة",
      "البطارية تحتاج شحن يومي",
      "السعر مرتفع جداً",
      "التخزين الأساسي 128 جيجابايت غير كافٍ"
    ]
  },

  {
    id: 202,
    name: "iPhone 15 Pro",
    price_egp: 54999,
    price_usd: 999,
    image: "./images/phones/apple/15-pro.png",
    release_date: "سبتمبر 2023",
    specs: {
      Display: "6.1-inch Super Retina XDR, 2556×1179, 120Hz ProMotion",
      Processor: "A17 Pro (3nm)",
      RAM: "8GB",
      Storage: "128GB / 256GB / 512GB / 1TB",
      Rear_Camera: "48MP (f/1.78) + 12MP (ultrawide) + 12MP (3x telephoto)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "3274mAh",
      Charging: "27W wired, 15W MagSafe",
      Port: "USB-C 3.2 (10Gbps)",
      Materials: "Titanium frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Black Titanium, White Titanium, Blue Titanium, Natural Titanium"
    },
    features: [
      "أصغر هاتف محترف في السلسلة",
      "تصميم التيتانيوم المقاوم للخدوش",
      "كاميرا برو مع عدسة تيليفوتو 3x",
      "زر العمل القابل للتخصيص (Action Button)",
      "أداء ألعاب متقدم",
      "دعم Ray Tracing",
      "اتصال USB-C عالي السرعة"
    ],
    cons: [
      "البطارية أصغر من Pro Max",
      "لا يوجد تكبير بصري 5x",
      "السعر لا يزال مرتفعاً"
    ]
  },

  {
    id: 203,
    name: "iPhone 15 Plus",
    price_egp: 41999,
    price_usd: 899,
    image: "./images/phones/apple/15-plus.png",
    release_date: "سبتمبر 2023",
    specs: {
      Display: "6.7-inch Super Retina XDR, 2796×1290, 60Hz",
      Processor: "A16 Bionic (4nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB",
      Rear_Camera: "48MP (f/1.6) + 12MP (ultrawide)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "4383mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "USB-C 2.0",
      Materials: "Aluminum frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Black, Blue, Green, Yellow, Pink"
    },
    features: [
      "شاشة كبيرة بتكلفة أقل",
      "بطارية تدوم طويلاً",
      "كاميرا رئيسية 48 ميجابكسل",
      "معالج A16 Bionic السريع",
      "تصميم بلون خلفي كامل",
      "ديناميك آيلاند",
      "منفذ USB-C"
    ],
    cons: [
      "لا يوجد شاشة 120Hz",
      "لا يوجد كاميرا تيليفوتو",
      "منفذ USB-C بطيء"
    ]
  },

  {
    id: 204,
    name: "iPhone 15",
    price_egp: 35999,
    price_usd: 799,
    image: "./images/phones/apple/15.png",
    release_date: "سبتمبر 2023",
    specs: {
      Display: "6.1-inch Super Retina XDR, 2556×1179, 60Hz",
      Processor: "A16 Bionic (4nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB",
      Rear_Camera: "48MP (f/1.6) + 12MP (ultrawide)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "3349mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "USB-C 2.0",
      Materials: "Aluminum frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Black, Blue, Green, Yellow, Pink"
    },
    features: [
      "كاميرا 48 ميجابكسل للجميع",
      "ديناميك آيلاند للتنبيهات",
      "معالج A16 Bionic المتطور",
      "تصميم جديد بألوان نابضة بالحياة",
      "شاشة سوبر ريتينا إكس دي آر",
      "مقاومة الماء والغبار IP68"
    ],
    cons: [
      "لا يوجد شاشة 120Hz",
      "بطارية متوسطة الأداء",
      "لا يوجد كاميرا تيليفوتو"
    ]
  },

  {
    id: 205,
    name: "iPhone 14 Pro Max",
    price_egp: 49999,
    price_usd: 1099,
    image: "./images/phones/apple/14-pro-max.png",
    release_date: "سبتمبر 2022",
    specs: {
      Display: "6.7-inch Super Retina XDR, 2796×1290, 120Hz ProMotion",
      Processor: "A16 Bionic (4nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB / 1TB",
      Rear_Camera: "48MP (f/1.78) + 12MP (ultrawide) + 12MP (3x telephoto)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "4323mAh",
      Charging: "27W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Stainless steel frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Deep Purple, Gold, Silver, Space Black"
    },
    features: [
      "ديناميك آيلاند (Dynamic Island)",
      "كاميرا 48 ميجابكسل مع تقنية Pixel Binning",
      "شاشة Always-On Display",
      "تحسينات كبيرة في التصوير الليلي",
      "بناء فولاذي مقاوم للصدأ",
      "أداء متقدم في الألعاب"
    ],
    cons: [
      "منفذ Lightning القديم",
      "ثقيل الوزن (240 جرام)",
      "لا يوجد تكبير بصري 5x"
    ]
  },

  {
    id: 206,
    name: "iPhone 14 Pro",
    price_egp: 44999,
    price_usd: 999,
    image: "./images/phones/apple/14-pro.png",
    release_date: "سبتمبر 2022",
    specs: {
      Display: "6.1-inch Super Retina XDR, 2556×1179, 120Hz ProMotion",
      Processor: "A16 Bionic (4nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB / 1TB",
      Rear_Camera: "48MP (f/1.78) + 12MP (ultrawide) + 12MP (3x telephoto)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "3200mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Stainless steel frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Deep Purple, Gold, Silver, Space Black"
    },
    features: [
      "ديناميك آيلاند للتفاعلات",
      "كاميرا برو مع إمكانيات احترافية",
      "معالج A16 Bionic الأسرع",
      "تصوير فيديو 4K بمعدل 60 إطار",
      "تصوير ماكرو بتقنية متطورة"
    ],
    cons: [
      "بطارية أصغر حجماً",
      "لا يزال يستخدم Lightning",
      "سعر مرتفع مقارنة بالمميزات"
    ]
  },

  {
    id: 207,
    name: "iPhone 14 Plus",
    price_egp: 34999,
    price_usd: 899,
    image: "./images/phones/apple/14-plus.png",
    release_date: "أكتوبر 2022",
    specs: {
      Display: "6.7-inch Super Retina XDR, 2778×1284, 60Hz",
      Processor: "A15 Bionic (5nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB",
      Rear_Camera: "12MP (f/1.5) + 12MP (ultrawide)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "4325mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Aluminum frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Blue, Purple, Midnight, Starlight, Product Red"
    },
    features: [
      "شاشة كبيرة بتكلفة معقولة",
      "أفضل بطارية في سلسلة آيفون 14",
      "أداء ممتاز بمعالج A15",
      "مقاومة الماء والغبار",
      "تصوير فيديو 4K بجودة عالية"
    ],
    cons: [
      "لا يوجد ديناميك آيلاند",
      "كاميرا 12 ميجابكسل فقط",
      "لا يوجد شاشة 120Hz"
    ]
  },

  {
    id: 208,
    name: "iPhone 14",
    price_egp: 28999,
    price_usd: 799,
    image: "./images/phones/apple/14.png",
    release_date: "سبتمبر 2022",
    specs: {
      Display: "6.1-inch Super Retina XDR, 2532×1170, 60Hz",
      Processor: "A15 Bionic (5nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB",
      Rear_Camera: "12MP (f/1.5) + 12MP (ultrawide)",
      Front_Camera: "12MP (f/1.9)",
      Battery: "3279mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Aluminum frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Blue, Purple, Midnight, Starlight, Product Red"
    },
    features: [
      "سلامة الطوارئ عبر القمر الصناعي",
      "تحسينات في كاميرا السيلفي",
      "مقاومة متطورة للماء والغبار",
      "أداء ألعاب ممتاز",
      "تصوير فيديو سينمائي"
    ],
    cons: [
      "تصميم مشابه لآيفون 13",
      "لا يوجد تحديث كبير للمعالج",
      "كاميرا 12 ميجابكسل تقليدية"
    ]
  },

  {
    id: 209,
    name: "iPhone 13 Pro Max",
    price_egp: 39999,
    price_usd: 1099,
    image: "./images/phones/apple/13-pro-max.png",
    release_date: "سبتمبر 2021",
    specs: {
      Display: "6.7-inch Super Retina XDR, 2778×1284, 120Hz ProMotion",
      Processor: "A15 Bionic (5nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB / 1TB",
      Rear_Camera: "12MP (f/1.5) + 12MP (ultrawide) + 12MP (3x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "4352mAh",
      Charging: "27W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Stainless steel frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Graphite, Gold, Silver, Sierra Blue, Alpine Green"
    },
    features: [
      "شاشة بروموشن 120Hz لأول مرة",
      "بطارية تدوم طوال اليوم",
      "تصوير ماكرو محترف",
      "فيديو سينمائي مع تقنية Cinematic Mode",
      "تخزين يصل إلى 1 تيرابايت"
    ],
    cons: [
      "لا يزال يستخدم Lightning",
      "ثقيل الوزن (238 جرام)",
      "لا يوجد 48 ميجابكسل"
    ]
  },

  {
    id: 210,
    name: "iPhone 13 Pro",
    price_egp: 34999,
    price_usd: 999,
    image: "./images/phones/apple/13-pro.png",
    release_date: "سبتمبر 2021",
    specs: {
      Display: "6.1-inch Super Retina XDR, 2532×1170, 120Hz ProMotion",
      Processor: "A15 Bionic (5nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB / 1TB",
      Rear_Camera: "12MP (f/1.5) + 12MP (ultrawide) + 12MP (3x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "3095mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Stainless steel frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Graphite, Gold, Silver, Sierra Blue, Alpine Green"
    },
    features: [
      "أداء ألعاب استثنائي",
      "شاشة بروموشن سلسة",
      "كاميرا احترافية بتقنيات متطورة",
      "تصوير فيديو سينمائي احترافي",
      "تصميم فولاذي أنيق"
    ],
    cons: [
      "تصميم قديم بعض الشيء",
      "لا يوجد تحديث كبير للكاميرا",
      "شاحن غير مرفق"
    ]
  },

  {
    id: 211,
    name: "iPhone 13",
    price_egp: 25999,
    price_usd: 799,
    image: "./images/phones/apple/13.png",
    release_date: "سبتمبر 2021",
    specs: {
      Display: "6.1-inch Super Retina XDR, 2532×1170, 60Hz",
      Processor: "A15 Bionic (5nm)",
      RAM: "4GB",
      Storage: "128GB / 256GB / 512GB",
      Rear_Camera: "12MP (f/1.6) + 12MP (ultrawide)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "3240mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Aluminum frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Pink, Blue, Midnight, Starlight, Green, Product Red"
    },
    features: [
      "تحسينات كبيرة في عمر البطارية",
      "كاميرا مزدوجة محسنة",
      "معالج A15 سريع",
      "تصميم أنحف مع نوتش أصغر",
      "فيديو سينمائي بميزة التركيز الآلي"
    ],
    cons: [
      "لا يوجد شاشة 120Hz",
      "ذاكرة عشوائية 4GB فقط",
      "لا يوجد كاميرا تيليفوتو"
    ]
  },

  {
    id: 212,
    name: "iPhone 12 Pro Max",
    price_egp: 29999,
    price_usd: 1099,
    image: "./images/phones/apple/12-pro-max.png",
    release_date: "نوفمبر 2020",
    specs: {
      Display: "6.7-inch Super Retina XDR, 2778×1284, 60Hz",
      Processor: "A14 Bionic (5nm)",
      RAM: "6GB",
      Storage: "128GB / 256GB / 512GB",
      Rear_Camera: "12MP (f/1.6) + 12MP (ultrawide) + 12MP (2.5x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "3687mAh",
      Charging: "20W wired, 15W MagSafe",
      Port: "Lightning",
      Materials: "Stainless steel frame, Ceramic Shield front",
      Protection: "IP68, Dust resistant",
      Colors: "Graphite, Silver, Gold, Pacific Blue"
    },
    features: [
      "تصميم جديد بحواف مسطحة",
      "دعم 5G",
      "شاشة سوبر ريتينا إكس دي آر",
      "كاميرا محسنة مع استشعار أكبر",
      "تقنية MagSafe للملحقات"
    ],
    cons: [
      "لا يوجد شاشة 120Hz",
      "شاحن غير مرفق",
      "بطارية متوسطة الأداء"
    ]
  },

  {
    id: 213,
    name: "iPhone SE (2022)",
    price_egp: 15999,
    price_usd: 429,
    image: "./images/phones/apple/se-2022.png",
    release_date: "مارس 2022",
    specs: {
      Display: "4.7-inch Retina HD, 1334×750, 60Hz",
      Processor: "A15 Bionic (5nm)",
      RAM: "4GB",
      Storage: "64GB / 128GB / 256GB",
      Rear_Camera: "12MP (f/1.8)",
      Front_Camera: "7MP (f/2.2)",
      Battery: "2018mAh",
      Charging: "20W wired, 7.5W wireless",
      Port: "Lightning",
      Materials: "Glass front and back, Aluminum frame",
      Protection: "IP67, Dust resistant",
      Colors: "Midnight, Starlight, Product Red"
    },
    features: [
      "أرخص آيفون حديث",
      "معالج A15 Bionic السريع",
      "تصميم كلاسيكي",
      "زر الصفحة الرئيسية (Touch ID)",
      "دعم 5G",
      "كاميرا 12 ميجابكسل بجودة عالية"
    ],
    cons: [
      "شاشة صغيرة قديمة",
      "تصميم عمره 8 سنوات",
      "بطارية ضعيفة",
      "كاميرا واحدة فقط"
    ]
  },

  {
    id: 214,
    name: "iPhone 11 Pro Max",
    price_egp: 21999,
    price_usd: 1099,
    image: "./images/phones/apple/11-pro-max.png",
    release_date: "سبتمبر 2019",
    specs: {
      Display: "6.5-inch Super Retina XDR, 2688×1242, 60Hz",
      Processor: "A13 Bionic (7nm)",
      RAM: "4GB",
      Storage: "64GB / 256GB / 512GB",
      Rear_Camera: "12MP (f/1.8) + 12MP (ultrawide) + 12MP (2x telephoto)",
      Front_Camera: "12MP (f/2.2)",
      Battery: "3969mAh",
      Charging: "18W wired, 7.5W wireless",
      Port: "Lightning",
      Materials: "Stainless steel frame, Glass back",
      Protection: "IP68, Dust resistant",
      Colors: "Midnight Green, Space Gray, Silver, Gold"
    },
    features: [
      "ثلاث كاميرات خلفية لأول مرة",
      "تصوير ليلى محسن",
      "عمر بطارية طويل",
      "شاشة سوبر ريتينا إكس دي آر",
      "تصميم فولاذي أنيق"
    ],
    cons: [
      "لا يدعم 5G",
      "لا يوجد شاشة 120Hz",
      "تصميم قديم بالنوتش الكبير"
    ]
  },

  {
    id: 215,
    name: "iPhone XS Max",
    price_egp: 14999,
    price_usd: 1099,
    image: "./images/phones/apple/xs-max.png",
    release_date: "سبتمبر 2018",
    specs: {
      Display: "6.5-inch Super Retina HD, 2688×1242, 60Hz",
      Processor: "A12 Bionic (7nm)",
      RAM: "4GB",
      Storage: "64GB / 256GB / 512GB",
      Rear_Camera: "12MP (f/1.8) + 12MP (f/2.4) telephoto",
      Front_Camera: "7MP (f/2.2)",
      Battery: "3174mAh",
      Charging: "15W wired, 7.5W wireless",
      Port: "Lightning",
      Materials: "Stainless steel frame, Glass back",
      Protection: "IP68, Dust resistant",
      Colors: "Gold, Space Gray, Silver"
    },
    features: [
      "أول آيفون بشاشة كبيرة بالكامل",
      "أداء ممتاز للتصوير",
      "تصميم أنيق بدرجة فائقة",
      "شاشة OLED مذهلة",
      "اFace ID متطور"
    ],
    cons: [
      "لا يدعم 5G",
      "شاحن بطيء",
      "كاميرا واحدة أمامية فقط",
      "لا يوجد وضع التصوير الليلي"
    ]
  }
]},
    {
        id: 3,
        name: "Xiaomi",
        logo: "fas fa-bolt",
        logo: "./imge/download (10).png",
        color: "#FF6B00",
        description: "هواتف ذكية بمواصفات عالية وأسعار منافسة",
        phones: [
            {
                id: 301,
                name: "Xiaomi 14 Ultra",
                price_egp: 38999,
                price_usd: 999,
                image: "./images/phones/xiaomi/14-ultra.png",
                release_date: "فبراير 2024",
                specs: {
                    Display: "6.73-inch LTPO AMOLED, 3200×1440, 120Hz, 3000 nits",
                    Processor: "Snapdragon 8 Gen 3 (4nm)",
                    RAM: "12GB / 16GB LPDDR5X",
                    Storage: "256GB / 512GB / 1TB UFS 4.0",
                    Rear_Camera: "50MP (1-inch) + 50MP (ultrawide) + 50MP (telephoto) + 50MP (periscope)",
                    Front_Camera: "32MP",
                    Battery: "5300mAh",
                    Charging: "90W wired, 80W wireless",
                    Protection: "IP68, Ceramic body",
                    Features: "Leica co-engineered, Satellite communication"
                },
                features: [
                    "كاميرا 1-inch Leica الرئيسية",
                    "شحن 90W سلكي و80W لاسلكي",
                    "هيكل سيراميك فاخر",
                    "دعم الاتصال بالأقمار الصناعية",
                    "شاشة LTPO AMOLED ساطعة"
                ],
                cons: [
                    "سعر مرتفع",
                    "وزن ثقيل",
                    "تحديثات محدودة عالمياً"
                ]
            },
            {
                id: 302,
                name: "Xiaomi 13T Pro",
                price_egp: 18999,
                price_usd: 599,
                image: "./images/phones/xiaomi/13t-pro.png",
                release_date: "سبتمبر 2023",
                specs: {
                    Display: "6.67-inch AMOLED, 1220×2712, 144Hz",
                    Processor: "Dimensity 9200+",
                    RAM: "12GB / 16GB",
                    Storage: "256GB / 512GB / 1TB",
                    Rear_Camera: "50MP + 50MP + 12MP",
                    Battery: "5000mAh",
                    Charging: "120W wired"
                },
                features: [
                    "شحن 120W سريع جداً",
                    "شاشة 144Hz",
                    "كاميرا Leica",
                    "أداء ممتاز"
                ],
                cons: [
                    "لا يدعم الشحن اللاسلكي",
                    "تصميم بلاستيكي"
                ]
            }
        ]
    },
    {
        id: 4,
        name: "Huawei",
        logo: "fas fa-signal",
        logo: "./imge/download (3).png",
        color: "#D70022",
        description: "الابتكار في التصوير والبطارية والتصميم",
        phones: [
            {
                id: 401,
                name: "Huawei Mate 60 Pro+",
                price_egp: 45999,
                price_usd: 1099,
                image: "./image",
                release_date: "سبتمبر 2023",
                specs: {
                    Display: "6.82-inch LTPO OLED, 1260×2720, 120Hz",
                    Processor: "Kirin 9000S (7nm)",
                    RAM: "16GB",
                    Storage: "512GB / 1TB",
                    Rear_Camera: "50MP + 48MP + 40MP",
                    Battery: "5000mAh",
                    Charging: "88W wired, 50W wireless",
                    Satellite: "Beidou Satellite Messaging",
                    OS: "HarmonyOS 4.0"
                },
                features: [
                    "دعم الاتصال عبر الأقمار الصناعية",
                    "شحن 88W سريع",
                    "كاميرا XMAGE متطورة",
                    "تصميم مقاوم للماء IP68"
                ],
                cons: [
                    "لا يدعم خدمات جوجل",
                    "نظام تشغيل مختلف"
                ]
            }
        ]
    },
    {
        id: 5,
        name: "Oppo",
        logo: "fas fa-camera",
        logo: "./imge/OPPO_Logo_wiki.png",
        color: "#0088FF",
        description: "الريادة في الشحن السريع والتصوير",
        phones: [
            {
                id: 501,
                name: "Oppo Find X7 Ultra",
                price_egp: 37999,
                price_usd: 999,
                image: "./images/phones/oppo/find-x7-ultra.png",
                release_date: "يناير 2024",
                specs: {
                    Display: "6.82-inch LTPO AMOLED, 3168×1440, 120Hz",
                    Processor: "Snapdragon 8 Gen 3",
                    RAM: "12GB / 16GB",
                    Storage: "256GB / 512GB",
                    Rear_Camera: "50MP (LYT-900) + 50MP + 50MP + 50MP",
                    Battery: "5000mAh",
                    Charging: "100W wired, 50W wireless"
                },
                features: [
                    "كاميرا هاسيلبلاد متطورة",
                    "شحن 100W سريع",
                    "تصميم IP68",
                    "أداء قوي"
                ],
                cons: [
                    "لا يتوفر عالمياً",
                    "سعر مرتفع"
                ]
            }
        ]
    },
    {
        id: 6,
        name: "OnePlus",
        logo: "fas fa-flash",
        logo: "./imge/download (12).png",
        color: "#F5010C",
        description: "الأداء السريع والتحديثات السريعة",
        phones: [
            {
                id: 601,
                name: "OnePlus 12",
                price_egp: 31999,
                price_usd: 799,
                image: "./images/phones/oneplus/12.png",
                release_date: "ديسمبر 2023",
                specs: {
                    Display: "6.82-inch LTPO AMOLED, 3168×1440, 120Hz",
                    Processor: "Snapdragon 8 Gen 3",
                    RAM: "12GB / 16GB / 24GB",
                    Storage: "256GB / 512GB / 1TB",
                    Rear_Camera: "50MP + 48MP + 64MP",
                    Battery: "5400mAh",
                    Charging: "100W wired, 50W wireless"
                },
                features: [
                    "أسرع شحن 100W",
                    "ذاكرة تصل إلى 24GB",
                    "كاميرا Hasselblad",
                    "بطارية ضخمة"
                ],
                cons: [
                    "تصميم تقليدي",
                    "سعر مرتفع نسبياً"
                ]
            }
        ]
    },
    {
        id: 7,
        name: "Google",
        logo: "fab fa-google",
        logo: "./imge/download (11).png",
        color: "#4285F4",
        description: "هواتف Pixel مع الذكاء الاصطناعي المدمج",
        phones: [
            {
                id: 701,
                name: "Google Pixel 8 Pro",
                price_egp: 34999,
                price_usd: 999,
                image: "./images/phones/google/pixel8-pro.png",
                release_date: "أكتوبر 2023",
                specs: {
                    Display: "6.7-inch LTPO OLED, 1344×2992, 120Hz",
                    Processor: "Google Tensor G3",
                    RAM: "12GB",
                    Storage: "128GB / 256GB / 512GB",
                    Rear_Camera: "50MP + 48MP + 48MP",
                    Battery: "5050mAh",
                    Charging: "30W wired, 23W wireless",
                    AI_Features: "Magic Editor, Audio Magic Eraser, Best Take"
                },
                features: [
                    "معالج Tensor G3 مع ذكاء اصطناعي",
                    "كاميرا محسنة بالذكاء الاصطناعي",
                    "تحديثات لمدة 7 سنوات",
                    "تصميم متميز"
                ],
                cons: [
                    "الشحن البطيء",
                    "لا يتوفر في جميع الأسواق"
                ]
            }
        ]
    },
    {
        id: 8,
        name: "Realme",
        logo: "fas fa-rocket",
        logo: "./imge/download (6).png",
        color: "#FF5A30",
        description: "أفضل أداء للألعاب بسعر منافس",
        phones: [
            {
                id: 801,
                name: "Realme GT5 Pro",
                price_egp: 24999,
                price_usd: 649,
                image: "./images/phones/realme/gt5-pro.png",
                release_date: "ديسمبر 2023",
                specs: {
                    Display: "6.78-inch AMOLED, 2780×1264, 144Hz",
                    Processor: "Snapdragon 8 Gen 3",
                    RAM: "12GB / 16GB / 24GB",
                    Storage: "256GB / 512GB / 1TB",
                    Rear_Camera: "50MP (LYT-808) + 8MP + 50MP",
                    Battery: "5400mAh",
                    Charging: "100W wired, 50W wireless"
                },
                features: [
                    "شاشة 144Hz للألعاب",
                    "شحن 100W",
                    "ذاكرة 24GB",
                    "سعر تنافسي"
                ],
                cons: [
                    "الكاميرا متوسطة",
                    "تصميم تقليدي"
                ]
            }
        ]
    },
    {
        id: 9,
        name: "Vivo",
        logo: "fas fa-music",
        logo: "./imge/download (7).png",
        color: "#415FFF",
        description: "التميز في التصوير الذاتي وتصوير البورتريه",
        phones: [
            {
                id: 901,
                name: "Vivo X100 Pro",
                price_egp: 34999,
                price_usd: 899,
                image: "./images/phones/vivo/x100-pro.png",
                release_date: "نوفمبر 2023",
                specs: {
                    Display: "6.78-inch AMOLED, 2800×1260, 120Hz",
                    Processor: "Dimensity 9300",
                    RAM: "12GB / 16GB",
                    Storage: "256GB / 512GB / 1TB",
                    Rear_Camera: "50MP + 50MP + 50MP",
                    Battery: "5400mAh",
                    Charging: "100W wired, 50W wireless"
                },
                features: [
                    "معالج Dimensity 9300 القوي",
                    "كاميرا Zeiss ممتازة",
                    "شحن 100W سريع",
                    "تصميم متميز"
                ],
                cons: [
                    "سعر مرتفع",
                    "لا يتوفر عالمياً"
                ]
            }
        ]
    },
    {
        id: 10,
        name: "Tecno",
        logo: "fas fa-star",
        logo: "./imge/download (5).png",
        color: "#00A3FF",
        description: "هواتف ذكية بتقنيات مبتكرة للمستخدمين الشباب",
        phones: [
            {
                id: 1001,
                name: "Tecno Phantom V Fold",
                price_egp: 28999,
                price_usd: 899,
                image: "./images/phones/tecno/phantom-v-fold.png",
                release_date: "مايو 2023",
                specs: {
                    Main_Display: "7.85-inch LTPO AMOLED, 2000×2296, 120Hz",
                    Cover_Display: "6.42-inch AMOLED, 1080×2550, 120Hz",
                    Processor: "Dimensity 9000+",
                    RAM: "12GB",
                    Storage: "256GB / 512GB",
                    Rear_Camera: "50MP + 50MP + 13MP",
                    Battery: "5000mAh",
                    Charging: "45W wired"
                },
                features: [
                    "أرخص هاتف قابل للطي",
                    "شاشة داخلية كبيرة",
                    "تصميم مميز",
                    "أداء قوي"
                ],
                cons: [
                    "الكاميرا متوسطة",
                    "الشحن البطيء نسبياً"
                ]
            },
            {
                id: 1002,
                name: "Tecno Camon 20 Premier",
                price_egp: 8999,
                price_usd: 249,
                image: "./images/phones/tecno/camon20-premier.png",
                release_date: "يونيو 2023",
                specs: {
                    Display: "6.67-inch AMOLED, 1080×2400, 120Hz",
                    Processor: "Helio G99",
                    RAM: "8GB",
                    Storage: "256GB",
                    Rear_Camera: "108MP + 2MP + AI",
                    Battery: "5000mAh",
                    Charging: "45W wired"
                },
                features: [
                    "كاميرا 108MP",
                    "شاشة AMOLED 120Hz",
                    "شحن 45W سريع",
                    "سعر ممتاز"
                ],
                cons: [
                    "المعالج متوسط",
                    "تصميم بلاستيكي"
                ]
            }
        ]
    },
    {
        id: 11,
        name: "Infinix",
        logo: "fas fa-bolt",
        logo: "./imge/download (4).png",
        color: "#FF6B00",
        description: "هواتف ذكية ببطاريات عملاقة وأسعار مذهلة",
        phones: [
            {
                id: 1101,
                name: "Infinix Zero 30 5G",
                price_egp: 9999,
                price_usd: 279,
                image: "./images/phones/infinix/zero30.png",
                release_date: "سبتمبر 2023",
                specs: {
                    Display: "6.78-inch AMOLED, 1080×2400, 144Hz",
                    Processor: "Dimensity 8020",
                    RAM: "12GB",
                    Storage: "256GB",
                    Rear_Camera: "108MP + 13MP + 2MP",
                    Front_Camera: "50MP with 4K60 video",
                    Battery: "5000mAh",
                    Charging: "68W wired"
                },
                features: [
                    "كاميرا أمامية 50MP",
                    "شاشة 144Hz",
                    "شحن 68W سريع",
                    "سعر ممتاز"
                ],
                cons: [
                    "الكاميرات الخلفية الإضافية ضعيفة",
                    "تصميم تقليدي"
                ]
            },
            {
                id: 1102,
                name: "Infinix Hot 30i",
                price_egp: 4999,
                price_usd: 139,
                image: "./images/phones/infinix/hot30i.png",
                release_date: "أبريل 2023",
                specs: {
                    Display: "6.6-inch IPS LCD, 1080×2408, 90Hz",
                    Processor: "Helio G37",
                    RAM: "4GB / 8GB",
                    Storage: "64GB / 128GB",
                    Rear_Camera: "50MP + AI",
                    Battery: "5000mAh",
                    Charging: "18W wired"
                },
                features: [
                    "سعر منخفض جداً",
                    "بطارية 5000mAh",
                    "كاميرا 50MP",
                    "شاشة 90Hz"
                ],
                cons: [
                    "الأداء محدود",
                    "الشحن البطيء"
                ]
            }
        ]
    },
    {
        id: 12,
        name: "Nokia",
        logo: "fab fa-nokia",
        logo: "./imge/download.png",
        color: "#124191",
        description: "الهواتف المتينة والموثوقة مع التحديثات الطويلة",
        phones: [
            {
                id: 1201,
                name: "Nokia XR21",
                price_egp: 14999,
                price_usd: 499,
                image: "./images/phones/nokia/xr21.png",
                release_date: "مايو 2023",
                specs: {
                    Display: "6.49-inch IPS LCD, 1080×2400, 120Hz",
                    Processor: "Snapdragon 695",
                    RAM: "6GB",
                    Storage: "128GB",
                    Rear_Camera: "64MP + 8MP",
                    Battery: "4800mAh",
                    Protection: "IP69K, MIL-STD-810H",
                    Updates: "3 years OS, 4 years security"
                },
                features: [
                    "مقاوم للماء والغبار IP69K",
                    "متين للغاية",
                    "تحديثات طويلة الأمد",
                    "تصميم كلاسيكي"
                ],
                cons: [
                    "المعالج متوسط",
                    "شاشة LCD وليست AMOLED"
                ]
            }
        ]
    },
    {
        id: 13,
        name: "Motorola",
        logo: "fas fa-m",
        logo: "./imge/m.png",
        color: "#E11422",
        description: "هواتف قابلة للطي وتصاميم مبتكرة",
        phones: [
            {
                id: 1301,
                name: "Motorola Razr 40 Ultra",
                price_egp: 39999,
                price_usd: 999,
                image: "./images/phones/motorola/razr40-ultra.png",
                release_date: "يونيو 2023",
                specs: {
                    Main_Display: "6.9-inch POLED, 1080×2640, 165Hz",
                    Cover_Display: "3.6-inch POLED",
                    Processor: "Snapdragon 8+ Gen 1",
                    RAM: "8GB / 12GB",
                    Storage: "256GB / 512GB",
                    Rear_Camera: "12MP + 13MP",
                    Battery: "3800mAh",
                    Charging: "30W wired, 5W wireless"
                },
                features: [
                    "شاشة خارجية كبيرة",
                    "تصميم Razr الكلاسيكي",
                    "مفصلات محسنة",
                    "شاشة داخلية 165Hz"
                ],
                cons: [
                    "البطارية صغيرة",
                    "الكاميرا متوسطة"
                ]
            }
        ]
    },
    {
        id: 14,
        name: "Sony",
        logo: "fab fa-playstation",
        logo: "./imge/sony.png",
        color: "#0066CC",
        description: "هواتف مخصصة للتصوير الفوتوغرافي والفيديو",
        phones: [
            {
                id: 1401,
                name: "Sony Xperia 1 V",
                price_egp: 49999,
                price_usd: 1399,
                image: "./images/phones/sony/xperia1-v.png",
                release_date: "يوليو 2023",
                specs: {
                    Display: "6.5-inch 4K OLED, 1644×3840, 120Hz",
                    Processor: "Snapdragon 8 Gen 2",
                    RAM: "12GB",
                    Storage: "256GB / 512GB",
                    Rear_Camera: "48MP + 12MP + 12MP",
                    Front_Camera: "12MP",
                    Battery: "5000mAh",
                    Charging: "30W wired, 15W wireless",
                    Audio: "3.5mm jack, Front-facing speakers",
                    Features: "4K 120fps video, Photo Pro, Cinema Pro"
                },
                features: [
                    "شاشة 4K OLED مذهلة",
                    "كاميرا Exmor RS محسنة",
                    "مخرج سماعة رأس 3.5mm",
                    "ميكروفونات احترافية"
                ],
                cons: [
                    "سعر مرتفع جداً",
                    "الشحن البطيء",
                    "تصميم غير حديث"
                ]
            }
        ]
    },
    {
        id: 15,
        name: "Asus",
        logo: "fas fa-gamepad",
        logo: "./imge/asus).png",
        color: "#000000",
        description: "هواتف الألعاب المميزة بأداء استثنائي",
        phones: [
            {
                id: 1501,
                name: "Asus ROG Phone 8 Pro",
                price_egp: 44999,
                price_usd: 1199,
                image: "./images/phones/asus/rog8-pro.png",
                release_date: "يناير 2024",
                specs: {
                    Display: "6.78-inch AMOLED, 2448×1080, 165Hz LTPO",
                    Processor: "Snapdragon 8 Gen 3",
                    RAM: "16GB / 24GB",
                    Storage: "512GB / 1TB",
                    Rear_Camera: "50MP + 13MP + 32MP",
                    Battery: "5500mAh",
                    Charging: "65W wired, 15W wireless",
                    Cooling: "AeroActive Cooler 8",
                    Features: "AirTrigger 8, RGB lighting, IP68"
                },
                features: [
                    "شاشة 165Hz للألعاب",
                    "نظام تبريد مدمج",
                    "أزرار AirTrigger",
                    "إضاءة RGB",
                    "مقاوم للماء IP68"
                ],
                cons: [
                    "سعر مرتفع",
                    "تصميم غامر",
                    "وزن ثقيل"
                ]
            }
        ]
    },
    {
        id: 16,
        name: "Honor",
        logo: "fas fa-crown",
        logo: "./imge/download (2).png",
        color: "#000000",
        description: "هواتف ذكية بمواصفات متطورة وتصاميم أنيقة",
        phones: [
            {
                id: 1601,
                name: "Honor Magic 6 Pro",
                price_egp: 34999,
                price_usd: 899,
                image: "./images/phones/honor/magic6-pro.png",
                release_date: "فبراير 2024",
                specs: {
                    Display: "6.8-inch OLED, 2800×1280, 120Hz LTPO",
                    Processor: "Snapdragon 8 Gen 3",
                    RAM: "12GB / 16GB",
                    Storage: "256GB / 512GB / 1TB",
                    Rear_Camera: "50MP + 50MP + 180MP",
                    Battery: "5600mAh",
                    Charging: "80W wired, 66W wireless"
                },
                features: [
                    "كاميرا 180MP",
                    "بطارية ضخمة",
                    "شحن لاسلكي سريع",
                    "تصميم متميز"
                ],
                cons: [
                    "لا يدعم خدمات جوجل عالمياً",
                    "سعر مرتفع"
                ]
            }
        ]
    },
    {
        id: 17,
        name: "ZTE",
        logo: "fas fa-signal",
        logo: "./imge/zte).png",
        color: "#0099FF",
        description: "تقنيات اتصال متقدمة وهواتف قابلة للطي",
        phones: [
            {
                id: 1701,
                name: "ZTE Nubia Z60 Ultra",
                price_egp: 29999,
                price_usd: 799,
                image: "./images/phones/zte/nubia-z60-ultra.png",
                release_date: "ديسمبر 2023",
                specs: {
                    Display: "6.8-inch AMOLED, 1116×2480, 120Hz",
                    Processor: "Snapdragon 8 Gen 3",
                    RAM: "8GB / 12GB / 16GB",
                    Storage: "256GB / 512GB / 1TB",
                    Rear_Camera: "50MP + 50MP + 64MP",
                    Battery: "6000mAh",
                    Charging: "80W wired"
                },
                features: [
                    "بطارية 6000mAh",
                    "كاميرا تحت الشاشة الكاملة",
                    "شاشة بدون ثقوب",
                    "أداء قوي"
                ],
                cons: [
                    "لا يتوفر عالمياً",
                    "الكاميرا متوسطة"
                ]
            }
        ]
    },
    {
        id: 18,
        name: "Lenovo",
        logo: "fas fa-laptop",
        logo: "./imge/lenovo.png",
        color: "#E2231A",
        description: "أجهزة قابلة للتحويل وتصاميم متعددة الاستخدامات",
        phones: [
            {
                id: 1801,
                name: "Lenovo Legion Y90",
                price_egp: 27999,
                price_usd: 699,
                image: "./images/phones/lenovo/legion-y90.png",
                release_date: "مارس 2023",
                specs: {
                    Display: "6.92-inch AMOLED, 1080×2460, 144Hz",
                    Processor: "Snapdragon 8 Gen 1",
                    RAM: "12GB / 16GB / 18GB",
                    Storage: "256GB / 512GB UFS 3.1",
                    Rear_Camera: "64MP + 13MP",
                    Battery: "5600mAh",
                    Charging: "68W wired"
                },
                features: [
                    "أداء ألعاب قوي",
                    "تبريد فعال",
                    "بطارية ضخمة",
                    "مفاتيح لمسية"
                ],
                cons: [
                    "وزن ثقيل",
                    "تصميم غامر"
                ]
            }
        ]
    },
    {
        id: 19,
        name: "Alcatel",
        logo: "fas fa-mobile",
        logo: "./imge/Alcatel.png",
        color: "#FF0000",
        description: "هواتف اقتصادية للميزانية المحدودة",
        phones: [
            {
                id: 1901,
                name: "Alcatel 3X (2023)",
                price_egp: 3999,
                price_usd: 119,
                image: "./imge/Alcatel 3X.png",
                release_date: "يناير 2023",
                specs: {
                    Display: "6.52-inch IPS LCD, 720×1600, 90Hz",
                    Processor: "Helio G37",
                    RAM: "4GB",
                    Storage: "64GB",
                    Rear_Camera: "50MP + 2MP + 2MP",
                    Battery: "5000mAh",
                    Charging: "10W wired"
                },
                features: [
                    "سعر منخفض جداً",
                    "بطارية طويلة الأمد",
                    "شاشة 90Hz",
                    "كاميرا 50MP"
                ],
                cons: [
                    "الأداء ضعيف",
                    "الشحن البطيء",
                    "شاشة بدقة منخفضة"
                ]
            }
        ]
    },
    {
        id: 20,
        name: "BlackBerry",
        logo: "fas fa-keyboard",
        logo: "./imge/BlackBerry.png",
        color: "#000000",
        description: "هواتف الأمان والخصوصية مع لوحة مفاتيح فيزيائية",
        phones: [
            {
                id: 2001,
                name: "BlackBerry KEY2 LE",
                price_egp: 8999,
                price_usd: 399,
                image: "./images/phones/blackberry/key2-le.png",
                release_date: "أكتوبر 2018",
                specs: {
                    Display: "4.5-inch IPS LCD, 1080×1620",
                    Processor: "Snapdragon 636",
                    RAM: "4GB",
                    Storage: "64GB",
                    Rear_Camera: "13MP + 5MP",
                    Battery: "3000mAh",
                    Keyboard: "Physical QWERTY",
                    Security: "DTEK security suite"
                },
                features: [
                    "لوحة مفاتيح فيزيائية",
                    "أمان وخصوصية متميزة",
                    "تصميم كلاسيكي",
                    "متانة عالية"
                ],
                cons: [
                    "إصدار قديم",
                    "أداء محدود",
                    "شاشة صغيرة"
                ]
            }
        ]
    },
    {
        id: 21,
        name: "HTC",
        logo: "fas fa-mobile",
        logo: "./imge/download (8).png",
        color: "#652D90",
        description: "الابتكار في الصوت والتصميم",
        phones: [
            {
                id: 2101,
                name: "HTC U23 Pro",
                price_egp: 17999,
                price_usd: 499,
                image: "./images/phones/htc/u23-pro.png",
                release_date: "مايو 2023",
                specs: {
                    Display: "6.7-inch OLED, 1080×2400, 120Hz",
                    Processor: "Snapdragon 7 Gen 1",
                    RAM: "8GB",
                    Storage: "256GB",
                    Rear_Camera: "108MP + 8MP + 2MP + 2MP",
                    Audio: "Stereo speakers, Hi-Res Audio",
                    Battery: "4600mAh",
                    Charging: "30W wired, 15W wireless"
                },
                features: [
                    "صوت BoomSound متميز",
                    "شاشة OLED 120Hz",
                    "كاميرا 108MP",
                    "تصميم Liquid Surface"
                ],
                cons: [
                    "المعالج متوسط",
                    "سعر مرتفع نسبياً"
                ]
            }
        ]
    },
    {
        id: 22,
        name: "LG",
        logo: "fas fa-tv",
        logo: "./imge/LG Wing.png",
        color: "#A50034",
        description: "شاشات OLED متميزة وتصاميم مبتكرة",
        phones: [
            {
                id: 2201,
                name: "LG Wing",
                price_egp: 19999,
                price_usd: 599,
                image: "./imge/LG Wing.png",
                release_date: "سبتمبر 2020",
                specs: {
                    Main_Display: "6.8-inch P-OLED, 1080×2460",
                    Second_Display: "3.9-inch G-OLED, 1080×1240",
                    Processor: "Snapdragon 765G",
                    RAM: "8GB",
                    Storage: "256GB",
                    Rear_Camera: "64MP + 13MP + 12MP",
                    Battery: "4000mAh",
                    Charging: "25W wired, 10W wireless"
                },
                features: [
                    "تصميم Wing المبتكر",
                    "شاشتين عمليتين",
                    "كاميرا Gimbal",
                    "متانة عالية"
                ],
                cons: [
                    "إصدار قديم",
                    "المعالج متوسط",
                    "لا يتوفر حالياً"
                ]
            }
        ]
    },
    {
        id: 23,
        name: "Sharp",
        logo: "fas fa-camera",
        logo: "./imge/Sharp.png",
        color: "#E60012",
        description: "شاشات IGZO متطورة وتصاميم فريدة",
        phones: [
            {
                id: 2301,
                name: "Sharp Aquos R8s Pro",
                price_egp: 39999,
                price_usd: 1099,
                image: "./images/phones/sharp/aquos-r8s-pro.png",
                release_date: "يونيو 2023",
                specs: {
                    Display: "6.6-inch Pro IGZO OLED, 2730×1260, 240Hz",
                    Processor: "Snapdragon 8 Gen 2",
                    RAM: "12GB",
                    Storage: "256GB",
                    Rear_Camera: "47MP + 2MP",
                    Battery: "5000mAh",
                    Charging: "27W wired"
                },
                features: [
                    "شاشة 240Hz متطورة",
                    "كاميرا Leica",
                    "تصميم اليابان الأصيل",
                    "أداء قوي"
                ],
                cons: [
                    "لا يتوفر عالمياً",
                    "سعر مرتفع جداً"
                ]
            }
        ]
    },
    {
        id: 24,
        name: "Panasonic",
        logo: "fas fa-camera",
        logo: "./imge/Panasonic.jpeg",
        color: "#0F4C9E",
        description: "هواتف Tough مقاومة للظروف القاسية",
        phones: [
            {
                id: 2401,
                name: "Panasonic Toughbook FZ-T1",
                price_egp: 29999,
                price_usd: 899,
                image: "./images/phones/panasonic/toughbook-fz-t1.png",
                release_date: "أكتوبر 2022",
                specs: {
                    Display: "5.0-inch HD, 720×1280",
                    Processor: "Snapdragon 660",
                    RAM: "4GB",
                    Storage: "64GB",
                    Battery: "3200mAh",
                    Protection: "IP66, IP68, IP69K, MIL-STD-810H",
                    Features: "Barcode scanner, Walkie-talkie"
                },
                features: [
                    "مقاوم للغاية للصدمات",
                    "ماسح باركود مدمج",
                    "إمكانية الاتصال اللاسلكي",
                    "متانة عالية للغاية"
                ],
                cons: [
                    "مواصفات قديمة",
                    "سعر مرتفع للمواصفات",
                    "شاشة صغيرة"
                ]
            }
        ]
    },
    {
        id: 25,
        name: "Cat",
        logo: "fas fa-hard-hat",
        logo: "./imge/Cat.jpeg",
        color: "#FF6A00",
        description: "هواتف متينة للعاملين في الظروف الصعبة",
        phones: [
            {
                id: 2501,
                name: "Cat S75",
                price_egp: 17999,
                price_usd: 599,
                image: "./images/phones/cat/s75.png",
                release_date: "فبراير 2023",
                specs: {
                    Display: "6.58-inch IPS LCD, 1080×2408, 120Hz",
                    Processor: "Dimensity 930",
                    RAM: "6GB",
                    Storage: "128GB",
                    Rear_Camera: "50MP + 8MP + 2MP",
                    Battery: "5000mAh",
                    Protection: "IP68, IP69, MIL-STD-810H",
                    Satellite: "Bullitt Satellite Messenger"
                },
                features: [
                    "مقاوم للغاية للصدمات",
                    "اتصال عبر الأقمار الصناعية",
                    "مقاوم للماء حتى 5 أمتار",
                    "متانة عالية"
                ],
                cons: [
                    "مواصفات متوسطة",
                    "سعر مرتفع",
                    "تصميم سميك"
                ]
            }
        ]
    }
];

// دالة للحصول على جميع الهواتف
function getAllPhones() {
    const allPhones = [];
    companies.forEach(company => {
        company.phones.forEach(phone => {
            allPhones.push({
                ...phone,
                company: company.name,
                companyId: company.id,
                companyColor: company.color,
                companyLogo: company.logo,
                companyImage: company.image
            });
        });
    });
    return allPhones;
}

// دالة للبحث عن هواتف
function searchPhones(query) {
    const allPhones = getAllPhones();
    query = query.toLowerCase();
    return allPhones.filter(phone => 
        phone.name.toLowerCase().includes(query) ||
        phone.company.toLowerCase().includes(query) ||
        Object.values(phone.specs).some(value => 
            value.toString().toLowerCase().includes(query)
        )
    );
}

// دالة للحصول على هاتف بواسطة ID
function getPhoneById(id) {
    const allPhones = getAllPhones();
    return allPhones.find(phone => phone.id == id);
}

// دالة للحصول على شركة بواسطة ID
function getCompanyById(id) {
    return companies.find(company => company.id == id);
}

// دالة للحصول على جميع الشركات
function getAllCompanies() {
    return companies;
}
// دالة للحصول على هواتف شركة معينة
function getPhonesByCompany(companyId) {
    const company = getCompanyById(companyId);
    return company ? company.phones.map(phone => ({
        ...phone,
        company: company.name,
        companyId: company.id,
        companyColor: company.color,
        companyLogo: company.logo,
        companyImage: company.image
    })) : [];
}

// دالة للبحث عن شركات
function searchCompanies(query) {
    query = query.toLowerCase();
    return companies.filter(company => 
        company.name.toLowerCase().includes(query) ||
        company.description.toLowerCase().includes(query)
    );
}

// دالة للحصول على الهواتف المميزة
function getFeaturedPhones(count = 10) {
    const allPhones = getAllPhones();
    return allPhones
        .filter(phone => phone.price_egp > 15000) // هواتف راقية
        .sort(() => Math.random() - 0.5)
        .slice(0, count);
}

// دالة للحصول على هواتف حسب الفئة السعرية
function getPhonesByPriceRange(minPrice, maxPrice) {
    const allPhones = getAllPhones();
    return allPhones.filter(phone => 
        phone.price_egp >= minPrice && phone.price_egp <= maxPrice
    );
}

// دالة للحصول على هواتف حديثة الإصدار
function getLatestPhones(count = 10) {
    const allPhones = getAllPhones();
    return allPhones
        .sort((a, b) => new Date(b.release_date) - new Date(a.release_date))
        .slice(0, count);
}

// دالة للحصول على هواتف حسب المعالج
function getPhonesByProcessor(processorName) {
    const allPhones = getAllPhones();
    return allPhones.filter(phone => 
        phone.specs.Processor && phone.specs.Processor.toLowerCase().includes(processorName.toLowerCase())
    );
}

// دالة للحصول على هواتف قابلة للطي
function getFoldablePhones() {
    const allPhones = getAllPhones();
    return allPhones.filter(phone => 
        phone.name.toLowerCase().includes('fold') || 
        phone.name.toLowerCase().includes('flip') ||
        (phone.specs.Main_Display && phone.specs.Cover_Display)
    );
}

// دالة للحصول على هواتف الألعاب
function getGamingPhones() {
    const allPhones = getAllPhones();
    return allPhones.filter(phone => 
        phone.name.toLowerCase().includes('rog') ||
        phone.name.toLowerCase().includes('legion') ||
        phone.name.toLowerCase().includes('gaming') ||
        (phone.specs.Display && phone.specs.Display.includes('Hz') && parseInt(phone.specs.Display.split('Hz')[0]) >= 144)
    );
}

// دالة للحصول على هواتف التصوير
function getCameraPhones() {
    const allPhones = getAllPhones();
    return allPhones.filter(phone => 
        phone.specs.Rear_Camera && (
            phone.specs.Rear_Camera.includes('108MP') ||
            phone.specs.Rear_Camera.includes('200MP') ||
            phone.name.toLowerCase().includes('ultra') ||
            phone.name.toLowerCase().includes('pro')
        )
    );
}

// دالة للحصول على هواتف البطارية الكبيرة
function getBigBatteryPhones() {
    const allPhones = getAllPhones();
    return allPhones.filter(phone => 
        phone.specs.Battery && parseInt(phone.specs.Battery) >= 6000
    ).sort((a, b) => parseInt(b.specs.Battery) - parseInt(a.specs.Battery));
}

// تصدير الدوال للاستخدام في ملفات أخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        companies,
        getAllPhones,
        getPhoneById,
        getCompanyById,
        searchPhones,
        getPhonesByCompany,
        searchCompanies,
        getFeaturedPhones,
        getPhonesByPriceRange,
        getLatestPhones,
        getPhonesByProcessor,
        getFoldablePhones,
        getGamingPhones,
        getCameraPhones,
        getBigBatteryPhones
    };
}