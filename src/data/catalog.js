import { IMAGES } from './images';

/**
 * Complete bilingual catalog for Hurghada Calling.
 * Strictly factual — no invented prices, durations, departure times,
 * ratings, availability claims, or included services.
 */

export const CATEGORIES = [
  {
    id: 'sea-and-boat-trips',
    slug: 'sea-and-boat-trips',
    icon: 'Anchor',
    title: { en: 'Sea & Boat Trips', ar: 'رحلات البحر والقوارب' },
    shortTitle: { en: 'Sea & Boats', ar: 'البحر والقوارب' },
    description: {
      en: 'Island escapes, dolphin encounters, coral reef diving, snorkeling, yacht charters, and water sports across the Red Sea.',
      ar: 'رحلات الجزر، مشاهدة الدلافين، الغطس، السنوركلينج، اليخوت الخاصة، والألعاب المائية في البحر الأحمر.',
    },
    image: IMAGES.orangeBay,
    alt: {
      en: 'Aerial view of Orange Bay island and turquoise Red Sea water with tour boats',
      ar: 'صورة جوية لجزيرة أورانج باي والمياه الفيروزية للبحر الأحمر',
    },
  },
  {
    id: 'safari-and-desert',
    slug: 'safari-and-desert',
    icon: 'Compass',
    title: { en: 'Safari & Desert', ar: 'السفاري والصحراء' },
    shortTitle: { en: 'Desert Safari', ar: 'السفاري والصحراء' },
    description: {
      en: 'Quad bike trails, jeep expeditions, private buggies, camel and horse rides, desert sunsets, stargazing, and Bedouin hospitality.',
      ar: 'مغامرات البيتش باجي، رحلات الجيب، الباجي الخاص، ركوب الجمال والخيل، الغروب الصحراوي، ومشاهدة النجوم وزيارة البدو.',
    },
    image: IMAGES.desertSunsetJeeps,
    alt: {
      en: 'Desert safari jeeps driving through golden mountains toward sunset',
      ar: 'سيارات جيب سفاري تعبر جبال الصحراء وقت الغروب',
    },
  },
  {
    id: 'historical-and-culture',
    slug: 'historical-and-culture',
    icon: 'Landmark',
    title: { en: 'Historical & Culture', ar: 'الجولات التاريخية والثقافية' },
    shortTitle: { en: 'History & Culture', ar: 'تاريخ وثقافة' },
    description: {
      en: 'Iconic day journeys from Hurghada to Cairo’s Pyramids and Egyptian Museum, plus Luxor’s temples, tombs, and sunrise balloons.',
      ar: 'جولات يومية من الغردقة إلى أهرامات الجيزة والمتحف المصري، ومعابد ومقابر الأقصر ومنطاد الشروق.',
    },
    image: IMAGES.karnakWarm,
    alt: {
      en: 'Monumental sandstone columns of Karnak Temple in Luxor',
      ar: 'أعمدة معبد الكرنك الضخمة في الأقصر',
    },
  },
  {
    id: 'family-and-kids',
    slug: 'family-and-kids',
    icon: 'Users',
    title: { en: 'Family & Kids', ar: 'العائلة والأطفال' },
    shortTitle: { en: 'Family & Kids', ar: 'العائلة والأطفال' },
    description: {
      en: 'Relaxed marine discovery, aquarium tunnels, water parks, family safaris, and enjoyable outings suited for all ages.',
      ar: 'أنشطة بحرية وترفيهية ممتعة تشمل الأكواريوم، الألعاب المائية، السفاري العائلي، ورحلات القوارب المناسبة لجميع الأعمار.',
    },
    image: IMAGES.aquariumFamily,
    alt: {
      en: 'Family smiling inside the underwater glass shark tunnel at Hurghada Grand Aquarium',
      ar: 'عائلة داخل النفق الزجاجي في جراند أكواريوم الغردقة',
    },
  },
  {
    id: 'city-tours',
    slug: 'city-tours',
    icon: 'Building2',
    title: { en: 'City Tours', ar: 'جولات المدينة' },
    shortTitle: { en: 'City Tours', ar: 'جولات المدينة' },
    description: {
      en: 'Guided explorations of Hurghada, El Gouna lagoons, marinas, traditional local markets, and everyday Red Sea culture.',
      ar: 'جولات للتعرف على الغردقة والجونة والمراسي والأسواق المحلية التقليدية وأجواء البحر الأحمر الأصيلة.',
    },
    image: IMAGES.localMarket,
    alt: {
      en: 'Traditional Egyptian local market alley filled with lanterns and crafts',
      ar: 'سوق مصري تقليدي مليء بالفوانيس والمشغولات اليدوية',
    },
  },
  {
    id: 'private-transfers',
    slug: 'private-transfers',
    icon: 'CarFront',
    title: { en: 'Private Transfers', ar: 'التوصيلات الخاصة' },
    shortTitle: { en: 'Transfers', ar: 'التوصيلات' },
    description: {
      en: 'Private airport, hotel, and intercity transfers across Hurghada, Red Sea resorts, Marsa Alam, Luxor, and Cairo.',
      ar: 'توصيلات خاصة بين المطار والفنادق والمدن في الغردقة ومنتجعات البحر الأحمر ومرسى علم والأقصر والقاهرة.',
    },
    image: IMAGES.transferSedan,
    alt: {
      en: 'Executive private transfer sedan waiting by the Red Sea coast',
      ar: 'سيارة توصيل خاصة فاخرة على ساحل البحر الأحمر',
    },
  },
  {
    id: 'spa-and-wellness',
    slug: 'spa-and-wellness',
    icon: 'Sparkles',
    title: { en: 'Spa & Wellness', ar: 'السبا والاسترخاء' },
    shortTitle: { en: 'Spa & Wellness', ar: 'سبا واسترخاء' },
    description: {
      en: 'Moroccan bath rituals, soothing massages, and calming spa experiences to unwind after sea and desert adventures.',
      ar: 'حمام مغربي، جلسات مساج مريحة، وبرامج سبا للاسترخاء وتجديد النشاط بعد مغامرات البحر والصحراء.',
    },
    image: IMAGES.spaWellness,
    alt: {
      en: 'Calm modern spa and massage treatment room',
      ar: 'غرفة سبا ومساج هادئة ومجهزة للاسترخاء',
    },
  },
];

export const EXCURSIONS = [
  // ------------------------------------------------------------------
  // 1. SEA & BOAT TRIPS (16)
  // ------------------------------------------------------------------
  {
    id: 'orange-bay-island',
    categoryId: 'sea-and-boat-trips',
    popular: true,
    title: { en: 'Orange Bay Island Trip', ar: 'رحلة جزيرة أورانج باي' },
    description: {
      en: 'Spend the day at one of the Red Sea’s signature shallow turquoise bays with white sand and open-water stops.',
      ar: 'استمتع بيوم مميز في أحد أشهر شواطئ البحر الأحمر بمياهه الفيروزية الضحلة ورماله البيضاء.',
    },
    image: IMAGES.orangeBay,
    alt: { en: 'Aerial view of Orange Bay island', ar: 'منظر جوي لجزيرة أورانج باي' },
  },
  {
    id: 'hula-hula-island',
    categoryId: 'sea-and-boat-trips',
    popular: true,
    title: { en: 'Hula Hula Island', ar: 'جزيرة هولا هولا' },
    description: {
      en: 'Relax beneath thatched beach umbrellas overlooking clear blue water with a lively island atmosphere.',
      ar: 'استرخِ تحت المظلات الشاطئية أمام المياه الصافية واستمتع بأجواء الجزيرة الهادئة والمنعشة.',
    },
    image: IMAGES.hulaHula,
    alt: { en: 'Hula Hula Beach Island wooden sign and umbrellas', ar: 'شاطئ جزيرة هولا هولا ومظلاته الخشبية' },
  },
  {
    id: 'dolphin-house',
    categoryId: 'sea-and-boat-trips',
    popular: true,
    title: { en: 'Dolphin House', ar: 'بيت الدلافين (دولفين هاوس)' },
    description: {
      en: 'Head out across open Red Sea waters to watch wild dolphins in their natural habitat and explore coral spots.',
      ar: 'أبحر في مياه البحر الأحمر لمشاهدة الدلافين في بيئتها الطبيعية واكتشاف مواقع الشعاب المرجانية.',
    },
    image: IMAGES.dolphin,
    alt: { en: 'Wild dolphin swimming in clear blue ocean water', ar: 'دلفين يسبح في مياه البحر الزرقاء الصافية' },
  },
  {
    id: 'scuba-diving',
    categoryId: 'sea-and-boat-trips',
    popular: true,
    title: { en: 'Scuba Diving', ar: 'رحلات الغطس (سكوبا دايفينج)' },
    description: {
      en: 'Explore colorful Red Sea coral walls and marine life alongside experienced diving guides.',
      ar: 'اكتشف الشعاب المرجانية الملونة والحياة البحرية الغنية في البحر الأحمر برفقة مرشدي غطس متخصصين.',
    },
    image: IMAGES.scubaRedCoral,
    alt: { en: 'Scuba diver swimming next to vibrant red corals', ar: 'غواص يستكشف الشعاب المرجانية الحمراء في البحر الأحمر' },
  },
  {
    id: 'snorkeling',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Snorkeling', ar: 'رحلات السنوركلينج' },
    description: {
      en: 'Float over sunlit reef gardens teeming with tropical fish and clear coastal visibility.',
      ar: 'استمتع بمشاهدة الأسماك الاستوائية والحدائق المرجانية المضيئة بأشعة الشمس في مياه صافية.',
    },
    image: IMAGES.snorkeling,
    alt: { en: 'Orange tropical reef fish swimming along coral formations', ar: 'أسماك مرجانية ملونة تسبح حول الشعاب تحت الماء' },
  },
  {
    id: 'parasailing',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Parasailing', ar: 'الباراسيلينج (الطيران بالباراشوت)' },
    description: {
      en: 'Soar above the turquoise coastline for sweeping aerial views of Hurghada’s resorts and Red Sea horizon.',
      ar: 'حلّق فوق مياه البحر الأحمر الفيروزية واستمتع بإطلالات بانورامية ساحرة على سواحل الغردقة.',
    },
    image: IMAGES.parasailing,
    alt: { en: 'Colorful parasail launching from a boat above turquoise water', ar: 'طيران بالباراشوت فوق مياه البحر الأحمر' },
  },
  {
    id: 'private-speedboat-trips',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Private Speedboat Trips', ar: 'رحلات القارب السريع الخاص' },
    description: {
      en: 'Charter a flexible private speedboat to visit calm bays, reefs, and offshore islands at your own pace.',
      ar: 'استأجر قارباً سريعاً خاصاً لزيارة الخلجان الهادئة والجزر ومواقع الشعاب المرجانية على راحتك.',
    },
    image: IMAGES.boatAdventures,
    alt: { en: 'White boat moored in a turquoise Red Sea coastal bay', ar: 'قارب أبيض في خليج فيروزي هادئ' },
  },
  {
    id: 'vip-private-boat',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'VIP Private Boat', ar: 'قارب خاص VIP' },
    description: {
      en: 'An elevated private day at sea designed for couples, families, or celebrations seeking privacy and comfort.',
      ar: 'تجربة بحرية خاصة وراقية مناسبة للأزواج والعائلات والمناسبات الباحثة عن الخصوصية والراحة.',
    },
    image: IMAGES.vipYacht,
    alt: { en: 'White luxury motor yacht sailing across turquoise sea', ar: 'يخت خاص أبيض يبحر في البحر الأحمر' },
  },
  {
    id: 'paradise-island',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Paradise Island', ar: 'جزيرة بارادايس' },
    description: {
      en: 'Unwind on soft sunlit sand framed by gentle lagoon waters and scenic reef scenery.',
      ar: 'استمتع بالاسترخاء على الرمال الناعمة المحاطة بمياه فيروزية هادئة ومشاهد بحرية خلابة.',
    },
    image: IMAGES.islandTrips,
    alt: { en: 'Aerial view of tropical island beach and turquoise reef lagoon', ar: 'صورة جوية لشاطئ جزيرة استوائية ومياه فيروزية' },
  },
  {
    id: 'sea-scope-submarine',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Sea Scope Submarine', ar: 'غواصة سي سكوب' },
    description: {
      en: 'Observe underwater corals and passing fish from panoramic observation windows without getting wet.',
      ar: 'شاهد الشعاب المرجانية والأسماك الملونة عبر النوافذ البانورامية تحت الماء دون الحاجة للسباحة.',
    },
    image: IMAGES.seaScopeBoat,
    alt: { en: 'Two-deck glass-bottom observation boat cruising on blue water', ar: 'قارب سي سكوب ذو طابقين يبحر في مياه البحر الأحمر' },
  },
  {
    id: 'pirates-sailing-boat',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Pirates Sailing Boat', ar: 'سفينة القراصنة الشراعية' },
    description: {
      en: 'A memorable sailing-style excursion combining open-deck relaxation, scenic cruising, and sea stops.',
      ar: 'رحلة بحرية ممتعة بطابع شراعي مميز تجمع بين الاسترخاء على السطح والتوقفات البحرية.',
    },
    image: IMAGES.seaTripsAerial,
    alt: { en: 'Aerial view of white sailing yacht anchored in turquoise sea', ar: 'يخت شراعي أبيض وسط المياه الفيروزية' },
  },
  {
    id: 'luxury-yacht-trips',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Luxury Yacht Trips', ar: 'رحلات اليخوت الفاخرة' },
    description: {
      en: 'Cruise across calm golden horizons aboard a spacious modern yacht with curated coastal stops.',
      ar: 'أبحر وسط أفق البحر الأحمر الذهبي على متن يخت حديث وواسع مع توقفات ساحلية مختارة.',
    },
    image: IMAGES.luxuryYachtSunset,
    alt: { en: 'Luxury yacht cruising calmly during golden sunset on the Red Sea', ar: 'يخت فاخر يبحر بهدوء وقت غروب الشمس' },
  },
  {
    id: 'nefertari-cruise',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Nefertari Cruise', ar: 'رحلة نفرتاري البحرية' },
    description: {
      en: 'Set sail on a uniquely styled Red Sea cruise combining underwater viewing decks and coastal sightseeing.',
      ar: 'رحلة بحرية مميزة تجمع بين الإطلالات البحرية الفريدة واستكشاف معالم البحر الأحمر.',
    },
    image: IMAGES.seaScopeBoat,
    alt: { en: 'Scenic cruise vessel navigating clear turquoise waters', ar: 'سفينة سياحية تبحر في مياه صافية' },
  },
  {
    id: 'abu-dabbab-turtle-beach',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Abu Dabbab Turtle Beach', ar: 'شاطئ أبو دباب (السلاحف البحرية)' },
    description: {
      en: 'Visit a sheltered southern bay renowned for sandy reef entries and sightings of sea turtles in calm water.',
      ar: 'زر خليج أبو دباب الشهير بشاطئه الرملي الهادئ وفرص مشاهدة السلاحف البحرية في مياهه الصافية.',
    },
    image: IMAGES.scubaUnderwater,
    alt: { en: 'Diver gliding above bright coral gardens in clear blue water', ar: 'غواص فوق الحدائق المرجانية في مياه صافية' },
  },
  {
    id: 'sataya-dolphin-house',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Sataya Dolphin House', ar: 'بيت الدلافين سطايح' },
    description: {
      en: 'A southern Red Sea lagoon excursion prized for clear reef waters and frequent dolphin encounters.',
      ar: 'رحلة إلى بحيرة سطايح في جنوب البحر الأحمر المعروفة بصفاء مياهها وتجمع الدلافين.',
    },
    image: IMAGES.dolphin,
    alt: { en: 'Dolphin gliding underwater in clear ocean light', ar: 'دلفين يسبح في ضوء الشمس تحت الماء' },
  },
  {
    id: 'water-games',
    categoryId: 'sea-and-boat-trips',
    popular: false,
    title: { en: 'Water Games', ar: 'الألعاب المائية' },
    description: {
      en: 'High-energy coastal rides and playful water sports suitable for friends and adventurous families.',
      ar: 'أنشطة وألعاب مائية حماسية على ساحل البحر الأحمر للأصدقاء والعائلات المحبة للمغامرة.',
    },
    image: IMAGES.scubaGroup,
    alt: { en: 'Group of adventurers enjoying Red Sea marine activities together', ar: 'مجموعة تستمتع بالأنشطة البحرية في البحر الأحمر' },
  },

  // ------------------------------------------------------------------
  // 2. SAFARI & DESERT (11)
  // ------------------------------------------------------------------
  {
    id: 'morning-quad-bike-safari',
    categoryId: 'safari-and-desert',
    popular: true,
    title: { en: 'Morning Quad Bike Safari', ar: 'سفاري بيتش باجي صباحي' },
    description: {
      en: 'Kick off your morning riding across crisp desert trails and golden valleys surrounded by Red Sea mountains.',
      ar: 'ابدأ صباحك بمغامرة قيادة البيتش باجي وسط المسارات الصحراوية والجبال الذهبية.',
    },
    image: IMAGES.safariQuads,
    alt: { en: 'Quad bikes waiting across golden desert sand dunes', ar: 'دراجات بيتش باجي على كثبان الصحراء الذهبية' },
  },
  {
    id: 'evening-quad-bike-safari',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Evening Quad Bike Safari', ar: 'سفاري بيتش باجي مسائي' },
    description: {
      en: 'Ride into softer afternoon light as desert ridges shift into warm amber and copper tones.',
      ar: 'استمتع بقيادة البيتش باجي وقت العصر والمساء حيث تكتسي الجبال بألوان الغروب الدافئة.',
    },
    image: IMAGES.desertSunsetJeeps,
    alt: { en: 'Warm golden sunset across the Red Sea desert landscape', ar: 'غروب شمس ذهبي دافئ فوق صحراء البحر الأحمر' },
  },
  {
    id: 'super-safari',
    categoryId: 'safari-and-desert',
    popular: true,
    title: { en: 'Super Safari', ar: 'سوبر سفاري' },
    description: {
      en: 'Combine off-road desert driving, quad biking, camel stops, and Bedouin culture in one adventure.',
      ar: 'تجربة شاملة تجمع بين الدفع الرباعي والبيتش باجي وركوب الجمال وزيارة القرية البدوية.',
    },
    image: IMAGES.jeepSafari,
    alt: { en: 'Convoy of desert safari jeeps crossing Red Sea mountains', ar: 'قافلة سيارات جيب سفاري وسط جبال البحر الأحمر' },
  },
  {
    id: 'family-safari',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Family Safari', ar: 'سفاري عائلي' },
    description: {
      en: 'A comfortable desert outing paced gently for parents and children to enjoy nature and camels.',
      ar: 'رحلة صحراوية مريحة بإيقاع مناسب للعائلات والأطفال للاستمتاع بالطبيعة والجمال.',
    },
    image: IMAGES.bedouinCamels,
    alt: { en: 'Bedouin guide with camels in a serene desert camp', ar: 'مرشد بدوي مع الجمال في مخيم صحراوي' },
  },
  {
    id: 'jeep-safari',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Jeep Safari', ar: 'سفاري جيب' },
    description: {
      en: 'Travel deep into the Eastern Desert valleys in a rugged 4x4 convoy surrounded by dramatic peaks.',
      ar: 'توغّل في أودية الصحراء الشرقية على متن سيارات الدفع الرباعي وسط الجبال الشاهقة.',
    },
    image: IMAGES.jeepSafari,
    alt: { en: '4x4 safari jeeps on a dusty Red Sea desert trail', ar: 'سيارات دفع رباعي في طريق صحراوي بالبحر الأحمر' },
  },
  {
    id: 'private-buggy-safari',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Private Buggy Safari', ar: 'سفاري باجي خاص' },
    description: {
      en: 'Enjoy an exclusive desert trail experience at a pace customized for your own group.',
      ar: 'استمتع بتجربة قيادة صحراوية خاصة بالسرعة والمسار الذي يناسب مجموعتك.',
    },
    image: IMAGES.safariQuads,
    alt: { en: 'All-terrain vehicles ready on golden desert dunes', ar: 'مركبات صحراوية جاهزة فوق الكثبان الرملية' },
  },
  {
    id: 'camel-riding',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Camel Riding', ar: 'ركوب الجمال' },
    description: {
      en: 'Experience timeless desert scenery from the saddle of a camel across open sands and sunset ridges.',
      ar: 'عش أجواء الصحراء الأصيلة أثناء ركوب الجمال وسط الرمال المفتوحة ولحظات الغروب.',
    },
    image: IMAGES.camelSunset,
    alt: { en: 'Camel caravan silhouetted against a vivid desert sunset', ar: 'قافلة جمال أمام غروب شمس خلاب في الصحراء' },
  },
  {
    id: 'horse-riding',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Horse Riding', ar: 'ركوب الخيل' },
    description: {
      en: 'Ride along scenic desert horizons or coastal paths during the calm glow of morning or sunset.',
      ar: 'استمتع بجولة هادئة على صهوة الخيل وسط أجواء الصحراء أو قرب الساحل وقت الشروق أو الغروب.',
    },
    image: IMAGES.horseRiding,
    alt: { en: 'Horse rider silhouetted against golden desert mountains at sunset', ar: 'فارس على خيله أمام جبال الصحراء وقت الغروب' },
  },
  {
    id: 'stargazing-safari',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Stargazing Safari', ar: 'سفاري مشاهدة النجوم' },
    description: {
      en: 'Escape city lights for a peaceful night under clear desert skies with lantern-lit Bedouin warmth.',
      ar: 'ابتعد عن أضواء المدينة لقضاء أمسية هادئة تحت سماء الصحراء الصافية وأجواء المخيم البدوي.',
    },
    image: IMAGES.bedouinDinner,
    alt: { en: 'Candlelit Bedouin tent gathering in the desert at twilight', ar: 'جلسة بدوية مضاءة بالشموع في الصحراء ليلاً' },
  },
  {
    id: 'desert-sunset-experiences',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Desert Sunset Experiences', ar: 'تجربة الغروب في الصحراء' },
    description: {
      en: 'Watch the sun dip behind Red Sea mountain ranges during golden hour in quiet open landscapes.',
      ar: 'شاهد لحظة غروب الشمس خلف سلاسل جبال البحر الأحمر في هدوء الطبيعة الصحراوية المفتوحة.',
    },
    image: IMAGES.desertSunsetJeeps,
    alt: { en: 'Golden sunset casting warm light over desert safari road', ar: 'غروب الشمس يضيء الطريق الصحراوي بألوان ذهبية' },
  },
  {
    id: 'bedouin-village-visits',
    categoryId: 'safari-and-desert',
    popular: false,
    title: { en: 'Bedouin Village Visits', ar: 'زيارة القرية البدوية' },
    description: {
      en: 'Meet local desert hosts, learn about traditional ways of life, and share warm hospitality.',
      ar: 'تعرّف على الضيافة البدوية الأصيلة والعادات التقليدية لسكان الصحراء الشرقية.',
    },
    image: IMAGES.bedouinDinner,
    alt: { en: 'Colorful traditional Bedouin tent illuminated in the desert', ar: 'خيمة بدوية تقليدية ملونة في الصحراء' },
  },

  // ------------------------------------------------------------------
  // 3. HISTORICAL & CULTURE (10)
  // ------------------------------------------------------------------
  {
    id: 'cairo-day-trips',
    categoryId: 'historical-and-culture',
    popular: true,
    title: { en: 'Cairo Day Trips', ar: 'رحلات القاهرة اليومية' },
    description: {
      en: 'Journey from Hurghada to explore Egypt’s timeless capital, its ancient monuments, and storied culture.',
      ar: 'انطلق من الغردقة لاستكشاف معالم القاهرة العريقة وآثارها التاريخية الخالدة.',
    },
    image: IMAGES.gizaPyramids,
    alt: { en: 'Giza Pyramids and the Great Sphinx under dramatic sky', ar: 'أهرامات الجيزة وأبو الهول في القاهرة' },
  },
  {
    id: 'giza-pyramids-sphinx',
    categoryId: 'historical-and-culture',
    popular: false,
    title: { en: 'Giza Pyramids & Sphinx', ar: 'أهرامات الجيزة وأبو الهول' },
    description: {
      en: 'Stand before the iconic Great Pyramids and Sphinx on the Giza plateau during a guided visit.',
      ar: 'قف أمام أهرامات الجيزة العظيمة وتمثال أبو الهول في جولة سياحية لا تُنسى.',
    },
    image: IMAGES.gizaPyramids,
    alt: { en: 'Visitors admiring the Great Pyramids and Sphinx at Giza', ar: 'أهرامات الجيزة وتمثال أبو الهول' },
  },
  {
    id: 'egyptian-museum',
    categoryId: 'historical-and-culture',
    popular: false,
    title: { en: 'Egyptian Museum', ar: 'المتحف المصري' },
    description: {
      en: 'Discover millennia of pharaonic artistry, statues, and treasures inside Cairo’s celebrated museum halls.',
      ar: 'اكتشف آلاف السنين من الآثار والتماثيل والكنوز الفرعونية داخل قاعات المتحف المصري بالقاهرة.',
    },
    image: IMAGES.egyptianMuseum,
    alt: { en: 'Grand atrium gallery inside the Egyptian Museum in Cairo', ar: 'القاعة الرئيسية في المتحف المصري بالقاهرة' },
  },
  {
    id: 'luxor-day-trips',
    categoryId: 'historical-and-culture',
    popular: true,
    title: { en: 'Luxor Day Trips', ar: 'رحلات الأقصر اليومية' },
    description: {
      en: 'Cross from the Red Sea to the Nile Valley to experience the grand temples and royal necropolis of Luxor.',
      ar: 'سافر من البحر الأحمر إلى وادي النيل لاستكشاف معابد ومقابر الأقصر العظيمة.',
    },
    image: IMAGES.luxorColumns,
    alt: { en: 'Towering ancient stone columns in Luxor against blue sky', ar: 'الأعمدة الحجرية الشاهقة في معابد الأقصر' },
  },
  {
    id: 'karnak-temple',
    categoryId: 'historical-and-culture',
    popular: false,
    title: { en: 'Karnak Temple', ar: 'معبد الكرنك' },
    description: {
      en: 'Walk beneath the soaring carved pillars of the Hypostyle Hall at one of antiquity’s greatest temple complexes.',
      ar: 'تجوّل بين أعمدة صالة الأساطين الكبرى المنقوشة في أحد أعظم المعابد الأثرية في العالم.',
    },
    image: IMAGES.karnakWarm,
    alt: { en: 'Carved sandstone columns inside Karnak Temple', ar: 'أعمدة معبد الكرنك المنقوشة في الأقصر' },
  },
  {
    id: 'valley-of-the-kings',
    categoryId: 'historical-and-culture',
    popular: false,
    title: { en: 'Valley of the Kings', ar: 'وادي الملوك' },
    description: {
      en: 'Explore the rock-cut royal tombs of Egypt’s New Kingdom pharaohs on Luxor’s historic West Bank.',
      ar: 'استكشف المقابر الملكية المنحوتة في الصخر لفراعنة الدولة الحديثة بالبر الغربي في الأقصر.',
    },
    image: IMAGES.goldenMasks,
    alt: { en: 'Ancient golden Egyptian funerary masks displayed in museum', ar: 'أقنعة جنائزية مصرية ذهبية قديمة' },
  },
  {
    id: 'luxor-private-tours',
    categoryId: 'historical-and-culture',
    popular: false,
    title: { en: 'Luxor Private Tours', ar: 'جولات الأقصر الخاصة' },
    description: {
      en: 'Tailored private travel and sightseeing in Luxor so your party explores temples and tombs unhurriedly.',
      ar: 'جولات خاصة ومرتبة بعناية في الأقصر لتستكشف المعالم الأثرية براحة ومرونة تامة.',
    },
    image: IMAGES.luxorColumns,
    alt: { en: 'Monumental temple architecture in Luxor', ar: 'عمارة المعابد الضخمة في الأقصر' },
  },
  {
    id: 'luxor-balloon-experience',
    categoryId: 'historical-and-culture',
    popular: true,
    title: { en: 'Luxor Balloon Experience', ar: 'رحلة منطاد الأقصر' },
    description: {
      en: 'Float softly above the Nile, lush fields, and ancient west bank valleys as the sun rises over Luxor.',
      ar: 'حلّق بهدوء فوق نهر النيل والمزارع الخضراء ومعالم البر الغربي لحظة شروق الشمس في الأقصر.',
    },
    image: IMAGES.luxorBalloon,
    alt: { en: 'Hot air balloons floating above Luxor and the Nile at sunrise', ar: 'مناطيد هوائية تحلق فوق الأقصر ونهر النيل عند الشروق' },
  },
  {
    id: 'banana-island',
    categoryId: 'historical-and-culture',
    popular: false,
    title: { en: 'Banana Island', ar: 'جزيرة الموز (الأقصر)' },
    description: {
      en: 'A serene Nile-side orchard stop in Luxor offering calm scenery between historical temple visits.',
      ar: 'استراحة هادئة وسط الطبيعة الخضراء على ضفاف النيل في الأقصر بين الجولات الأثرية.',
    },
    image: IMAGES.luxorBalloon,
    alt: { en: 'Peaceful view along the Nile riverbanks in Luxor', ar: 'منظر هادئ على ضفاف النيل في الأقصر' },
  },
  {
    id: 'cultural-historical-tours',
    categoryId: 'historical-and-culture',
    popular: false,
    title: { en: 'Cultural and Historical Tours', ar: 'جولات ثقافية وتاريخية' },
    description: {
      en: 'Custom itineraries spotlighting ancient artifacts, heritage landmarks, and local Egyptian traditions.',
      ar: 'برامج سياحية ثقافية تبرز الكنوز الأثرية والمعالم التراثية والتقاليد المصرية الأصيلة.',
    },
    image: IMAGES.goldenMasks,
    alt: { en: 'Golden ancient Egyptian treasures on display', ar: 'كنوز أثرية مصرية ذهبية' },
  },

  // ------------------------------------------------------------------
  // 4. FAMILY & KIDS (6)
  // ------------------------------------------------------------------
  {
    id: 'hurghada-grand-aquarium',
    categoryId: 'family-and-kids',
    popular: true,
    title: { en: 'Hurghada Grand Aquarium', ar: 'جراند أكواريوم الغردقة' },
    description: {
      en: 'Walk through the dramatic underwater glass tunnel watching sharks, rays, and colorful marine species up close.',
      ar: 'تجوّل داخل النفق الزجاجي تحت الماء لمشاهدة أسماك القرش والراي والحياة البحرية عن قرب.',
    },
    image: IMAGES.aquariumFamily,
    alt: { en: 'Family posing inside Hurghada Grand Aquarium shark tunnel', ar: 'عائلة داخل نفق أسماك القرش في جراند أكواريوم الغردقة' },
  },
  {
    id: 'water-parks',
    categoryId: 'family-and-kids',
    popular: true,
    title: { en: 'Water Parks', ar: 'الألعاب المائية (أكوا بارك)' },
    description: {
      en: 'Sun-filled pools, racing slides, and splash zones for an energetic family day in Hurghada.',
      ar: 'حمامات سباحة وزحاليق مائية ممتعة ليوم عائلي حافل بالمرح تحت شمس الغردقة.',
    },
    image: IMAGES.waterParks,
    alt: { en: 'Sunny resort water park with colorful slides and palm trees', ar: 'أكوا بارك مشمسة بها زحاليق مائية ونخيل' },
  },
  {
    id: 'family-sea-scope',
    categoryId: 'family-and-kids',
    popular: false,
    title: { en: 'Sea Scope Submarine', ar: 'غواصة سي سكوب للعائلات' },
    description: {
      en: 'An easy, dry underwater viewing trip that lets kids admire vibrant coral reefs safely from inside.',
      ar: 'رحلة بحرية سهلة وآمنة تتيح للأطفال مشاهدة الشعاب المرجانية والأسماك من داخل السفينة.',
    },
    image: IMAGES.aquariumTunnel,
    alt: { en: 'Child watching sharks and stingrays through panoramic marine glass', ar: 'مشاهدة أسماك القرش والراي خلف الزجاج البانورامي' },
  },
  {
    id: 'family-safari-kids',
    categoryId: 'family-and-kids',
    popular: false,
    title: { en: 'Family Safari', ar: 'السفاري العائلي' },
    description: {
      en: 'Gentle desert exploration with comfortable vehicles, camel photo stops, and Bedouin tea moments.',
      ar: 'جولة صحراوية مريحة ومناسبة لجميع أفراد الأسرة مع توقفات لمشاهدة الجمال وأجواء البدو.',
    },
    image: IMAGES.bedouinCamels,
    alt: { en: 'Friendly desert camel camp experience suited for families', ar: 'تجربة مخيم الجمال في الصحراء المناسبة للعائلات' },
  },
  {
    id: 'family-friendly-boat-trips',
    categoryId: 'family-and-kids',
    popular: false,
    title: { en: 'Family-Friendly Boat Trips', ar: 'رحلات القوارب العائلية' },
    description: {
      en: 'Calm coastal cruises with shady seating and shallow swim stops tailored for relaxed family enjoyment.',
      ar: 'رحلات بحرية هادئة بأماكن جلوس مظللة وتوقفات آمنة وممتعة تناسب جميع أفراد العائلة.',
    },
    image: IMAGES.seaTripsAerial,
    alt: { en: 'Families relaxing around a boat in shallow turquoise water', ar: 'قارب وسط مياه فيروزية ضحلة وهادئة' },
  },
  {
    id: 'dolphin-show',
    categoryId: 'family-and-kids',
    popular: false,
    title: { en: 'Dolphin Show', ar: 'عرض الدلافين' },
    description: {
      en: 'An entertaining family outing featuring lively marine performances loved by young visitors.',
      ar: 'عرض ترفيهي عائلي ممتع يحبه الأطفال والكبار لمشاهدة عروض الدلافين الشيّقة.',
    },
    image: IMAGES.dolphin,
    alt: { en: 'Playful dolphin swimming through clear blue water', ar: 'دلفين يسبح في مياه زرقاء صافية' },
  },

  // ------------------------------------------------------------------
  // 5. CITY TOURS (5)
  // ------------------------------------------------------------------
  {
    id: 'hurghada-city-tour',
    categoryId: 'city-tours',
    popular: false,
    title: { en: 'Hurghada City Tour', ar: 'جولة مدينة الغردقة' },
    description: {
      en: 'Explore Hurghada’s neighborhoods, waterfront landmarks, coastal views, and bustling local streets.',
      ar: 'تعرّف على معالم الغردقة وأحيائها الحيوية وإطلالاتها البحرية وشوارعها الأصيلة.',
    },
    image: IMAGES.localMarket,
    alt: { en: 'Lively traditional market alley in Hurghada', ar: 'سوق شعبي حيوي في الغردقة' },
  },
  {
    id: 'el-gouna-city-tour',
    categoryId: 'city-tours',
    popular: false,
    title: { en: 'El Gouna City Tour', ar: 'جولة مدينة الجونة' },
    description: {
      en: 'Discover El Gouna’s serene lagoons, architectural waterfront villas, palm-lined lanes, and coastal marinas.',
      ar: 'استكشف بحيرات الجونة الهادئة ومبانيها المعمارية الفريدة وشوارعها المطلة على الماء.',
    },
    image: IMAGES.elGounaMarina,
    alt: { en: 'Lagoon waterfront chalets and boats framed by palms in El Gouna', ar: 'شاليهات ومراكب على بحيرات الجونة بين أشجار النخيل' },
  },
  {
    id: 'local-markets',
    categoryId: 'city-tours',
    popular: false,
    title: { en: 'Local Markets', ar: 'الأسواق المحلية' },
    description: {
      en: 'Browse spices, handmade crafts, lanterns, and souvenirs inside authentic Egyptian bazaar alleys.',
      ar: 'تسوّق التوابل والمشغولات اليدوية والفوانيس والهدايا التذكارية داخل الأسواق المصرية التقليدية.',
    },
    image: IMAGES.localMarket,
    alt: { en: 'Shops displaying brass lamps and souvenirs in an Egyptian bazaar', ar: 'متاجر الفوانيس والهدايا في سوق مصري تقليدي' },
  },
  {
    id: 'marina-visits',
    categoryId: 'city-tours',
    popular: false,
    title: { en: 'Marina Visits', ar: 'زيارة المارينا' },
    description: {
      en: 'Enjoy an easy waterfront stroll overlooking moored yachts, sea breezes, and golden evening skies.',
      ar: 'استمتع بنزهة لطيفة على الممشى البحري وسط اليخوت والهواء العليل وأجواء المساء الجميلة.',
    },
    image: IMAGES.luxuryYachtSunset,
    alt: { en: 'Evening yacht resting along calm coastal waters', ar: 'يخت في أجواء المساء الهادئة على الساحل' },
  },
  {
    id: 'local-cultural-experiences',
    categoryId: 'city-tours',
    popular: false,
    title: { en: 'Local Cultural Experiences', ar: 'تجارب ثقافية محلية' },
    description: {
      en: 'Immerse yourself in authentic Red Sea daily life, traditional craft shops, and Egyptian hospitality.',
      ar: 'عش أجواء الحياة المحلية الأصيلة في البحر الأحمر وتعرّف على الحرف والضيافة المصرية.',
    },
    image: IMAGES.bedouinCamels,
    alt: { en: 'Authentic local Egyptian hospitality scene', ar: 'مشهد ضيافة محلية مصرية أصيلة' },
  },

  // ------------------------------------------------------------------
  // 6. PRIVATE TRANSFERS (10)
  // ------------------------------------------------------------------
  {
    id: 'airport-pickup',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Airport Pickup', ar: 'استقبال من المطار' },
    description: {
      en: 'Private pickup from Hurghada International Airport directly to your hotel or residence.',
      ar: 'استقبال خاص من مطار الغردقة الدولي وتوصيل مباشر إلى فندقك أو مكان إقامتك.',
    },
    image: IMAGES.transferSedan,
    alt: { en: 'Executive sedan ready for airport pickup', ar: 'سيارة خاصة جاهزة للاستقبال من المطار' },
  },
  {
    id: 'airport-drop-off',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Airport Drop-off', ar: 'توصيل إلى المطار' },
    description: {
      en: 'Comfortable, punctual private rides from your hotel back to the airport terminal.',
      ar: 'رحلة خاصة ومريحة من فندقك إلى مطار الغردقة في الموعد المحدد.',
    },
    image: IMAGES.transferSedan,
    alt: { en: 'Private chauffeur vehicle parked beside coastal resort', ar: 'سيارة توصيل خاصة أمام أحد منتجعات البحر الأحمر' },
  },
  {
    id: 'airport-to-hotel',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Airport to Hotel Transfers', ar: 'من المطار إلى الفندق' },
    description: {
      en: 'Direct door-to-door transfers connecting HRG arrivals to resorts across the Red Sea.',
      ar: 'توصيل مباشر من باب المطار إلى جميع فنادق ومنتجعات البحر الأحمر.',
    },
    image: IMAGES.transferSedan,
    alt: { en: 'Private vehicle heading toward Red Sea resort', ar: 'سيارة خاصة متجهة لمنتجعات البحر الأحمر' },
  },
  {
    id: 'hotel-to-airport',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Hotel to Airport Transfers', ar: 'من الفندق إلى المطار' },
    description: {
      en: 'Calm, stress-free departure transfers arranged directly around your flight schedule.',
      ar: 'توصيل مريح ومنظّم للمغادرة بالتنسيق المباشر حسب موعد رحلتك الجوية.',
    },
    image: IMAGES.transferSedan,
    alt: { en: 'Comfortable departure sedan overlooking sea', ar: 'سيارة خاصة للمغادرة على ساحل البحر' },
  },
  {
    id: 'private-airport-transfers',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Private Airport Transfers', ar: 'توصيلات مطار خاصة' },
    description: {
      en: 'Dedicated vehicles strictly for your group with no shared detours or waiting for strangers.',
      ar: 'سيارة خاصة مخصصة لكم فقط دون مشاركة أو توقفات إضافية.',
    },
    image: IMAGES.transferSedan,
    alt: { en: 'Dedicated private transfer car', ar: 'سيارة توصيل خاصة مستقلة' },
  },
  {
    id: 'intercity-transfers',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Intercity Transfers', ar: 'توصيلات بين المدن' },
    description: {
      en: 'Private long-distance journeys connecting Hurghada with Marsa Alam, El Quseir, Luxor, and Cairo.',
      ar: 'رحلات برية خاصة تربط الغردقة بمرسى علم والقصير والأقصر والقاهرة.',
    },
    image: IMAGES.desertSunsetJeeps,
    alt: { en: 'Scenic desert highway connecting Red Sea cities', ar: 'طريق صحراوي ساحر يربط مدن البحر الأحمر' },
  },
  {
    id: 'hotel-to-hotel',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Hotel to Hotel Transfers', ar: 'توصيلات بين الفنادق' },
    description: {
      en: 'Smooth luggage-friendly rides whenever moving between resorts in Hurghada or neighboring bays.',
      ar: 'انتقال مريح وسلس مع الأمتعة عند التغيير بين فنادق الغردقة أو المنتجعات المجاورة.',
    },
    image: IMAGES.elGounaMarina,
    alt: { en: 'Coastal resort area served by hotel transfers', ar: 'منطقة منتجعات ساحلية تخدمها توصيلات الفنادق' },
  },
  {
    id: 'group-transportation',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Group Transportation', ar: 'نقل المجموعات' },
    description: {
      en: 'Coordinated minivan and minibus transport for larger families, friends, and travel groups.',
      ar: 'توصيلات منظمة بسيارات ميني فان وميني باص للعائلات الكبيرة والمجموعات السياحية.',
    },
    image: IMAGES.transferSedan,
    alt: { en: 'Organized private group transfer service', ar: 'خدمة نقل خاصة منظمة للمجموعات' },
  },
  {
    id: 'private-city-transportation',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Private City Transportation', ar: 'توصيلات خاصة داخل المدينة' },
    description: {
      en: 'On-demand rides to marinas, restaurants, shopping areas, and meetings around Hurghada.',
      ar: 'توصيلات مريحة حسب الطلب إلى المارينا والمطاعم ومناطق التسوق داخل الغردقة.',
    },
    image: IMAGES.elGounaMarina,
    alt: { en: 'Red Sea town waterfront transport', ar: 'توصيلات داخل مدن البحر الأحمر' },
  },
  {
    id: 'meet-greet-airport',
    categoryId: 'private-transfers',
    popular: false,
    title: { en: 'Meet & Greet Airport Service', ar: 'خدمة الاستقبال والترحيب بالمطار' },
    description: {
      en: 'Personal greeting upon arrival with direct coordination right through to your waiting vehicle.',
      ar: 'استقبال شخصي عند الوصول وتنسيق مباشر حتى ركوب سيارتك الخاصة.',
    },
    image: IMAGES.transferSedan,
    alt: { en: 'Welcoming chauffeur car ready outside terminal', ar: 'سيارة استقبال خاصة بانتظارك' },
  },

  // ------------------------------------------------------------------
  // 7. SPA & WELLNESS (4)
  // ------------------------------------------------------------------
  {
    id: 'moroccan-bath',
    categoryId: 'spa-and-wellness',
    popular: false,
    title: { en: 'Moroccan Bath', ar: 'الحمام المغربي' },
    description: {
      en: 'Traditional cleansing steam and exfoliation ritual designed to refresh skin and ease travel fatigue.',
      ar: 'طقوس الحمام المغربي التقليدية للتنظيف وتنشيط البشرة والتخلص من إرهاق السفر.',
    },
    image: IMAGES.spaWellness,
    alt: { en: 'Calm wellness room prepared for Moroccan bath and spa care', ar: 'غرفة سبا هادئة ومجهزة للعناية والاسترخاء' },
  },
  {
    id: 'massage',
    categoryId: 'spa-and-wellness',
    popular: false,
    title: { en: 'Massage', ar: 'جلسات المساج' },
    description: {
      en: 'Restorative massage sessions tailored to unwind muscles after long flights, dives, or desert rides.',
      ar: 'جلسات مساج مريحة تساعد على استرخاء العضلات بعد السفر أو الغطس أو رحلات السفاري.',
    },
    image: IMAGES.spaWellness,
    alt: { en: 'Clean modern massage therapy table in serene room', ar: 'سرير مساج حديث في غرفة هادئة' },
  },
  {
    id: 'spa-experiences',
    categoryId: 'spa-and-wellness',
    popular: false,
    title: { en: 'Spa Experiences', ar: 'تجارب السبا' },
    description: {
      en: 'Complete wellness visits blending calming ambiance, gentle care, and peaceful downtime.',
      ar: 'تجارب سبا متكاملة تجمع بين الأجواء الهادئة والعناية المريحة والراحة التامة.',
    },
    image: IMAGES.spaWellness,
    alt: { en: 'Relaxing spa sanctuary interior', ar: 'تصميم داخلي هادئ لمركز سبا' },
  },
  {
    id: 'relaxation-treatments',
    categoryId: 'spa-and-wellness',
    popular: false,
    title: { en: 'Relaxation Treatments', ar: 'علاجات الاسترخاء' },
    description: {
      en: 'Thoughtful soothing sessions crafted to leave you rested during your Red Sea holiday.',
      ar: 'جلسات استرخاء وعناية مصممة لتمنحك هدوءاً وراحة خلال عطلتك في البحر الأحمر.',
    },
    image: IMAGES.spaWellness,
    alt: { en: 'Soft lighting inside a wellness treatment room', ar: 'إضاءة دافئة داخل غرفة استرخاء' },
  },
];

export const DISCOVER_EXPERIENCES = [
  {
    id: 'disc-scuba',
    title: { en: 'Scuba Diving', ar: 'الغطس' },
    subtitle: { en: 'Colorful coral reefs & divers', ar: 'شعاب مرجانية ملونة ومواقع غطس' },
    category: { en: 'Diving', ar: 'غطس' },
    categorySlug: 'sea-and-boat-trips',
    image: IMAGES.scubaUnderwater,
    alt: { en: 'Diver exploring vibrant sunlit coral reefs in clear blue Red Sea water', ar: 'غواص يستكشف الشعاب المرجانية المضيئة' },
  },
  {
    id: 'disc-sea',
    title: { en: 'Sea Trips', ar: 'الرحلات البحرية' },
    subtitle: { en: 'Yachts on crystal-clear water', ar: 'يخوت وقوارب في مياه صافية' },
    category: { en: 'Yachting', ar: 'يخوت' },
    categorySlug: 'sea-and-boat-trips',
    image: IMAGES.seaTripsAerial,
    alt: { en: 'Aerial view of white yacht anchored in bright turquoise sea', ar: 'يخت أبيض في مياه البحر الأحمر الفيروزية' },
  },
  {
    id: 'disc-safari',
    title: { en: 'Safari Adventures', ar: 'مغامرات السفاري' },
    subtitle: { en: 'Quad bikes & desert dunes', ar: 'بيتش باجي وكثبان الصحراء' },
    category: { en: 'Desert', ar: 'صحراء' },
    categorySlug: 'safari-and-desert',
    image: IMAGES.safariQuads,
    alt: { en: 'Quad bikes parked on sweeping golden desert sand dunes', ar: 'دراجات بيتش باجي على كثبان الصحراء' },
  },
  {
    id: 'disc-snorkeling',
    title: { en: 'Snorkeling', ar: 'السنوركلينج' },
    subtitle: { en: 'Marine life & shallow reefs', ar: 'حياة بحرية وشعاب ملونة' },
    category: { en: 'Marine', ar: 'بحري' },
    categorySlug: 'sea-and-boat-trips',
    image: IMAGES.snorkeling,
    alt: { en: 'Vibrant orange reef fish swimming around sunlit coral formations', ar: 'أسماك مرجانية ملونة حول الشعاب' },
  },
  {
    id: 'disc-island',
    title: { en: 'Island Trips', ar: 'رحلات الجزر' },
    subtitle: { en: 'Tropical beaches & turquoise bays', ar: 'شواطئ خلابة ومياه فيروزية' },
    category: { en: 'Island', ar: 'جزر' },
    categorySlug: 'sea-and-boat-trips',
    image: IMAGES.islandTrips,
    alt: { en: 'Aerial view of palm-lined white-sand beach and turquoise lagoon', ar: 'شاطئ أبيض تحيط به المياه الفيروزية' },
  },
  {
    id: 'disc-parasailing',
    title: { en: 'Parasailing', ar: 'الباراسيلينج' },
    subtitle: { en: 'Soar above the Red Sea', ar: 'حلّق فوق مياه البحر الأحمر' },
    category: { en: 'Aerial', ar: 'جوي' },
    categorySlug: 'sea-and-boat-trips',
    image: IMAGES.parasailing,
    alt: { en: 'Colorful parasail launching from a speedboat over turquoise water', ar: 'باراسيلينج فوق المياه الفيروزية' },
  },
  {
    id: 'disc-boat',
    title: { en: 'Boat Adventures', ar: 'مغامرات القوارب' },
    subtitle: { en: 'Coastal coves & water fun', ar: 'خلجان ساحلية وألعاب مائية' },
    category: { en: 'Boats', ar: 'قوارب' },
    categorySlug: 'sea-and-boat-trips',
    image: IMAGES.boatAdventures,
    alt: { en: 'White motorboat anchored in a serene turquoise coastal bay', ar: 'قارب أبيض في خليج فيروزي هادئ' },
  },
  {
    id: 'disc-dolphin',
    title: { en: 'Dolphin Experiences', ar: 'تجارب الدلافين' },
    subtitle: { en: 'Wild dolphins in blue water', ar: 'دلافين في بيئتها الطبيعية' },
    category: { en: 'Wildlife', ar: 'طبيعة' },
    categorySlug: 'sea-and-boat-trips',
    image: IMAGES.dolphin,
    alt: { en: 'Wild dolphin swimming gracefully in clear sunlit blue ocean water', ar: 'دلفين يسبح في مياه البحر الصافية' },
  },
];

export const TRANSFER_VEHICLES = [
  {
    id: 'sedan',
    icon: 'CarFront',
    title: { en: 'Private Sedan / Limousine', ar: 'سيارة سيدان / ليموزين خاصة' },
    description: {
      en: 'Ideal for solo travelers, couples, and small families looking for a direct, comfortable private ride.',
      ar: 'مثالية للأفراد والأزواج والعائلات الصغيرة الباحثة عن رحلة خاصة ومريحة.',
    },
    image: IMAGES.transferSedan,
  },
  {
    id: 'minivan',
    icon: 'Bus',
    title: { en: 'Minivan', ar: 'ميني فان' },
    description: {
      en: 'Spacious interior well suited for families with luggage traveling to resorts or between cities.',
      ar: 'مساحة رحبة ومناسبة للعائلات مع الأمتعة أثناء التنقل للمنتجعات أو بين المدن.',
    },
    image: IMAGES.jeepSafari,
  },
  {
    id: 'minibus',
    icon: 'Users',
    title: { en: 'Minibus', ar: 'ميني باص' },
    description: {
      en: 'Organized private transport for larger groups, multi-family holidays, and excursion charters.',
      ar: 'وسيلة نقل منظمة ومناسبة للمجموعات الكبيرة والعائلات المتعددة وبرامج الرحلات.',
    },
    image: IMAGES.elGounaMarina,
  },
];

export const TRANSFER_DESTINATIONS = [
  { id: 'hurghada', name: { en: 'Hurghada', ar: 'الغردقة' } },
  { id: 'el-gouna', name: { en: 'El Gouna', ar: 'الجونة' } },
  { id: 'sahl-hasheesh', name: { en: 'Sahl Hasheesh', ar: 'سهل حشيش' } },
  { id: 'makadi-bay', name: { en: 'Makadi Bay', ar: 'مكادي باي' } },
  { id: 'soma-bay', name: { en: 'Soma Bay', ar: 'سوما باي' } },
  { id: 'safaga', name: { en: 'Safaga', ar: 'سفاجا' } },
  { id: 'magic-life-kalawy', name: { en: 'Magic Life Kalawy', ar: 'ماجيك لايف كلاوي' } },
  { id: 'el-quseir', name: { en: 'El Quseir', ar: 'القصير' } },
  { id: 'marsa-alam', name: { en: 'Marsa Alam', ar: 'مرسى علم' } },
  { id: 'port-ghalib', name: { en: 'Port Ghalib', ar: 'بورت غالب' } },
  { id: 'luxor', name: { en: 'Luxor', ar: 'الأقصر' } },
  { id: 'cairo', name: { en: 'Cairo', ar: 'القاهرة' } },
];

export const DESTINATIONS = [
  {
    id: 'hurghada',
    name: { en: 'Hurghada', ar: 'الغردقة' },
    subtitle: { en: 'Red Sea hub for islands, reefs & safaris', ar: 'مركز البحر الأحمر للجزر والغطس والسفاري' },
    image: IMAGES.orangeBay,
    linkSlug: 'sea-and-boat-trips',
  },
  {
    id: 'el-gouna',
    name: { en: 'El Gouna', ar: 'الجونة' },
    subtitle: { en: 'Lagoons, marinas & coastal charm', ar: 'بحيرات هادئة ومراسي وإطلالات ساحلية' },
    image: IMAGES.elGounaMarina,
    linkSlug: 'city-tours',
  },
  {
    id: 'sahl-hasheesh',
    name: { en: 'Sahl Hasheesh', ar: 'سهل حشيش' },
    subtitle: { en: 'Serene bay resorts & shoreline walks', ar: 'منتجعات هادئة وشاطئ ممتد على الخليج' },
    image: IMAGES.luxuryYachtSunset,
    linkSlug: 'private-transfers',
  },
  {
    id: 'makadi-bay',
    name: { en: 'Makadi Bay', ar: 'مكادي باي' },
    subtitle: { en: 'Family resorts & house coral reefs', ar: 'منتجعات عائلية وشعاب مرجانية قريبة' },
    image: IMAGES.snorkeling,
    linkSlug: 'family-and-kids',
  },
  {
    id: 'soma-bay',
    name: { en: 'Soma Bay', ar: 'سوما باي' },
    subtitle: { en: 'Peninsula waters & wide sandy beaches', ar: 'مياه صافية وشواطئ رملية واسعة' },
    image: IMAGES.seaTripsAerial,
    linkSlug: 'sea-and-boat-trips',
  },
  {
    id: 'safaga',
    name: { en: 'Safaga', ar: 'سفاجا' },
    subtitle: { en: 'Coastal harbor & desert mountain access', ar: 'ميناء ساحلي وبوابة إلى جبال الصحراء' },
    image: IMAGES.jeepSafari,
    linkSlug: 'private-transfers',
  },
  {
    id: 'marsa-alam',
    name: { en: 'Marsa Alam', ar: 'مرسى علم' },
    subtitle: { en: 'Untouched reefs, dolphins & turtles', ar: 'شعاب بكر ودلافين وسلاحف بحرية' },
    image: IMAGES.scubaRedCoral,
    linkSlug: 'sea-and-boat-trips',
  },
  {
    id: 'port-ghalib',
    name: { en: 'Port Ghalib', ar: 'بورت غالب' },
    subtitle: { en: 'Southern Red Sea marina gateway', ar: 'واجهة بحرية جنوب البحر الأحمر' },
    image: IMAGES.vipYacht,
    linkSlug: 'private-transfers',
  },
  {
    id: 'el-quseir',
    name: { en: 'El Quseir', ar: 'القصير' },
    subtitle: { en: 'Historic coastal town & calm bays', ar: 'مدينة ساحلية تاريخية وخلجان هادئة' },
    image: IMAGES.boatAdventures,
    linkSlug: 'private-transfers',
  },
  {
    id: 'luxor',
    name: { en: 'Luxor', ar: 'الأقصر' },
    subtitle: { en: 'Karnak, royal tombs & Nile balloons', ar: 'الكرنك، وادي الملوك، ومنطاد الشروق' },
    image: IMAGES.luxorBalloon,
    linkSlug: 'historical-and-culture',
  },
  {
    id: 'cairo',
    name: { en: 'Cairo', ar: 'القاهرة' },
    subtitle: { en: 'Giza Pyramids, Sphinx & Egyptian Museum', ar: 'أهرامات الجيزة، أبو الهول والمتحف المصري' },
    image: IMAGES.gizaPyramids,
    linkSlug: 'historical-and-culture',
  },
];

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

export function getExcursionsByCategory(categoryId) {
  return EXCURSIONS.filter((e) => e.categoryId === categoryId);
}
