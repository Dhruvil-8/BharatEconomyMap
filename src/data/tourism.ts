import type { TourismSite } from "@/lib/schemas";

export const TOURISM_SITES: TourismSite[] = [
  {
    id: "cul_udaipur",
    name: "Udaipur City Palace & Lake Pichola",
    category: "cultural_royal",
    circuitTag: "Rajasthan Mewar Heritage & Lakes",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Udaipur",
    lat: 24.5764,
    lng: 73.6835,
    bestSeason: "Oct — Mar (Mewar Festival & Shilpgram)",
    annualFootfall: "~2.1M domestic & international visitors/yr",
    summary:
      "Founded in 1559 by Maharana Udai Singh II, Udaipur’s marble-and-granite City Palace rises above Lake Pichola and the Aravalli hills.",
    story:
      "Blending Rajput military architecture with Mughal mirrorwork, Bagore Ki Haveli folk dance, and Mewar miniature painting workshops, Udaipur anchors southern Rajasthan’s lake-palace and artisan craft circuit alongside nearby Kumbhalgarh and Ranakpur.",
    howToReach: {
      nearestAirport: "Maharana Pratap Airport, Dabok (~22 km)",
      nearestRail: "Udaipur City Railway Station (~3 km)",
      roadLastMile: "NH-48 / NH-27 Golden Quadrilateral corridor from Ahmedabad (~260 km).",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism — Udaipur",
        url: "https://www.tourism.rajasthan.gov.in/udaipur.html",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India — Rajasthan Heritage",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_jodhpur",
    name: "Mehrangarh Fort & Jodhpur Blue City",
    category: "cultural_royal",
    circuitTag: "Marwar Desert & Crafts Circuit",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Jodhpur",
    lat: 26.2981,
    lng: 73.0185,
    bestSeason: "Oct — Mar (RIFF Folk Music Festival)",
    annualFootfall: "~1.6M visitors/yr",
    summary:
      "Colossal 15th-century cliffside citadel of Rao Jodha towering 122 m above Jodhpur’s indigo-washed Old City lanes.",
    story:
      "Gateway to Marwar culture, Mehrangarh houses royal palanquins, Manganiyar and Langa desert folk musicians, Jaswant Thada cenotaphs, and stepwells (Toorji Ka Jhalra), linking spice markets around Clock Tower with Bishnoi village weaving & pottery.",
    howToReach: {
      nearestAirport: "Jodhpur Airport (~7 km)",
      nearestRail: "Jodhpur Junction (~3 km)",
      roadLastMile: "NH-62 / Amritsar–Jamnagar corridor connects directly into Jodhpur.",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism — Jodhpur",
        url: "https://www.tourism.rajasthan.gov.in/jodhpur.html",
        kind: "govt_tourism",
      },
      {
        label: "Mehrangarh Museum Trust",
        url: "https://www.mehrangarh.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_jaisalmer",
    name: "Jaisalmer Sonar Qila & Thar Desert",
    category: "cultural_royal",
    alsoInCategories: ["unesco_heritage"],
    circuitTag: "Golden Desert & UNESCO Hill Fort",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Jaisalmer (Thar Desert)",
    lat: 26.9124,
    lng: 70.9126,
    bestSeason: "Nov — Feb (Maru Mahotsav Desert Festival)",
    annualFootfall: "~950,000 visitors/yr",
    summary:
      "One of the world’s few living fortified cities—built in golden Jurassic sandstone in 1156 CE on the ancient Silk-to-Sindh caravan route.",
    story:
      "Inside the UNESCO-listed Trikuta citadel, families still reside among carved Jain temples and Patwon Ki Haveli filigree mansions, while Sam and Khuri sand dunes host evening Kalbelia dance, camel caravans, and stargazing desert camps.",
    howToReach: {
      nearestAirport: "Jaisalmer Airport (~14 km, seasonal flights) / Jodhpur (~285 km)",
      nearestRail: "Jaisalmer Railway Station (~2 km)",
      roadLastMile: "NH-11 desert highway from Bikaner or NH-125 from Jodhpur.",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism — Jaisalmer",
        url: "https://www.tourism.rajasthan.gov.in/jaisalmer.html",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO Hill Forts of Rajasthan",
        url: "https://whc.unesco.org/en/list/247",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "cul_chittorgarh_kumbhalgarh",
    name: "Chittorgarh & Kumbhalgarh Mewar Forts",
    category: "cultural_royal",
    alsoInCategories: ["unesco_heritage"],
    circuitTag: "UNESCO Hill Forts of Mewar",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Chittorgarh & Rajsamand",
    lat: 24.8879,
    lng: 74.6451,
    bestSeason: "Oct — Mar",
    annualFootfall: "~1.2M visitors/yr",
    summary:
      "Twin UNESCO World Heritage Mewar citadels featuring Vijay Stambha, Rani Padmini’s palace, and Kumbhalgarh’s 36-km continuous Great Wall.",
    story:
      "Epitome of Rajput valour and devotional Bhakti tradition—home to Sant Meera Bai’s temple inside Chittor Fort and Maharana Pratap’s birthplace at Kumbhalgarh high in the Aravalli hills.",
    howToReach: {
      nearestAirport: "Udaipur Dabok Airport (~95 km to Chittorgarh / ~85 km to Kumbhalgarh)",
      nearestRail: "Chittorgarh Junction (~6 km)",
      roadLastMile: "NH-48 / NH-27 highway between Udaipur and Kota/Ajmer.",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism — Chittorgarh",
        url: "https://www.tourism.rajasthan.gov.in/chittorgarh.html",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO Hill Forts Listing",
        url: "https://whc.unesco.org/en/list/247",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "cul_bikaner",
    name: "Bikaner Junagarh Fort & Haveli Heritage",
    category: "cultural_royal",
    circuitTag: "Thar Desert & Shekhawati Heritage",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Bikaner",
    lat: 28.0219,
    lng: 73.3186,
    bestSeason: "Oct — Mar (Bikaner Camel Festival Jan)",
    annualFootfall: "~520,000 visitors/yr",
    summary:
      "Unconquered red-sandstone Junagarh Fort, Rampuria Havelis, the National Research Centre on Camel, and nearby Shekhawati painted fresco towns.",
    story:
      "Built in 1589 by Raja Rai Singh on desert plains rather than a hill, Junagarh showcases gilded lacquer chambers (Phool Mahal, Anup Mahal) alongside Bikaner’s famous bhujia craft, Usta camel-hide gold art, and desert folk music.",
    howToReach: {
      nearestAirport: "Bikaner Nal Airport (~17 km) / Jaipur (~335 km)",
      nearestRail: "Bikaner Junction (~1.5 km)",
      roadLastMile: "NH-11 / NH-62 desert trunk highways.",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism — Bikaner",
        url: "https://www.tourism.rajasthan.gov.in/bikaner.html",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_rann_of_kutch",
    name: "Great Rann of Kutch & Rann Utsav",
    category: "cultural_royal",
    circuitTag: "White Salt Desert & Kutchi Crafts",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Dhordo, Kutch",
    lat: 23.7337,
    lng: 69.8597,
    bestSeason: "Nov — Feb (Full-Moon Rann Utsav)",
    annualFootfall: "~700,000 visitors/season",
    summary:
      "World’s largest seasonal salt marsh transforming into a surreal silver-white mirror in winter, celebrated with UNWTO-recognized Dhordo Rann Utsav.",
    story:
      "Anchoring Kutchi Ajrakh block-printing, Rogan painting (Nirona), Kutchi embroidery, and Bhunga mud-architecture villages, Kutch pairs Dholavira Harappan heritage with vibrant folk performance under desert full moons.",
    howToReach: {
      nearestAirport: "Bhuj Airport (~82 km)",
      nearestRail: "Bhuj Railway Station (~80 km)",
      roadLastMile: "Drive north from Bhuj via Bhirandiyara checkpost to Dhordo White Rann.",
      permitOrYatraNote: "Online/checkpost White Rann entry permit required at Bhirandiyara.",
    },
    officialLinks: [
      {
        label: "Gujarat Tourism — Rann of Kutch",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Rann Utsav Official Portal",
        url: "https://www.rannutsav.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_statue_of_unity",
    name: "Statue of Unity & Ekta Nagar Circuit",
    category: "cultural_royal",
    circuitTag: "National Monument & Narmada Eco-Park",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Ekta Nagar (Kevadia), Narmada",
    lat: 21.838,
    lng: 73.7191,
    bestSeason: "Oct — Mar",
    annualFootfall: "~5.2M visitors/yr",
    summary:
      "World’s tallest statue (182 m) honoring Sardar Vallabhbhai Patel on Sadhu Bet island overlooking the Sardar Sarovar Narmada Dam.",
    story:
      "Designed as a holistic EV-only eco-tourism zone, Ekta Nagar integrates a 153-m viewing gallery, Narmada Aarti ghats, Valley of Flowers, Jungle Safari, and tribal handicraft collectives across the Satpura–Vindhya gorge.",
    howToReach: {
      nearestAirport: "Vadodara Airport (~90 km)",
      nearestRail: "Ekta Nagar (Kevadia) Railway Station (~6 km)",
      roadLastMile: "Dedicated 4-lane express corridor from Vadodara & Bharuch.",
    },
    officialLinks: [
      {
        label: "Statue of Unity Official Portal",
        url: "https://www.soutickets.in/",
        kind: "govt_tourism",
      },
      {
        label: "Gujarat Tourism",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_old_goa",
    name: "Old Goa UNESCO Churches & Coastal Heritage",
    category: "cultural_royal",
    alsoInCategories: ["unesco_heritage"],
    circuitTag: "Konkan Coastal Culture & UNESCO",
    country: "Bharat",
    stateName: "Goa",
    districtOrRegion: "Velha Goa & Panaji (North–South Coast)",
    lat: 15.5009,
    lng: 73.9116,
    bestSeason: "Nov — Mar (Carnival & Shigmo Festival)",
    annualFootfall: "~8.5M domestic & international visitors/yr",
    summary:
      "UNESCO-listed 16th-century Basilica of Bom Jesus and Se Cathedral paired with Fontainhas Latin quarters, Dudhsagar Falls, and Konkan spice plantations.",
    story:
      "A premier international coastal destination blending Indo-Portuguese heritage architecture, Konkani music and seafood traditions, mangrove kayaking along the Mandovi–Zuari estuaries, and heritage spice farms in Ponda.",
    howToReach: {
      nearestAirport: "Manohar International Airport (Mopa, ~35 km) / Dabolim (~28 km)",
      nearestRail: "Karmali (~4 km to Old Goa) / Madgaon Junction",
      roadLastMile: "NH-66 Konkan Coastal Highway across Panaji & Old Goa.",
    },
    officialLinks: [
      {
        label: "Goa Tourism Official Portal",
        url: "https://goa-tourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO Churches of Goa",
        url: "https://whc.unesco.org/en/list/234",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "cul_mysuru_palace",
    name: "Mysuru Amba Vilas Palace & Dasara Heritage",
    category: "cultural_royal",
    circuitTag: "Karnataka Royal Heritage & Crafts",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Mysuru",
    lat: 12.3052,
    lng: 76.6552,
    bestSeason: "Oct — Mar (Nada Habba Mysuru Dasara)",
    annualFootfall: "~3.8M visitors/yr",
    summary:
      "Indo-Saracenic royal palace of the Wadiyars illuminated by 97,000 bulbs, anchoring Mysuru’s sandalwood, silk, Carnatic music, and Dasara traditions.",
    story:
      "Capital of royal Karnataka heritage alongside Chamundi Hill, Srirangapatna, and nearby UNESCO Hoysala temples, Mysuru draws global travellers for its living royal crafts—Mysore silk, rosewood inlay, and Ashtanga yoga.",
    howToReach: {
      nearestAirport: "Mysuru Airport (~12 km) / Bengaluru KIA (~170 km)",
      nearestRail: "Mysuru Junction (~2.5 km, Shatabdi/Vande Bharat to Bengaluru)",
      roadLastMile: "Bengaluru–Mysuru 10-lane Expressway (NH-275, ~2 hrs).",
    },
    officialLinks: [
      {
        label: "Mysuru Palace Official Board",
        url: "https://mysorepalace.karnataka.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Karnataka Tourism",
        url: "https://karnatakatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_fort_kochi",
    name: "Fort Kochi & Muziris Spice Coast Heritage",
    category: "cultural_royal",
    circuitTag: "Malabar Spice Trade & Biennale",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Kochi, Ernakulam",
    lat: 9.9658,
    lng: 76.2421,
    bestSeason: "Nov — Mar (Kochi-Muziris Biennale)",
    annualFootfall: "~2.5M domestic & international visitors/yr",
    summary:
      "Historic Arabian Sea spice entrepôt famous for cantilevered Chinese fishing nets, Mattancherry Palace murals, Jew Town, and Kathakali heritage.",
    story:
      "Tracing maritime links from ancient Muziris to Arab, Chinese, Portuguese, Dutch, and British traders, Fort Kochi is South India’s premier cultural gateway to Kerala’s backwaters and classical Ayurveda retreats.",
    howToReach: {
      nearestAirport: "Cochin International Airport (~42 km)",
      nearestRail: "Ernakulam Junction (~12 km, ferry/road to Fort Kochi)",
      roadLastMile: "Kochi Water Metro & Ro-Ro ferry directly link Ernakulam to Fort Kochi.",
    },
    officialLinks: [
      {
        label: "Kerala Tourism — Fort Kochi",
        url: "https://www.keralatourism.org/",
        kind: "govt_tourism",
      },
      {
        label: "Muziris Heritage Project",
        url: "https://www.muzirisheritage.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_puducherry_auroville",
    name: "Puducherry White Town & Auroville",
    category: "cultural_royal",
    circuitTag: "Coromandel Heritage & Integral Yoga",
    country: "Bharat",
    stateName: "Puducherry",
    districtOrRegion: "Puducherry & Viluppuram",
    lat: 11.9338,
    lng: 79.835,
    bestSeason: "Oct — Mar",
    annualFootfall: "~1.8M visitors/yr",
    summary:
      "Tree-lined boulevards of the French Quarter, Sri Aurobindo Ashram, and the golden geodesic Matrimandir in international township Auroville.",
    story:
      "Blends Tamil Sangam coastal heritage (Arikamedu Roman port ruins) with Franco-Tamil courtyard architecture, artisanal ceramics, Promenade Beach, and contemplative wellness retreats on the Bay of Bengal.",
    howToReach: {
      nearestAirport: "Puducherry Airport (~6 km) / Chennai International (~150 km)",
      nearestRail: "Puducherry Railway Station (~1.5 km)",
      roadLastMile: "Scenic East Coast Road (ECR) directly from Chennai via Mahabalipuram.",
    },
    officialLinks: [
      {
        label: "Puducherry Tourism Official Portal",
        url: "https://tourism.py.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Auroville Official Portal",
        url: "https://auroville.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_leh_pangong",
    name: "Leh Palace, Pangong Tso & Nubra Valley",
    category: "cultural_royal",
    circuitTag: "Trans-Himalayan Buddhist Culture",
    country: "Bharat",
    stateName: "Ladakh",
    districtOrRegion: "Leh & Changthang",
    lat: 34.1665,
    lng: 77.5865,
    bestSeason: "May — Sep (Hemis & Ladakh Festivals)",
    annualFootfall: "~520,000 visitors/yr",
    summary:
      "High-altitude Himalayan kingdom of Thiksey, Hemis, and Diskit monasteries, double-humped Bactrian camels in Nubra, and glacial Pangong Tso lake.",
    story:
      "Once a vital crossroads on the Central Asian Silk Route between Srinagar, Tibet, and Yarkand, Ladakh preserves vibrant Vajrayana Buddhist monastic mask dances (Cham), pashmina pastoralism, and dramatic 4,200-m trans-Himalayan passes.",
    howToReach: {
      nearestAirport: "Kushok Bakula Rimpochee Airport, Leh (~4 km)",
      nearestRail: "Jammu Tawi / Udhampur (seasonal road access via Srinagar or Manali)",
      roadLastMile: "NH-1 Srinagar–Kargil–Leh or Manali–Atal Tunnel–Sarchu–Leh highway.",
      permitOrYatraNote:
        "48-hr Leh acclimatization + Inner Line / Environment fee for Nubra & Pangong.",
    },
    officialLinks: [
      {
        label: "Ladakh Official Tourism",
        url: "https://ladakh.nic.in/tourism/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_spiti_key",
    name: "Spiti Valley & Key Gompa Cold Desert",
    category: "cultural_royal",
    circuitTag: "Trans-Himalayan Monastery Trail",
    country: "Bharat",
    stateName: "Himachal Pradesh",
    districtOrRegion: "Kaza, Lahaul & Spiti",
    lat: 32.2977,
    lng: 78.012,
    bestSeason: "May — Oct",
    annualFootfall: "~180,000 visitors/yr",
    summary:
      "Millennium-old Key and Tabo monasteries perched above the braided Spiti River beside high-altitude villages Kibber, Langza, and Chandratal.",
    story:
      'Known as the "Middle Land" between Bharat and Tibet, Tabo Monastery (996 CE, known as the Ajanta of the Himalayas) and Key Gompa preserve ancient stucco murals, snow-leopard conservation homestays, and the world’s highest post office at Hikkim.',
    howToReach: {
      nearestAirport: "Kullu–Manali (Bhuntar, ~250 km) / Shimla (~420 km)",
      nearestRail: "Shimla / Kalka–Shimla Heritage Rail",
      roadLastMile:
        "All-weather Hindustan–Tibet road via Kinnaur (NH-505) or summer Atal Tunnel–Kunzum Pass.",
    },
    officialLinks: [
      {
        label: "Himachal Pradesh Tourism",
        url: "https://himachaltourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_majuli",
    name: "Majuli River Island & Satra Heritage",
    category: "cultural_royal",
    circuitTag: "Northeast Living Culture & Craft",
    country: "Bharat",
    stateName: "Assam",
    districtOrRegion: "Majuli (Brahmaputra River)",
    lat: 26.9542,
    lng: 94.1653,
    bestSeason: "Oct — Mar (Raas Mahotsav Nov)",
    annualFootfall: "~240,000 visitors/yr",
    summary:
      "World’s largest inhabited river island and cradle of 15th-century Neo-Vaishnavite Satras founded by Srimanta Sankardev.",
    story:
      "Famed for Samaguri Satra’s traditional bamboo-and-clay Bhaona masks, Mishing handloom weaving, migratory riverine wetlands, and vibrant autumn Raas Leela dance dramas along the Brahmaputra.",
    howToReach: {
      nearestAirport: "Jorhat Airport (~45 km including Neemati Ghat ferry)",
      nearestRail: "Jorhat Town / Mariani Junction",
      roadLastMile: "Ferry across the Brahmaputra from Neemati Ghat (Jorhat) to Kamalabari.",
    },
    officialLinks: [
      {
        label: "Assam Tourism Official Portal",
        url: "https://tourism.assam.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cul_hornbill",
    name: "Kisama Hornbill Festival & Naga Heritage",
    category: "cultural_royal",
    circuitTag: "Northeast Tribal Festivals & Eco-Culture",
    country: "Bharat",
    stateName: "Nagaland",
    districtOrRegion: "Kisama, Kohima",
    lat: 25.6033,
    lng: 94.1116,
    bestSeason: "Dec 1–10 (Hornbill Festival) & Nov — Mar",
    annualFootfall: "~160,000 visitors/yr",
    summary:
      "Flagship cultural showcase uniting all Naga tribes at Kisama Heritage Village with traditional morungs, folk songs, bamboo crafts, and indigenous cuisine.",
    story:
      'Celebrated every December as the "Festival of Festivals", Kisama sits right beside Dzukou Valley and Khonoma—Asia’s first green conservation village—making Kohima a premier international Northeast cultural destination.',
    howToReach: {
      nearestAirport: "Dimapur Airport (~85 km to Kisama)",
      nearestRail: "Dimapur Railway Station (~82 km)",
      roadLastMile: "NH-2 Kohima–Mao highway 12 km south of Kohima.",
      permitOrYatraNote:
        "Inner Line Permit (ILP) required for domestic Indian visitors; e-ILP available online.",
    },
    officialLinks: [
      {
        label: "Nagaland Tourism & Hornbill Portal",
        url: "https://tourism.nagaland.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_kottakkal",
    name: "Kottakkal Arya Vaidya Sala (Ayurveda)",
    category: "ayurveda_wellness",
    circuitTag: "Kerala Classical Ayurveda & Panchakarma",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Kottakkal, Malappuram",
    lat: 11.0005,
    lng: 76.0046,
    bestSeason: "Jun — Sep (Karkidaka Monsoon Ayurveda) & Oct — Feb",
    annualFootfall: "~120,000 global wellness patients/yr",
    summary:
      "Founded in 1902 by Vaidyaratnam P.S. Varier, Kottakkal is the world-benchmark institution for authentic classical Kerala Ayurveda and Panchakarma.",
    story:
      "Integrating an Ayurvedic hospital, medicinal herb gardens, classical research pharmacy, and Kathakali arts patronaged by PSV Natyasangham, Kottakkal draws wellness seekers from across Europe, the Middle East, and Bharat.",
    howToReach: {
      nearestAirport: "Calicut (Kozhikode) International Airport (~25 km)",
      nearestRail: "Tirur Railway Station (~16 km)",
      roadLastMile: "NH-66 Kozhikode–Thrissur highway right through Kottakkal.",
    },
    officialLinks: [
      {
        label: "Arya Vaidya Sala Kottakkal",
        url: "https://www.aryavaidyasala.com/",
        kind: "govt_tourism",
      },
      {
        label: "Kerala Tourism — Ayurveda",
        url: "https://www.keralatourism.org/ayurveda/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_alappuzha_backwaters",
    name: "Alappuzha & Kumarakom Backwaters",
    category: "ayurveda_wellness",
    circuitTag: "Kerala Backwaters & Kettuvallam Lagoons",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Alappuzha & Vembanad Lake",
    lat: 9.4981,
    lng: 76.3388,
    bestSeason: "Aug (Nehru Trophy Boat Race) & Oct — Mar",
    annualFootfall: "~1.9M visitors/yr",
    summary:
      "Emerald network of canals, Vembanad lagoon, below-sea-level Kuttanad paddy fields, and traditional thatched kettuvallam houseboats.",
    story:
      'Known globally as the "Venice of the East", Alappuzha and Kumarakom pair serene houseboat cruises and Kumarakom Bird Sanctuary walks with lakeside Ayurvedic spas and Chundan Vallam snake-boat heritage.',
    howToReach: {
      nearestAirport: "Cochin International Airport (~82 km)",
      nearestRail: "Alappuzha / Kottayam Railway Station (~3–15 km)",
      roadLastMile: "NH-66 coastal corridor directly connects Kochi to Alappuzha Finishing Point.",
    },
    officialLinks: [
      {
        label: "Kerala Tourism — Backwaters",
        url: "https://www.keralatourism.org/destination/alappuzha-backwaters/171",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_varkala_kovalam",
    name: "Varkala Cliff & Kovalam Ayurvedic Coast",
    category: "ayurveda_wellness",
    circuitTag: "Southern Coastal Ayurveda & Yoga",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Thiruvananthapuram (Varkala–Kovalam)",
    lat: 8.7379,
    lng: 76.7163,
    bestSeason: "Oct — Mar (Monsoon Jun–Sep for Ayurveda)",
    annualFootfall: "~1.4M domestic & international guests/yr",
    summary:
      "Geological Cenozoic red-laterite sea cliffs at Papanasam Beach (Varkala) and crescent Ayurvedic resort coves at Kovalam.",
    story:
      "Combines ancient Janardanaswamy temple heritage, natural mineral cliff springs, Kerala Tourism Green-Leaf certified Panchakarma retreats, and relaxed oceanfront yoga shalas north and south of Thiruvananthapuram.",
    howToReach: {
      nearestAirport:
        "Thiruvananthapuram International Airport (~42 km to Varkala / ~15 km to Kovalam)",
      nearestRail: "Varkala Sivagiri / Thiruvananthapuram Central",
      roadLastMile: "NH-66 coastal corridor along Kerala’s southern shoreline.",
    },
    officialLinks: [
      {
        label: "Kerala Tourism — Varkala & Kovalam",
        url: "https://www.keralatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_rishikesh_yoga",
    name: "Rishikesh International Yoga & Ashram Capital",
    category: "ayurveda_wellness",
    circuitTag: "Global Yoga, Meditation & Ganga Wellness",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Tapovan & Swargashram, Tehri–Pauri",
    lat: 30.1257,
    lng: 78.3237,
    bestSeason: "Feb — May (International Yoga Festival Mar) & Sep — Nov",
    annualFootfall: "~2.8M spiritual & yoga visitors/yr",
    summary:
      "Himalayan foothills gorge along the emerald Ganga famed globally as the Yoga Capital of the World.",
    story:
      "Anchoring Parmarth Niketan, Sivananda Ashram, Chaurasi Kutia (Beatles Ashram), and certified yoga teacher academies across Laxman Jhula and Tapovan, alongside Himalayan white-water rafting and nearby Anand Prakash / AIIMS Rishikesh.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~21 km)",
      nearestRail: "Yog Nagari Rishikesh / Haridwar Junction (~24 km)",
      roadLastMile: "NH-7 / NH-34 express highway from Delhi (~240 km).",
    },
    officialLinks: [
      {
        label: "Uttarakhand Tourism — Yoga & Wellness",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India — Rishikesh Yoga",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_mysuru_ashtanga",
    name: "Mysuru Ashtanga Yoga & Wellness Quarter",
    category: "ayurveda_wellness",
    circuitTag: "Ashtanga Yoga & Traditional Wellness",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Gokulam, Mysuru",
    lat: 12.3227,
    lng: 76.6251,
    bestSeason: "Oct — Mar",
    annualFootfall: "~85,000 international yoga practitioners/yr",
    summary:
      "Global pilgrimage for Ashtanga Vinyasa Yoga founded by T. Krishnamacharya and Sri K. Pattabhi Jois, centered in leafy Gokulam.",
    story:
      "Continuing a century-old royal patronage of yoga under the Wadiyars, Mysuru attracts thousands of international students yearly for multi-month traditional shala practice alongside sandalwood oil and classical South Indian Ayurveda.",
    howToReach: {
      nearestAirport: "Mysuru Airport (~15 km) / Bengaluru KIA (~170 km)",
      nearestRail: "Mysuru Junction (~3.5 km)",
      roadLastMile: "Bengaluru–Mysuru Expressway directly to Gokulam.",
    },
    officialLinks: [
      {
        label: "Karnataka Tourism — Wellness & Yoga",
        url: "https://karnatakatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_coorg_wellness",
    name: "Kodagu (Coorg) Wellness & Rainforest Estates",
    category: "ayurveda_wellness",
    circuitTag: "Western Ghats Eco-Wellness & Coffee",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Madikeri & Pollibetta, Kodagu",
    lat: 12.4244,
    lng: 75.7382,
    bestSeason: "Oct — May",
    annualFootfall: "~1.6M visitors/yr",
    summary:
      "Misty shade-grown coffee, cardamom, and pepper plantations cradling Talakaveri (river Kaveri’s source), Abbey Falls, and forest wellness estates.",
    story:
      'Known as the "Scotland of India", Kodagu combines distinctive Kodava heritage, Golden Temple (Namdroling) Tibetan monastery at Bylakuppe, and Ayurvedic forest spa sanctuaries across the Western Ghats.',
    howToReach: {
      nearestAirport: "Kannur International (~90 km) / Mysuru (~120 km) / Bengaluru (~265 km)",
      nearestRail: "Mysuru Junction (~115 km)",
      roadLastMile: "SH-88 Mysuru–Madikeri or Mangalore–Madikeri ghat highway.",
    },
    officialLinks: [
      {
        label: "Karnataka Tourism — Coorg",
        url: "https://karnatakatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_gokarna_coast",
    name: "Gokarna Om Beach & Holistic Coast",
    category: "ayurveda_wellness",
    circuitTag: "Konkan Yoga & Sacred Coastline",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Gokarna, Uttara Kannada",
    lat: 14.5194,
    lng: 74.3225,
    bestSeason: "Oct — Mar",
    annualFootfall: "~900,000 visitors/yr",
    summary:
      "Sacred coastal town of the ancient Mahabaleshwar Atmalinga temple framed by five crescent coves—Kudle, Om, Half-Moon, and Paradise Beach.",
    story:
      "A serene alternative to bustling party beaches, Gokarna pairs Vedic temple lanes and coastal cliff hiking with Ayurveda cottages, sound-healing retreats, and Western Ghats forest waterfalls nearby.",
    howToReach: {
      nearestAirport: "Goa Dabolim (~140 km) / Hubballi (~150 km)",
      nearestRail: "Gokarna Road (~10 km on Konkan Railway) / Kumta",
      roadLastMile: "NH-66 Konkan Coastal Highway exit west toward Gokarna.",
    },
    officialLinks: [
      {
        label: "Karnataka Tourism — Gokarna",
        url: "https://karnatakatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_lakshadweep",
    name: "Lakshadweep Coral Atolls (Agatti & Bangaram)",
    category: "ayurveda_wellness",
    circuitTag: "Arabian Sea Coral Lagoon Retreat",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Agatti, Bangaram & Kavaratti (UT of Lakshadweep)",
    lat: 10.8565,
    lng: 72.192,
    bestSeason: "Oct — May",
    annualFootfall: "~45,000 permit-regulated visitors/yr",
    summary:
      "36 untouched coral islands and turquoise lagoons off Kerala’s coast offering world-class reef diving, kayaking, and low-footprint island serenity.",
    story:
      "Accessible via Agatti airstrip or Kochi passenger vessels, Lakshadweep’s emerald ring atolls—Bangaram, Thinnakara, Kadmat, and Minicoy—preserve vibrant coral gardens, sea turtles, and tranquil coconut groves.",
    howToReach: {
      nearestAirport: "Agatti Airport (direct flights from Kochi)",
      nearestRail: "Ernakulam / Kochi mainland port gateway (~450 km sea transit)",
      roadLastMile: "Inter-island speedboats and helicopters operate from Agatti.",
      permitOrYatraNote:
        "Mandatory Lakshadweep Administration e-Permit required via epermit.utl.gov.in.",
    },
    officialLinks: [
      {
        label: "Lakshadweep Tourism Official (SPORTS)",
        url: "https://www.lakshadweeptourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Lakshadweep Entry e-Permit Portal",
        url: "https://epermit.utl.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "ayr_ooty_nilgiris",
    name: "Ooty & Nilgiri Mountain Railway Retreat",
    category: "ayurveda_wellness",
    alsoInCategories: ["unesco_heritage"],
    circuitTag: "UNESCO Hill Railway & Biosphere Wellness",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Udhagamandalam & Coonoor, Nilgiris",
    lat: 11.4102,
    lng: 76.695,
    bestSeason: "Oct — Jun",
    annualFootfall: "~3.1M visitors/yr",
    summary:
      "UNESCO-listed blue mountain rack railway climbing through eucalyptus valleys, Nilgiri tea estates, botanical gardens, and Toda pastoral hills.",
    story:
      "Inside the Nilgiri Biosphere Reserve linking Mudumalai and Bandipur forests, Ooty and Coonoor combine historic heritage tea bungalows, eucalyptus aromatherapy oils, and tranquil hillside wellness stays.",
    howToReach: {
      nearestAirport: "Coimbatore International Airport (~88 km)",
      nearestRail: "Mettupalayam -> Udagamandalam (Nilgiri Mountain Railway heritage train)",
      roadLastMile: "NH-181 via Mettupalayam–Coonoor 14 hairpin ghat or Mysuru–Bandipur–Gudalur.",
    },
    officialLinks: [
      {
        label: "Tamil Nadu Tourism — Nilgiris",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO Mountain Railways of India",
        url: "https://whc.unesco.org/en/list/944",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "ayr_darjeeling_tea",
    name: "Darjeeling Tea Estates & Himalayan Toy Train",
    category: "ayurveda_wellness",
    alsoInCategories: ["unesco_heritage"],
    circuitTag: "UNESCO Mountain Railway & Tea Sanctuary",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Darjeeling & Kurseong",
    lat: 27.041,
    lng: 88.2663,
    bestSeason: "Mar — May (First Flush) & Oct — Dec",
    annualFootfall: "~950,000 visitors/yr",
    summary:
      'UNESCO Darjeeling Himalayan Railway ("Toy Train"), Tiger Hill Kanchenjunga sunrises, and heritage GI-tagged misty tea estate retreats.',
    story:
      "Overlooking the eastern Himalaya above Siliguri, Darjeeling and Kurseong pair heritage tea-tasting planters’ bungalows and Tibetan Buddhist monasteries (Ghoom) with crisp mountain wellness air.",
    howToReach: {
      nearestAirport: "Bagdogra Airport (~68 km)",
      nearestRail: "New Jalpaiguri (NJP) -> Darjeeling Himalayan Railway (~88 km)",
      roadLastMile: "Hill Cart Road (NH-110) or scenic Rohini road from Siliguri.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism — Darjeeling",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO Mountain Railways of India",
        url: "https://whc.unesco.org/en/list/944",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "sp_01_hinglaj",
    name: "Hinglaj Mata Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Pakistan",
    stateName: "Balochistan",
    districtOrRegion: "Lasbela (Hingol National Park)",
    lat: 25.5139,
    lng: 65.5142,
    shaktiPeethaNo: 1,
    sacredPart: "Brahmarandhra (Crown of Head)",
    deityForms: "Devi: Kottari (Hingula) · Bhairava: Bhimalochana",
    bestSeason: "Nov — Mar (Annual Yatra in April)",
    annualFootfall: "~250,000 pilgrims/yr",
    summary:
      "Set in a dramatic limestone canyon along the Hingol River, Hinglaj Mata is revered as the foremost Adi Shakti Peetha across the subcontinent.",
    story:
      "According to the Daksha Yagna Puranic tradition, the crown of Devi Sati fell inside this desert mountain cave. Revered by both Hindu devotees as Hinglaj Mata and local Baloch tribes as Nani Mandir, the cave shrine has hosted an uninterrupted desert pilgrimage for centuries.",
    howToReach: {
      nearestAirport: "Jinnah International Airport, Karachi (~250 km)",
      nearestRail: "Karachi Cantt Railway Station (~255 km)",
      roadLastMile:
        "Makran Coastal Highway (N-10) via Zero Point into Hingol gorge; short canyon walk to cave shrine.",
      permitOrYatraNote:
        "International passport/visa required for Indian citizens; local Hingol park entry permit.",
    },
    officialLinks: [
      {
        label: "Pakistan Tourism Development Corp.",
        url: "https://www.tourism.gov.pk/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_02_sharkarare",
    name: "Sharkarare (Karavipur) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Pakistan",
    stateName: "Sindh",
    districtOrRegion: "Sukkur (Indus Basin)",
    lat: 27.7052,
    lng: 68.8574,
    shaktiPeethaNo: 2,
    sacredPart: "Trinetra (Three Eyes)",
    deityForms: "Devi: Mahishasuramardini · Bhairava: Krodhish",
    bestSeason: "Nov — Feb",
    annualFootfall: "Regional heritage shrine",
    summary:
      "Ancient Indus Valley Shakti shrine near Sukkur where Devi is worshipped in her fierce Mahishasuramardini form.",
    story:
      "Tradition holds that Sati’s three eyes descended near Karavipur on the lower Indus plains. Worshipped along the historic river trade route of northern Sindh, the Peetha symbolizes divine insight and protection.",
    howToReach: {
      nearestAirport: "Sukkur Airport (~12 km)",
      nearestRail: "Rohri / Sukkur Junction (~8 km)",
      roadLastMile: "Accessible via N-5 National Highway and Indus river crossing in Sukkur.",
      permitOrYatraNote: "International travel documentation required.",
    },
    officialLinks: [
      {
        label: "Sindh Culture & Tourism Dept.",
        url: "https://sindhtourism.gov.pk/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_03_sugandha",
    name: "Sugandha (Ugratara) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bangladesh",
    stateName: "Barishal",
    districtOrRegion: "Shikarpur (Sondha River)",
    lat: 22.7486,
    lng: 90.2414,
    shaktiPeethaNo: 3,
    sacredPart: "Nasika (Nose)",
    deityForms: "Devi: Sunanda · Bhairava: Tryambaka",
    bestSeason: "Oct — Mar (Shivaratri Mela)",
    annualFootfall: "~120,000 devotees/yr",
    summary:
      "Riverine delta temple on the banks of the Sondha (Sugandha) River in southern Bangladesh celebrating Devi Sunanda.",
    story:
      "Puranic texts record that Devi Sati’s nose fell in the fragrant deltaic groves here, giving both the river and shrine the name Sugandha. Devotees gather especially during Maha Shivaratri and Chaitra Navratri.",
    howToReach: {
      nearestAirport: "Barishal Airport (~20 km)",
      nearestRail: "Faridpur / Khulna Railhead (~95 km)",
      roadLastMile:
        "Connected by Dhaka–Barishal Highway via Padma Bridge and local ferry/road to Shikarpur.",
      permitOrYatraNote: "Bangladesh tourist visa required for cross-border visitors.",
    },
    officialLinks: [
      {
        label: "Bangladesh Tourism Board",
        url: "https://tourismboard.gov.bd/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_04_amarnath",
    name: "Amarnath Mahamaya Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Jammu & Kashmir",
    districtOrRegion: "Anantnag (Pahalgam Alpine Gorge)",
    lat: 34.2157,
    lng: 75.5041,
    shaktiPeethaNo: 4,
    sacredPart: "Kantha (Throat)",
    deityForms: "Devi: Mahamaya · Bhairava: Trisandhyeshwar",
    bestSeason: "Jul — Aug (Shravan Yatra)",
    annualFootfall: "~500,000+ yatris/yr",
    summary:
      "High-altitude Himalayan cave shrine at 3,888 m combining the sacred Ice Lingam and Devi Mahamaya Shakti Peetha.",
    story:
      "Along the Lidder and Sindhu alpine ridges, Sati’s throat fell at the Mahamaya cave site where Shiva is worshipped as Trisandhyeshwar. The seasonal ice lingam and Devi Parvati’s presence make it a rare dual Shaiva–Shakta pilgrimage.",
    howToReach: {
      nearestAirport: "Sheikh ul-Alam International Airport, Srinagar (~95 km to Pahalgam/Baltal)",
      nearestRail: "Jammu Tawi / Katra / Banihal Railway Station",
      roadLastMile:
        "14 km steep alpine trek from Baltal or 36 km trek from Chandanwari (Pahalgam); helicopter shuttles operate to Panchtarni.",
      permitOrYatraNote:
        "Mandatory Shri Amarnathji Shrine Board Yatra registration & medical fitness certificate.",
    },
    officialLinks: [
      {
        label: "J&K Tourism Official Portal",
        url: "https://tourism.jk.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Shri Amarnathji Shrine Board",
        url: "https://jksasb.nic.in/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_05_jwalamukhi",
    name: "Jwala Ji (Jwaladevi) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Himachal Pradesh",
    districtOrRegion: "Kangra Valley",
    lat: 31.8756,
    lng: 76.3194,
    shaktiPeethaNo: 5,
    sacredPart: "Jihva (Tongue)",
    deityForms: "Devi: Siddhida (Ambika) · Bhairava: Unmatta",
    bestSeason: "Mar — Jun, Sep — Nov",
    annualFootfall: "~2.5M devotees/yr",
    summary:
      "Eternal blue natural gas flames emerge directly from rock fissures inside the sanctum without any idol.",
    story:
      "Where Devi Sati’s tongue fell in the Shivalik hills, nine eternal flames burn naturally out of ancient sandstone crevices. Pandavas and medieval rulers alike patronized the copper-domed shrine, and Mughal emperor Akbar famously tested and bowed before the inextinguishable flame.",
    howToReach: {
      nearestAirport: "Kangra (Gaggal) Airport (~48 km)",
      nearestRail: "Jwalamukhi Road (Ranital) narrow-gauge (~21 km) or Una / Pathankot (~95 km)",
      roadLastMile: "Direct NH-503 highway access from Kangra, Dharamshala, and Una.",
    },
    officialLinks: [
      {
        label: "Himachal Pradesh Tourism",
        url: "https://himachaltourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Temple Trust (Kangra District)",
        url: "https://hpkangra.nic.in/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_06_tripurmalini",
    name: "Devi Talab (Tripurmalini) Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Punjab",
    districtOrRegion: "Jalandhar",
    lat: 31.3358,
    lng: 75.5734,
    shaktiPeethaNo: 6,
    sacredPart: "Vama Stana (Left Breast)",
    deityForms: "Devi: Tripurmalini · Bhairava: Bhishan",
    bestSeason: "Oct — Mar (Harballabh Sangeet Sammelan in Dec)",
    annualFootfall: "~1.2M visitors/yr",
    summary:
      "Historic sacred tank temple in Jalandhar famous for Shakti worship and Bharat’s oldest classical music festival.",
    story:
      "Per the Shakta Puranas, Sati’s left breast descended at Jalandhar, where Goddess Tripurmalini sits at the heart of a sprawling marble sarovar. The complex also preserves the centuries-old Harballabh Classical Music tradition.",
    howToReach: {
      nearestAirport: "Adampur Airport (~22 km) / Amritsar International (~85 km)",
      nearestRail: "Jalandhar City Junction (~1.5 km)",
      roadLastMile: "Right off GT Road (NH-44) in central Jalandhar.",
    },
    officialLinks: [
      {
        label: "Punjab Tourism",
        url: "https://punjabtourism.punjab.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_07_vaidyanath",
    name: "Vaidyanath Jai Durga (Jaya Durga) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Jharkhand",
    districtOrRegion: "Deoghar",
    lat: 24.4926,
    lng: 86.6997,
    shaktiPeethaNo: 7,
    sacredPart: "Hridaya (Heart)",
    deityForms: "Devi: Jai Durga · Bhairava: Vaidyanath",
    bestSeason: "Jul — Aug (Shravan), Oct — Mar",
    annualFootfall: "~10M+ pilgrims/yr",
    summary:
      "Unique shrine complex uniting a Jyotirlinga and a Shakti Peetha, connected by sacred red threads above their spires.",
    story:
      "Deoghar is revered as both the Vaidyanath Jyotirlinga and the Heart Peetha of Devi Sati (Hridaya Peetha). Shiva and Shakti temples stand face-to-face inside the same courtyard, linked overhead by sacred gathbandhan threads tied by devotees.",
    howToReach: {
      nearestAirport: "Deoghar Airport (DGH, ~9 km)",
      nearestRail: "Jasidih Junction (~7 km) / Baidyanathdham (~1 km)",
      roadLastMile: "Connected via NH-114A and NH-333 from Ranchi, Patna, and Kolkata.",
    },
    officialLinks: [
      {
        label: "Jharkhand Tourism",
        url: "https://tourism.jharkhand.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Baba Baidyanath Dham Portal",
        url: "https://babadham.org/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_08_manasa",
    name: "Manasa (Dakshayani) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Tibet (China)",
    stateName: "Ngari Prefecture",
    districtOrRegion: "Lake Manasarovar (Mount Kailash)",
    lat: 30.678,
    lng: 81.472,
    shaktiPeethaNo: 8,
    sacredPart: "Dakshina Hasta (Right Hand)",
    deityForms: "Devi: Dakshayani · Bhairava: Amar",
    bestSeason: "May — Sep",
    annualFootfall: "Kailash-Manasarovar Yatris",
    summary:
      "Sacred stone sanctuary on the high-altitude shores of Lake Manasarovar (4,590 m) beside Mount Kailash.",
    story:
      "At the foot of Mount Kailash, Shiva’s cosmic abode, Sati’s right hand fell near Lake Manasarovar. Pilgrims circumambulate the sacred lake honoring Devi Dakshayani as the primordial cosmic energy sustaining Kailash.",
    howToReach: {
      nearestAirport: "Ngari Gunsa Airport, Tibet (~210 km) or Kathmandu / Dehradun heli-charters",
      nearestRail: "Lhasa / Shigatse Railhead (remote plateau overland)",
      roadLastMile:
        "Overland via Lipulekh Pass (Uttarakhand), Nathu La (Sikkim), or Simikot–Hilsa (Nepal).",
      permitOrYatraNote: "MEA / Tibet Travel Permit and high-altitude medical clearance required.",
    },
    officialLinks: [
      {
        label: "Ministry of External Affairs (KMY)",
        url: "https://kmy.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_09_viraja",
    name: "Biraja (Viraja) Devi Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Odisha",
    districtOrRegion: "Jajpur (Baitarani River)",
    lat: 20.8482,
    lng: 86.3377,
    shaktiPeethaNo: 9,
    sacredPart: "Nabhi (Navel)",
    deityForms: "Devi: Viraja (Girija) · Bhairava: Jagannath",
    bestSeason: "Sep — Mar (Rath Yatra & Durga Puja)",
    annualFootfall: "~900,000 visitors/yr",
    summary:
      "Ancient Nabhi-Gaya Shakti shrine on the Baitarani River, featuring an iconic two-armed Mahishasuramardini murti.",
    story:
      "Located in historic Viraja Kshetra (Jajpur), Sati’s navel fell here. Unlike typical eight- or ten-armed forms, Maa Biraja holds a trident and tail of Mahishasura with two hands while carrying Shiva, Ganesha, and the crescent moon in her crown.",
    howToReach: {
      nearestAirport: "Biju Patnaik International Airport, Bhubaneswar (~105 km)",
      nearestRail: "Jajpur Keonjhar Road Railway Station (~30 km)",
      roadLastMile:
        "Accessible via NH-16 (Kolkata–Chennai highway) branching at Chandikhol/Panikoili.",
    },
    officialLinks: [
      {
        label: "Odisha Tourism",
        url: "https://odishatourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_10_gandaki",
    name: "Gandaki Chandi (Muktinath) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Nepal",
    stateName: "Gandaki Province",
    districtOrRegion: "Mustang (3,710 m)",
    lat: 28.8167,
    lng: 83.8712,
    shaktiPeethaNo: 10,
    sacredPart: "Dakshina Ganda (Right Cheek)",
    deityForms: "Devi: Gandaki Chandi · Bhairava: Chakrapani",
    bestSeason: "Mar — Jun, Sep — Nov",
    annualFootfall: "~400,000 pilgrims/yr",
    summary:
      "Trans-Himalayan sanctuary along the Kali Gandaki River sacred to Hindus and Buddhists alike, known for 108 bull-headed spouts.",
    story:
      "Puranic lore narrates that Devi Sati’s right cheek landed in the Kali Gandaki valley where sacred Shaligram ammonite stones naturally form. Devotees bathe under the 108 Muktidhara water spouts and visit the eternal Jwala Mai flame.",
    howToReach: {
      nearestAirport: "Jomsom Airport (~22 km) from Pokhara",
      nearestRail: "Raxaul / Gorakhpur Junction (via Kathmandu or Pokhara overland)",
      roadLastMile:
        "Pokhara–Beni–Jomsom mountain highway to Ranipauwa, followed by a 20-minute stone stair ascent.",
      permitOrYatraNote: "Annapurna Conservation Area Permit (ACAP) for non-Nepali visitors.",
    },
    officialLinks: [
      {
        label: "Nepal Tourism Board",
        url: "https://ntb.gov.np/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_11_bahula",
    name: "Bahula Devi Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Ketugram (Purba Bardhaman)",
    lat: 23.6947,
    lng: 88.0191,
    shaktiPeethaNo: 11,
    sacredPart: "Vama Bahu (Left Arm)",
    deityForms: "Devi: Bahula · Bhairava: Bhiruk",
    bestSeason: "Oct — Feb",
    annualFootfall: "~180,000 devotees/yr",
    summary:
      "Rural Shakta shrine along the Ajay River in Rarh Bengal enshrining Goddess Bahula alongside Kartikeya and Ganesha.",
    story:
      "In the fertile Rarh plains of Bengal, Sati’s left arm is worshipped as Maa Bahula. Local Mangal Kavya lore and Tantric lineages preserve centuries-old ritual worship on the river banks near Katwa.",
    howToReach: {
      nearestAirport: "Kazi Nazrul Islam Airport, Andal (~85 km) / Kolkata (~155 km)",
      nearestRail: "Katwa Junction (~16 km)",
      roadLastMile: "State Highway 7 & rural bridge road from Katwa to Ketugram.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_12_ujjayani",
    name: "Ujjayani (Mangal Chandika) Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Ujani / Kogram (Purba Bardhaman)",
    lat: 23.5169,
    lng: 87.8489,
    shaktiPeethaNo: 12,
    sacredPart: "Dakshina Manibandha (Right Wrist)",
    deityForms: "Devi: Mangal Chandika · Bhairava: Kapilambar",
    bestSeason: "Oct — Mar",
    annualFootfall: "~150,000 devotees/yr",
    summary:
      "Celebrated in medieval Bengali Mangal Kavya literature, this shrine honors Devi Mangal Chandika on the Ajay River.",
    story:
      "Revered as the spot where Sati’s right wrist fell, Ujani was an ancient river port city remembered in Mukundaram’s Chandimangal. Devotees offer terracotta and ceremonial prayers for household well-being.",
    howToReach: {
      nearestAirport: "Andal Airport (~65 km)",
      nearestRail: "Guskara Railway Station (~14 km)",
      roadLastMile: "Connected from Guskara and Bolpur via rural district highways.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_13_tripura_sundari",
    name: "Tripura Sundari (Matabari) Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Tripura",
    districtOrRegion: "Udaipur (Gomati)",
    lat: 23.5097,
    lng: 91.4981,
    shaktiPeethaNo: 13,
    sacredPart: "Dakshina Pada (Right Foot)",
    deityForms: "Devi: Tripurasundari · Bhairava: Tripuresh",
    bestSeason: "Oct — Mar (Diwali Mela)",
    annualFootfall: "~1.5M visitors/yr",
    summary:
      "Built in 1501 CE on a tortoise-shaped hillock (Kurma Pitha), this crimson-stucco shrine gives Tripura its spiritual identity.",
    story:
      "Maharaja Dhanya Manikya constructed the classic Bengali-chala temple in 1501 CE after a divine vision revealed the ancient Shakti Peetha where Sati’s right foot fell. Adjacent Kalyan Sagar lake hosts rare sacred freshwater turtles.",
    howToReach: {
      nearestAirport: "Maharaja Bir Bikram Airport, Agartala (~62 km)",
      nearestRail: "Udaipur (Tripura) Railway Station (~5 km)",
      roadLastMile: "Direct 4-lane NH-8 highway from Agartala to Matabari.",
    },
    officialLinks: [
      {
        label: "Tripura Tourism",
        url: "https://tripuratourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_14_chattal",
    name: "Chattal Bhavani (Chandranath) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bangladesh",
    stateName: "Chattogram",
    districtOrRegion: "Sitakunda Hills",
    lat: 22.6258,
    lng: 91.6661,
    shaktiPeethaNo: 14,
    sacredPart: "Dakshina Bahu (Right Arm)",
    deityForms: "Devi: Bhavani · Bhairava: Chandrashekhara",
    bestSeason: "Nov — Mar (Shiva Chaturdashi Mela)",
    annualFootfall: "~300,000 pilgrims/yr",
    summary:
      "Hilltop shrine complex overlooking the Bay of Bengal coast, reached by over a thousand stone steps.",
    story:
      "Sitting on the Chandranath summit at 350 m above the coastal plain, Bhavani Mandir marks the fall of Sati’s right arm. The forested climb passes ancient kunda springs and the Chandranath Shiva shrine.",
    howToReach: {
      nearestAirport: "Shah Amanat International Airport, Chattogram (~48 km)",
      nearestRail: "Sitakunda Railway Station (~4 km)",
      roadLastMile:
        "Dhaka–Chattogram Highway (N-1) to Sitakunda, followed by a 1,150-step hill ascent.",
      permitOrYatraNote: "Bangladesh visa required for international travelers.",
    },
    officialLinks: [
      {
        label: "Bangladesh Tourism Board",
        url: "https://tourismboard.gov.bd/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_15_trisrota",
    name: "Trisrota (Bhramari Devi) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Bodaganj (Jalpaiguri, Teesta Bank)",
    lat: 26.5789,
    lng: 88.6253,
    shaktiPeethaNo: 15,
    sacredPart: "Vama Pada (Left Leg)",
    deityForms: "Devi: Bhramari · Bhairava: Ambar",
    bestSeason: "Oct — Apr",
    annualFootfall: "~220,000 devotees/yr",
    summary:
      "Serene Dooars-edge Shakti Peetha beside the Teesta River surrounded by Baikunthapur sal forests.",
    story:
      "Named after the three-streamed Teesta (Trisrota), this Peetha marks where Sati’s left leg landed. Maa Bhramari—goddess of the cosmic hum and bees—is worshipped amidst quiet tea-garden and forest roads.",
    howToReach: {
      nearestAirport: "Bagdogra Airport (~45 km)",
      nearestRail: "New Jalpaiguri (NJP) Junction (~32 km)",
      roadLastMile: "Drive from Siliguri/Jalpaiguri through Gajoldoba barrage road to Bodaganj.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_16_kamakhya",
    name: "Kamakhya Temple (Kamarupa)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Assam",
    districtOrRegion: "Nilachal Hill, Guwahati",
    lat: 26.1665,
    lng: 91.7055,
    shaktiPeethaNo: 16,
    sacredPart: "Yoni (Sacred Womb)",
    deityForms: "Devi: Kamakhya · Bhairava: Umananda",
    bestSeason: "Oct — Apr (Ambubachi Mela in June)",
    annualFootfall: "~4M+ devotees/yr",
    summary:
      "One of the four Adi Mahapeethas of Bharat, perched above the Brahmaputra on Nilachal Hill in distinctive Assamese architecture.",
    story:
      "Revered as the heart of Tantric Shaktism, Kamakhya houses no anthropomorphic idol; instead, devotees worship a natural rock fissure bathed by an underground spring symbolizing the creative womb of the universe. Rebuilt by Koch king Nara Narayan in 1565 CE.",
    howToReach: {
      nearestAirport: "Lokpriya Gopinath Bordoloi Airport, Guwahati (~19 km)",
      nearestRail: "Kamakhya Junction (~4 km) / Guwahati Junction (~8 km)",
      roadLastMile:
        "Paved hill road ascends Nilachal Hill from Maligaon/Bharalumukh with temple shuttle buses.",
    },
    officialLinks: [
      {
        label: "Assam Tourism Official Portal",
        url: "https://tourism.assam.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Maa Kamakhya Devalaya",
        url: "https://maakamakhya.org/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_17_jayanti",
    name: "Jayanti (Nartiang Durga) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Meghalaya",
    districtOrRegion: "Nartiang, West Jaintia Hills",
    lat: 25.5731,
    lng: 92.2152,
    shaktiPeethaNo: 17,
    sacredPart: "Vama Jangha (Left Thigh)",
    deityForms: "Devi: Jayanti · Bhairava: Kramadishwar",
    bestSeason: "Oct — May",
    annualFootfall: "~90,000 visitors/yr",
    summary:
      "Ancient 600-year-old Shakti shrine in the Jaintia Hills established by Jaintia kings alongside massive prehistoric monoliths.",
    story:
      "Believed to mark Sati’s left thigh in the Jayanti region (honored both at Nartiang in Meghalaya and Kanaighat across the Surma plains), the Nartiang temple fuses Hindu Shakta liturgy with indigenous Khasi-Jaintia royal heritage.",
    howToReach: {
      nearestAirport: "Shillong (Umroi) Airport (~65 km) / Guwahati (~150 km)",
      nearestRail: "Guwahati Junction (~150 km)",
      roadLastMile: "NH-6 from Shillong via Jowai bypass to Nartiang village.",
    },
    officialLinks: [
      {
        label: "Meghalaya Tourism",
        url: "https://www.meghalayatourism.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_18_jugadya",
    name: "Jugadya (Bhutadhatri) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Khirgram (Purba Bardhaman)",
    lat: 23.4375,
    lng: 87.9892,
    shaktiPeethaNo: 18,
    sacredPart: "Dakshina Angushtha (Right Great Toe)",
    deityForms: "Devi: Jugadya · Bhairava: Kshirakhandak",
    bestSeason: "Oct — Mar (Baishakh Sankranti Mela)",
    annualFootfall: "~200,000 devotees/yr",
    summary:
      "Pond-submerged Shakti idol in Khirgram that rises for public darshan on auspicious annual tithis.",
    story:
      "Where Devi Sati’s right big toe fell, Maa Jugadya rests within the sacred Kshira Dighi waters for most of the year. The idol is ceremonially lifted during Baishakh Sankranti amidst massive rural fair celebrations.",
    howToReach: {
      nearestAirport: "Andal Airport (~75 km)",
      nearestRail: "Kaichar / Katwa / Barddhaman Junction (~32 km)",
      roadLastMile: "Katwa–Barddhaman state highway via Mangalkote to Khirgram.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_19_kalighat",
    name: "Kalighat Kali Temple",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Kolkata (Adi Ganga)",
    lat: 22.5204,
    lng: 88.3422,
    shaktiPeethaNo: 19,
    sacredPart: "Dakshina Padanguli (Toes of Right Foot)",
    deityForms: "Devi: Kalika · Bhairava: Nakuleshwar",
    bestSeason: "Oct — Mar (Kali Puja & Durga Puja)",
    annualFootfall: "~8M+ visitors/yr",
    summary:
      "One of Bharat’s premier urban Adi Peethas on the ancient Adi Ganga channel, deeply woven into Kolkata’s history.",
    story:
      "Devi Sati’s right toes fell along the Bhagirathi creek where sage Nakuleshwar worshipped the fierce black stone Dakshina Kali icon with a protruding golden tongue. The present navaratna temple was built in 1809 CE by the Sabarna Roy Choudhury family.",
    howToReach: {
      nearestAirport: "Netaji Subhas Chandra Bose International Airport, Kolkata (~24 km)",
      nearestRail: "Sealdah (~6 km) / Howrah (~8 km) / Kalighat Metro Station (500 m)",
      roadLastMile:
        "Direct access via Kolkata Metro Blue Line (Kalighat / Jatin Das Park) and city roads.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Kalighat Temple Committee",
        url: "https://kalighattemple.com/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_20_prayag",
    name: "Prayag Alopi Devi & Lalita Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Prayagraj (Triveni Sangam)",
    lat: 25.4397,
    lng: 81.8689,
    shaktiPeethaNo: 20,
    sacredPart: "Hasta Anguli (Fingers of Hand)",
    deityForms: "Devi: Lalita (Alopi Sankari) · Bhairava: Bhava",
    bestSeason: "Oct — Mar (Magh Mela & Kumbh)",
    annualFootfall: "~3M+ devotees/yr",
    summary:
      "Iconless cradle shrine near the Triveni Sangam where pilgrims worship the sacred swing (dol) of Devi Sati.",
    story:
      "At the confluence of Ganga, Yamuna, and mythical Saraswati, Sati’s fingers descended. Uniquely, the sanctum at Alopibagh holds a suspended wooden cradle covered in red cloth rather than a carved image, symbolizing the invisible (Alop) presence of Shakti.",
    howToReach: {
      nearestAirport: "Prayagraj Airport (IXD, ~15 km)",
      nearestRail: "Prayagraj Junction (~5 km) / Daraganj (~1 km)",
      roadLastMile: "Centrally located in Alopibagh near Sangam Road and GT Road (NH-19).",
    },
    officialLinks: [
      {
        label: "UP Tourism Official Portal",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_21_kireeteswari",
    name: "Kiriteswari (Vimala) Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Kiritkona, Murshidabad",
    lat: 24.2054,
    lng: 88.2191,
    shaktiPeethaNo: 21,
    sacredPart: "Kirit (Crown Jewel / Tiara)",
    deityForms: "Devi: Vimala · Bhairava: Samvarta",
    bestSeason: "Oct — Mar",
    annualFootfall: "~300,000 visitors/yr",
    summary:
      "Historic 19th-century temple complex marking the spot where Devi Sati’s crown (mukut) fell near the Bhagirathi River.",
    story:
      "Recognized in 2023 as Bharat’s Best Tourism Village heritage site, Kiriteswari stands on the western bank across from Murshidabad. Devotees revere a black stone relic of the fallen crown inside a quiet terracotta-styled courtyard.",
    howToReach: {
      nearestAirport: "Kolkata Airport (~210 km) / Andal (~155 km)",
      nearestRail: "Lalbagh Court Road (~6 km) / Murshidabad (~9 km)",
      roadLastMile:
        "Cross the Bhagirathi from Lalbagh/Hazarduari by ferry or drive via Sagardighi road.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_22_manibandh",
    name: "Manibandh (Gayatri & Chamunda) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Pushkar (Ajmer)",
    lat: 26.4899,
    lng: 74.5511,
    shaktiPeethaNo: 22,
    sacredPart: "Manibandh (Two Wrists / Bracelets)",
    deityForms: "Devi: Gayatri · Bhairava: Sarvananda",
    bestSeason: "Oct — Mar (Kartik Pushkar Fair)",
    annualFootfall: "~1M+ pilgrims/yr",
    summary:
      "Hilltop Gayatri & Savitri shrines overlooking Pushkar Sarovar in the Aravalli hills where Sati’s wrist ornaments fell.",
    story:
      "In the sacred basin of Brahma’s Pushkar Lake, the Manibandh Peetha commemorates Devi Sati’s wrists/bracelets. The Aravalli ridge temples (Savitri & Gayatri hills) offer sweeping sunrise views over the desert lake.",
    howToReach: {
      nearestAirport: "Kishangarh Airport, Ajmer (~40 km)",
      nearestRail: "Pushkar Terminus (~3 km) / Ajmer Junction (~15 km)",
      roadLastMile: "Pushkar bypass road and passenger ropeway directly up Ratnagiri Hill.",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism",
        url: "https://www.tourism.rajasthan.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_23_vishalakshi",
    name: "Vishalakshi Mata Mandir",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Mir Ghat, Varanasi",
    lat: 25.3106,
    lng: 83.0102,
    shaktiPeethaNo: 23,
    sacredPart: "Karnakundala (Earrings)",
    deityForms: "Devi: Vishalakshi · Bhairava: Kalabhairava",
    bestSeason: "Oct — Mar",
    annualFootfall: "~2M+ pilgrims/yr",
    summary:
      "Beloved South-Indian-styled Shakti shrine steps from Manikarnika Ghat and Kashi Vishwanath Corridor.",
    story:
      'Nestled in the ancient lanes near Mir Ghat above the Ganga, Vishalakshi ("the wide-eyed Goddess") marks where Sati’s earrings dropped. Revered alongside Kashi Vishwanath, it links northern Kashi pilgrimage traditions with Tamil Nattukottai Chettiar patronage.',
    howToReach: {
      nearestAirport: "Lal Bahadur Shastri International Airport, Varanasi (~25 km)",
      nearestRail: "Varanasi Junction (BSB, ~4.5 km)",
      roadLastMile:
        "Walkable through Kashi Vishwanath Corridor / Dashashwamedh–Mir Ghat heritage lanes.",
    },
    officialLinks: [
      {
        label: "UP Tourism Official Portal",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Kashi Vishwanath Corridor Trust",
        url: "https://www.shrikashivishwanath.org/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_24_kanyashram",
    name: "Bhagavathy Amman (Kanyashram)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Kanyakumari (Triveni Ocean Confluence)",
    lat: 8.078,
    lng: 77.551,
    shaktiPeethaNo: 24,
    sacredPart: "Pristha (Back)",
    deityForms: "Devi: Sarvani (Kanyakumari) · Bhairava: Nimish",
    bestSeason: "Oct — Mar",
    annualFootfall: "~3M visitors/yr",
    summary:
      "3,000-year-old coastal shrine at Bharat’s southernmost tip where three seas meet and Devi’s diamond nose-ring glows.",
    story:
      "Here Devi Kanyakumari performed tapasya to wed Lord Shiva and vanquished demon Banasura. Per Shakta tradition, Sati’s back fell at this ocean cape where the Bay of Bengal, Indian Ocean, and Arabian Sea converge.",
    howToReach: {
      nearestAirport: "Thiruvananthapuram International Airport (~90 km)",
      nearestRail: "Kanyakumari Railway Station (~1.5 km)",
      roadLastMile: "Terminal point of NH-44 (North-South Expressway) at Cape Comorin.",
    },
    officialLinks: [
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_25_kurukshetra",
    name: "Devikoop Bhadrakali Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Haryana",
    districtOrRegion: "Thanesar, Kurukshetra",
    lat: 29.9746,
    lng: 76.8371,
    shaktiPeethaNo: 25,
    sacredPart: "Dakshina Gulpha (Right Ankle)",
    deityForms: "Devi: Savitri / Bhadrakali · Bhairava: Sthanu",
    bestSeason: "Oct — Mar (Gita Jayanti & Navratri)",
    annualFootfall: "~800,000 devotees/yr",
    summary:
      "Sacred Haryana Shakti shrine where the Pandavas offered warhorses after the Mahabharata victory.",
    story:
      "Marking Sati’s right ankle beside Sthaneshwar Mahadev, Devikoop Bhadrakali is the sole Shakti Peetha in Haryana. Tradition recalls Krishna and Arjuna offering prayer here before battle, and devotees still offer clay and silver horses in thanksgiving.",
    howToReach: {
      nearestAirport: "Chandigarh Airport (~95 km)",
      nearestRail: "Kurukshetra Junction (~3.5 km)",
      roadLastMile: "Easily reached via NH-44 (GT Road) at Pipli–Thanesar.",
    },
    officialLinks: [
      {
        label: "Haryana Tourism",
        url: "https://haryanatourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_26_ambaji",
    name: "Arasuri Ambaji (Gabbar) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Banaskantha (Aravalli Foothills)",
    lat: 24.3314,
    lng: 72.8511,
    shaktiPeethaNo: 26,
    sacredPart: "Hridaya (Heart — Arasuri Tradition)",
    deityForms: "Devi: Ambaji (Shree Viso Yantra) · Bhairava: Batuk",
    bestSeason: "Sep — Mar (Bhadarvi Poonam)",
    annualFootfall: "~12M+ pilgrims/yr",
    summary:
      "Major western Adi Shakti Peetha where devotees worship the sacred Viso Yantra in gold rather than an idol.",
    story:
      "Nestled near the origin of the Saraswati River in northern Gujarat’s Aravalli hills, Ambaji’s sanctum enshrines a triangular Vishwa Yantra illuminated like a glowing goddess. Nearby Gabbar Hill marks the original flame site where millions walk during Bhadarvi Poonam.",
    howToReach: {
      nearestAirport: "Sardar Vallabhbhai Patel International Airport, Ahmedabad (~180 km)",
      nearestRail: "Abu Road Junction (~20 km)",
      roadLastMile: "Well-paved state highways from Palanpur, Mount Abu, and Mehsana.",
    },
    officialLinks: [
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Shri Arasuri Ambaji Mata Devasthan Trust",
        url: "https://ambajitemple.in/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_27_srishaila",
    name: "Bhramaramba Devi (Srisailam)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Andhra Pradesh",
    districtOrRegion: "Nallamala Forest, Nandyal",
    lat: 16.0733,
    lng: 78.8686,
    shaktiPeethaNo: 27,
    sacredPart: "Griva (Neck)",
    deityForms: "Devi: Bhramaramba · Bhairava: Mallikarjuna",
    bestSeason: "Oct — Mar (Maha Shivaratri)",
    annualFootfall: "~5M pilgrims/yr",
    summary:
      "Rare combined Jyotirlinga and Maha Shakti Peetha overlooking the Krishna River gorge in the Nallamala hills.",
    story:
      "Where Sati’s neck fell, Goddess Bhramaramba—who defeated demon Arunasura in the form of sacred bees—sits beside Mallikarjuna Swamy. The stone fortifications date back to Satavahana, Kakatiya, and Vijayanagara dynasties.",
    howToReach: {
      nearestAirport: "Rajiv Gandhi International Airport, Hyderabad (~215 km)",
      nearestRail: "Markapur Road (~85 km) / Kurnool (~180 km)",
      roadLastMile:
        "Scenic Nallamala tiger-reserve ghat highway (NH-765) from Hyderabad or Vijayawada.",
      permitOrYatraNote:
        "Forest checkpost night closure from 9 PM to 6 AM across Nallamala corridor.",
    },
    officialLinks: [
      {
        label: "Andhra Pradesh Tourism",
        url: "https://tourism.ap.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Srisailam Devasthanam",
        url: "https://www.srisailadevasthanam.org/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_28_kanchi",
    name: "Kamakshi Amman Mandir (Kanchi)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Kanchipuram",
    lat: 12.8406,
    lng: 79.7032,
    shaktiPeethaNo: 28,
    sacredPart: "Kankala (Skeleton / Waist)",
    deityForms: "Devi: Kamakshi · Bhairava: Ekambaranath / Ruru",
    bestSeason: "Oct — Mar",
    annualFootfall: "~3M+ visitors/yr",
    summary:
      "Monumental Pallava–Chola Shakta complex forming the southern axis of Kamakoti Peetham and Sri Vidya worship.",
    story:
      "In the temple city of Kanchipuram, Devi Kamakshi sits gracefully in padmasana holding sugarcane bow and lotus arrows before the Adi Shankara-consecrated Sri Chakra. Tradition links Kanchi to the Kankala Peetha and the founding seat of Kanchi Kamakoti.",
    howToReach: {
      nearestAirport: "Chennai International Airport (~65 km)",
      nearestRail: "Kanchipuram Railway Station (~2 km)",
      roadLastMile: "Direct 6-lane Chennai–Bengaluru Expressway (NH-48) access.",
    },
    officialLinks: [
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_29_kalmadhav",
    name: "Kalmadhav (Kalmash) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Amarkantak Plateau (Maikal Hills)",
    lat: 22.6749,
    lng: 81.7586,
    shaktiPeethaNo: 29,
    sacredPart: "Vama Nitamba (Left Hip)",
    deityForms: "Devi: Kali · Bhairava: Asitanga",
    bestSeason: "Oct — Mar",
    annualFootfall: "~120,000 pilgrims/yr",
    summary: "Forested Maikal plateau shrine near the sacred source of the Narmada River.",
    story:
      "Located amidst sal forests at 1,048 m in the Amarkantak hills, Kalmadhav marks the descent of Sati’s left hip. Ancient Kalachuri stonework surrounds the quiet forest sanctuary.",
    howToReach: {
      nearestAirport: "Jabalpur Airport (~230 km) / Bilaspur (~120 km)",
      nearestRail: "Pendra Road Railway Station (~42 km)",
      roadLastMile: "NH-45 hill road climbing from Pendra or Anuppur into Amarkantak.",
    },
    officialLinks: [
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_30_shona",
    name: "Shona (Narmada Udgam) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Amarkantak (Sonmuda)",
    lat: 22.671,
    lng: 81.752,
    shaktiPeethaNo: 30,
    sacredPart: "Dakshina Nitamba (Right Hip)",
    deityForms: "Devi: Narmada (Shona) · Bhairava: Bhadrasen",
    bestSeason: "Oct — Mar (Narmada Jayanti)",
    annualFootfall: "~600,000 visitors/yr",
    summary:
      "Sacred origin tank of the Narmada and Son rivers, revered as the Shona Shakti Peetha.",
    story:
      "Within walking distance of the Narmada Kund and Sonmuda valley cliff, this Peetha honors Sati’s right hip through Devi Narmada—one of Bharat’s seven holiest rivers.",
    howToReach: {
      nearestAirport: "Bilaspur Airport (~120 km)",
      nearestRail: "Pendra Road (~42 km)",
      roadLastMile: "Paved plateau roads connect Narmada Kund and Sonmuda viewpoint.",
    },
    officialLinks: [
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_31_ramgiri",
    name: "Ramgiri (Maihar Sharda) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Trikuta Hill, Maihar (Vindhyas)",
    lat: 24.2636,
    lng: 80.7458,
    shaktiPeethaNo: 31,
    sacredPart: "Dakshina Stana (Right Breast) / Necklace",
    deityForms: "Devi: Shivani / Sharda · Bhairava: Chanda",
    bestSeason: "Oct — Mar (Navratri)",
    annualFootfall: "~4M devotees/yr",
    summary:
      "Hilltop Vindhya temple reached by 1,063 steps or ropeway, famous for classical music maestro Baba Allauddin Khan’s Maihar Gharana.",
    story:
      "Perched atop Trikuta Hill along the Ramgiri–Chitrakoot Vindhya belt, Maa Sharda is revered as a Shakti Peetha where legendary warriors Alha and Udal are still believed to offer the first morning flowers.",
    howToReach: {
      nearestAirport: "Khajuraho Airport (~125 km) / Jabalpur (~155 km)",
      nearestRail: "Maihar Railway Station (~5 km)",
      roadLastMile:
        "Direct NH-30 highway access; passenger ropeway or 1,063 stone steps to summit.",
    },
    officialLinks: [
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Maihar Sharda Devi Prabandh Samiti",
        url: "https://maihartemple.com/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_32_vrindavan",
    name: "Katyayani Peetha (Vrindavan)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Radhabagh, Vrindavan",
    lat: 27.5819,
    lng: 77.6989,
    shaktiPeethaNo: 32,
    sacredPart: "Kesha Pasha (Ringlets of Hair / Chudamani)",
    deityForms: "Devi: Uma (Katyayani) · Bhairava: Bhutesh",
    bestSeason: "Oct — Mar",
    annualFootfall: "~2M visitors/yr",
    summary:
      "Renowned Braj Bhoomi Shakti shrine where the Gopis observed the Katyayani Vrata to win Krishna’s grace.",
    story:
      "In sacred Vrindavan near the Yamuna banks, Sati’s tresses descended. Uniting Vaishnava bhakti and Shakta tradition, the temple commemorates the Srimad Bhagavatam episode of young Gopis worshipping Maa Katyayani at dawn.",
    howToReach: {
      nearestAirport: "Agra Airport (~75 km) / Delhi IGI (~160 km)",
      nearestRail: "Mathura Junction (~12 km)",
      roadLastMile: "Yamuna Expressway & NH-19 to Vrindavan Parikrama Marg.",
    },
    officialLinks: [
      {
        label: "UP Tourism Official Portal",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_33_shuchi",
    name: "Thanumalayan (Shuchi) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Suchindram (Kanyakumari District)",
    lat: 8.1558,
    lng: 77.4651,
    shaktiPeethaNo: 33,
    sacredPart: "Urdhva Danta (Upper Teeth)",
    deityForms: "Devi: Narayani · Bhairava: Samhara",
    bestSeason: "Oct — Mar",
    annualFootfall: "~650,000 visitors/yr",
    summary:
      "17th-century Nayaka-era granite complex famed for musical pillars, an 18-ft Hanuman, and Narayani Shakti worship.",
    story:
      "Where Sati’s upper teeth fell, Indra was purified of sage Gautama’s curse (giving Suchindram its name). The temple uniquely celebrates the Hindu Trimurti—Shiva, Vishnu, and Brahma—alongside Devi Narayani.",
    howToReach: {
      nearestAirport: "Thiruvananthapuram Airport (~75 km)",
      nearestRail: "Nagercoil Junction (~6 km)",
      roadLastMile: "On NH-66 between Nagercoil and Kanyakumari.",
    },
    officialLinks: [
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_34_guhyeshwari",
    name: "Guhyeshwari (Guhyakali) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Nepal",
    stateName: "Bagmati Province",
    districtOrRegion: "Kathmandu (Bagmati River)",
    lat: 27.7107,
    lng: 85.3539,
    shaktiPeethaNo: 34,
    sacredPart: "Janu (Both Knees)",
    deityForms: "Devi: Mahashira · Bhairava: Kapali",
    bestSeason: "Oct — May (Dashain & Navratri)",
    annualFootfall: "~1.2M pilgrims/yr",
    summary:
      "UNESCO-listed pagoda-style Tantric Shakti Peetha beside Pashupatinath on the Bagmati River.",
    story:
      "Just 1 km east of Pashupatinath Temple, Guhyeshwari marks the spot where Sati’s knees fell. Worshipped inside a silver-plated subterranean lotus-and-water-spring kalasha, it is revered in both Hindu Shakta and Newar Vajrayana Buddhism.",
    howToReach: {
      nearestAirport: "Tribhuvan International Airport, Kathmandu (~4 km)",
      nearestRail: "Raxaul / Jaynagar Railhead + overland/flight to Kathmandu",
      roadLastMile: "Direct city road access inside the Pashupatinath heritage complex.",
    },
    officialLinks: [
      {
        label: "Nepal Tourism Board",
        url: "https://ntb.gov.np/",
        kind: "govt_tourism",
      },
      {
        label: "Pashupati Area Development Trust",
        url: "https://pashupati.org.np/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_35_karatoyatat",
    name: "Karatoyatat (Bhabanipur) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bangladesh",
    stateName: "Rajshahi Division",
    districtOrRegion: "Sherpur, Bogura",
    lat: 24.6425,
    lng: 89.3833,
    shaktiPeethaNo: 35,
    sacredPart: "Vama Talpa (Left Anklet / Bedding)",
    deityForms: "Devi: Aparna · Bhairava: Vaman",
    bestSeason: "Nov — Mar (Ram Navami Mela)",
    annualFootfall: "~200,000 devotees/yr",
    summary:
      "Walled tank-and-temple complex along the ancient Karatoya River celebrated across northern Bengal.",
    story:
      "At Bhabanipur beside the historic Karatoya stream, Sati’s left anklet fell. The Rani Bhabani-patronized complex preserves multiple Shiva shrines, Shankhari Pokhari, and sacred rituals honoring Devi Aparna.",
    howToReach: {
      nearestAirport: "Saidpur Airport (~125 km) / Dhaka (~195 km)",
      nearestRail: "Bogura / Santahar Railway Station (~32 km)",
      roadLastMile: "Dhaka–Bogura Highway (N-5) to Sherpur, then 15 km west to Bhabanipur.",
      permitOrYatraNote: "Bangladesh visa required for international travelers.",
    },
    officialLinks: [
      {
        label: "Bangladesh Tourism Board",
        url: "https://tourismboard.gov.bd/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_36_sriparvat",
    name: "Sri Parvat (Mahalakshmi) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Ladakh",
    districtOrRegion: "Leh–Zanskar / Kargil Ridge",
    lat: 34.1526,
    lng: 77.5771,
    shaktiPeethaNo: 36,
    sacredPart: "Dakshina Gulpha (Right Anklet)",
    deityForms: "Devi: Sri Sundari · Bhairava: Sundarananda",
    bestSeason: "May — Sep",
    annualFootfall: "High-altitude heritage route",
    summary:
      "Trans-Himalayan Shakti tradition linking Sri Parvat in the Ladakh mountains with Devi Sri Sundari.",
    story:
      "Some Puranic recensions locate the Sri Parvat Peetha—where Sati’s right anklet descended—along the high Indus/Ladakh ranges, while southern traditions associate it with Srisailam. Its mountain shrine symbolizes cosmic stillness across the northern frontier.",
    howToReach: {
      nearestAirport: "Kushok Bakula Rimpochee Airport, Leh (~4 km)",
      nearestRail: "Udhampur / Jammu Tawi Railhead (via Srinagar or Manali highway)",
      roadLastMile: "Leh–Srinagar (NH-1) and Leh–Manali (NH-3) alpine corridors.",
      permitOrYatraNote: "Inner Line Permit required for protected border valleys around Leh.",
    },
    officialLinks: [
      {
        label: "Ladakh Tourism Official Portal",
        url: "https://ladakh.nic.in/tourism/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_37_vibhash",
    name: "Bargabhima (Vibhash) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Tamluk (Purba Medinipur)",
    lat: 22.2943,
    lng: 87.9212,
    shaktiPeethaNo: 37,
    sacredPart: "Vama Gulpha (Left Ankle)",
    deityForms: "Devi: Kapalini (Bhimarupa) · Bhairava: Sarvananda",
    bestSeason: "Oct — Mar",
    annualFootfall: "~450,000 visitors/yr",
    summary:
      "Over 1,150-year-old Kalinga–Bengal fusion temple in the ancient maritime port of Tamralipta (Tamluk).",
    story:
      "Sitting near the Rupnarayan River in ancient Tamralipta—where Fa-Hien and Xuanzang once embarked—Bargabhima Temple marks where Sati’s left ankle fell. The black stone Ugratara–Kali image reflects both Shakta and medieval maritime heritage.",
    howToReach: {
      nearestAirport: "Kolkata International Airport (~95 km)",
      nearestRail: "Tamluk Railway Station (~2.5 km)",
      roadLastMile: "NH-16 to Mecheda, then NH-116 south to Tamluk.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_38_prabhas",
    name: "Prabhas (Chandrabhaga) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Prabhas Patan, Somnath",
    lat: 20.888,
    lng: 70.4012,
    shaktiPeethaNo: 38,
    sacredPart: "Udara (Stomach)",
    deityForms: "Devi: Chandrabhaga · Bhairava: Vakratunda",
    bestSeason: "Oct — Mar",
    annualFootfall: "~6M+ pilgrims/yr",
    summary:
      "Arabian Sea coastal Peetha adjacent to Somnath Jyotirlinga where Devi Chandrabhaga is venerated.",
    story:
      "At Prabhas Kshetra—where Chandra regained his luster and Sri Krishna concluded his earthly journey—Devi Sati’s stomach landed. Worshipped at the Devi shrine within Somnath’s coastal precinct, it unites the first Jyotirlinga with Shakta devotion.",
    howToReach: {
      nearestAirport: "Diu Airport (~85 km) / Rajkot Hirasar (~195 km)",
      nearestRail: "Veraval Junction (~6 km) / Somnath Station (~1 km)",
      roadLastMile: "Direct NH-51 coastal highway from Junagadh and Diu.",
    },
    officialLinks: [
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Shree Somnath Trust",
        url: "https://somnath.org/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_39_bhairavparvat",
    name: "Harsiddhi Mata (Bhairavparvat) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Ujjain (Shipra River)",
    lat: 23.1828,
    lng: 75.7647,
    shaktiPeethaNo: 39,
    sacredPart: "Urdhva Oshtha (Upper Lip) / Elbow",
    deityForms: "Devi: Avanti (Harsiddhi) · Bhairava: Lambakarna",
    bestSeason: "Oct — Mar (Navratri)",
    annualFootfall: "~5M+ devotees/yr",
    summary:
      "Twin towering Maratha-era Deepastambhas (oil-lamp pillars) illuminate this royal Ujjain shrine near Mahakaleshwar.",
    story:
      "Revered as the guardian deity of legendary King Vikramaditya of Avanti, Harsiddhi Mata marks the fall of Sati’s elbow/upper lip along the Shipra River. Every evening during Navratri, over 1,000 brass oil lamps blaze simultaneously across two 51-foot stone pillars.",
    howToReach: {
      nearestAirport: "Devi Ahilya Bai Holkar Airport, Indore (~55 km)",
      nearestRail: "Ujjain Junction (~2 km)",
      roadLastMile: "Walking distance from Mahakaleshwar Temple corridor and Ram Ghat.",
    },
    officialLinks: [
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_40_janasthana",
    name: "Janasthana (Saptashrungi / Bhramari)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Vani, Nashik (Sahyadris)",
    lat: 20.3886,
    lng: 73.9036,
    shaktiPeethaNo: 40,
    sacredPart: "Chibuka (Chin)",
    deityForms: "Devi: Bhramari (Saptashrungi) · Bhairava: Vikritaksha",
    bestSeason: "Oct — Mar (Chaitra Navratri)",
    annualFootfall: "~3M+ devotees/yr",
    summary:
      "Seven-peaked Sahyadri cliff sanctuary housing a 10-foot vermilion self-manifested Devi carving overlooking the Deccan.",
    story:
      "In the ancient Janasthana forest of the Ramayana, Sati’s chin fell among seven steep basalt peaks. Pilgrims climb 472 steps or ride the funicular trolley to behold the towering rock-cut eighteen-armed Goddess.",
    howToReach: {
      nearestAirport: "Nashik (Ozar) Airport (~65 km)",
      nearestRail: "Nashik Road Railway Station (~68 km)",
      roadLastMile:
        "Paved ghat highway from Nashik via Vani + mountain funicular ropeway to shrine.",
    },
    officialLinks: [
      {
        label: "Maharashtra Tourism (MTDC)",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Saptashrungi Nivasini Devi Trust",
        url: "https://saptashrungidevi.com/",
        kind: "temple_trust",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_41_sarvashaila",
    name: "Sarvashaila (Godavari Teera) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Andhra Pradesh",
    districtOrRegion: "Kotilingeshwara Ghat, Rajamahendravaram",
    lat: 17.0052,
    lng: 81.7717,
    shaktiPeethaNo: 41,
    sacredPart: "Vama Ganda (Left Cheek)",
    deityForms: "Devi: Rakini / Vishweshwari · Bhairava: Vatsanabha",
    bestSeason: "Nov — Feb (Godavari Pushkaralu)",
    annualFootfall: "~500,000 visitors/yr",
    summary:
      "Historic riverfront shrine on the broad Akhanda Godavari banks celebrated in coastal Andhra.",
    story:
      "Marking Sati’s left cheek along the sacred Godavari riverfront, Sarvashaila unites Shakta worship with the ancient Kotilingeshwara ghat tradition of Rajamahendravaram.",
    howToReach: {
      nearestAirport: "Rajahmundry Airport (~18 km)",
      nearestRail: "Rajahmundry Railway Station (~3 km)",
      roadLastMile: "On NH-16 right alongside Godavari Pushkar Ghat in central Rajahmundry.",
    },
    officialLinks: [
      {
        label: "Andhra Pradesh Tourism",
        url: "https://tourism.ap.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_42_mithila",
    name: "Mithila (Uma Devi) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Nepal",
    stateName: "Madhesh Province",
    districtOrRegion: "Janakpur (Bihar–Nepal Border)",
    lat: 26.7304,
    lng: 85.9254,
    shaktiPeethaNo: 42,
    sacredPart: "Vama Skandha (Left Shoulder)",
    deityForms: "Devi: Uma (Mahadevi) · Bhairava: Mahodar",
    bestSeason: "Oct — Mar (Vivah Panchami & Ram Navami)",
    annualFootfall: "~1M+ pilgrims/yr",
    summary:
      "Heartland of ancient Mithila culture near the Janaki Mandir and Uchhaith Bhagawati border shrine.",
    story:
      "Where Devi Sati’s left shoulder fell in Mithila—birthplace of Goddess Sita and home of philosopher-king Janaka—devotees honor Uma Mahadevi across the historic Janakpur–Madhubani sacred belt.",
    howToReach: {
      nearestAirport: "Janakpur Airport (~5 km) / Darbhanga Airport, Bihar (~75 km)",
      nearestRail: "Jaynagar–Janakpur Broad-Gauge International Railhead (~1 km)",
      roadLastMile: "Cross-border highway via Bhitthamore (Sitamarhi) or Jaynagar (Madhubani).",
    },
    officialLinks: [
      {
        label: "Nepal Tourism Board",
        url: "https://ntb.gov.np/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_43_ratnavali",
    name: "Ratnavali (Anandamayi) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Khanakul, Hooghly (Ratnakar River)",
    lat: 22.7112,
    lng: 87.8453,
    shaktiPeethaNo: 43,
    sacredPart: "Dakshina Skandha (Right Shoulder)",
    deityForms: "Devi: Kumari · Bhairava: Shiva",
    bestSeason: "Oct — Mar",
    annualFootfall: "~140,000 devotees/yr",
    summary:
      "Quiet Rarh river shrine along the Kana River in Hooghly honoring Devi Kumari on the banks of old Ratnakar.",
    story:
      "Identified with the Ratnavali Peetha where Sati’s right shoulder fell, the shrine at Krishnanagar–Khanakul preserves serene terracotta heritage beside the riverine plains of Hooghly.",
    howToReach: {
      nearestAirport: "Kolkata International Airport (~85 km)",
      nearestRail: "Arambagh (~14 km) / Tarakeswar Railway Station (~26 km)",
      roadLastMile: "Accessible via Tarakeswar–Arambagh–Khanakul district road.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_44_virata",
    name: "Virata (Ambika) Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Bairat (Viratnagar, Jaipur–Alwar)",
    lat: 27.448,
    lng: 76.1912,
    shaktiPeethaNo: 44,
    sacredPart: "Vama Padanguli (Toes of Left Foot)",
    deityForms: "Devi: Ambika · Bhairava: Amritaksha",
    bestSeason: "Oct — Mar",
    annualFootfall: "~250,000 visitors/yr",
    summary:
      "Aravalli valley heritage hub preserving Mauryan rock edicts, Mahabharata Pandava refuge lore, and Ambika Shakti worship.",
    story:
      "Famous as King Virata’s capital where the Pandavas spent their final year in exile, Bairat also holds the Virata Shakti Peetha marking Sati’s left toes. Ashokan edicts and Buddhist stupa ruins sit minutes away.",
    howToReach: {
      nearestAirport: "Jaipur International Airport (~95 km)",
      nearestRail: "Alwar Junction (~60 km) / Dausa (~70 km)",
      roadLastMile: "NH-48 (Delhi–Jaipur Expressway) exit at Shahpura toward Viratnagar.",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism",
        url: "https://www.tourism.rajasthan.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_45_nalhati",
    name: "Nalateswari (Nalahati) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Nalhati, Birbhum",
    lat: 24.2947,
    lng: 87.8266,
    shaktiPeethaNo: 45,
    sacredPart: "Nala (Vocal Pipe / Throat Canal)",
    deityForms: "Devi: Kalika (Nalateswari) · Bhairava: Yogesh",
    bestSeason: "Oct — Mar",
    annualFootfall: "~300,000 devotees/yr",
    summary:
      "Hillock shrine amidst sacred Kamdev-tilak rocks in Birbhum where a natural stone aperture stays perpetually moist.",
    story:
      "Per Tantra Chudamani, Sati’s windpipe (Nala) fell on this rocky Birbhum hillock. Devotees marvel at the rock relic inside the sanctum whose cleft never dries regardless of season.",
    howToReach: {
      nearestAirport: "Andal Airport (~120 km)",
      nearestRail: "Nalhati Junction (~2 km)",
      roadLastMile: "Direct access from NH-14 (Panagarh–Moregram highway).",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_46_bakreshwar",
    name: "Bakreshwar (Mahishamardini) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Bakreshwar, Birbhum (Hot Springs)",
    lat: 23.8806,
    lng: 87.3728,
    shaktiPeethaNo: 46,
    sacredPart: "Bhrumadhya (Space Between Eyebrows / Manas)",
    deityForms: "Devi: Mahishamardini · Bhairava: Vakranath",
    bestSeason: "Nov — Mar (Shivaratri Fair)",
    annualFootfall: "~700,000 visitors/yr",
    summary:
      "Geothermal hot-spring temple complex where eight therapeutic sulfur springs surround Vakranath Shiva and Mahishamardini.",
    story:
      "Where Sati’s third-eye brow center fell, sage Ashtavakra performed severe penance, lending the town its name (Vakra–Ishwar). Pilgrims bathe in the Agni, Brahma, and Surya thermal kunds before darshan.",
    howToReach: {
      nearestAirport: "Kazi Nazrul Islam Airport, Andal (~55 km)",
      nearestRail: "Suri (~24 km) / Dubrajpur (~15 km)",
      roadLastMile: "Connected via NH-14 and Suri–Dubrajpur state highway.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_47_jessoreswari",
    name: "Jessoreswari Kali Shakti Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bangladesh",
    stateName: "Khulna Division",
    districtOrRegion: "Ishwaripur, Satkhira (Sundarbans Edge)",
    lat: 22.3136,
    lng: 89.0933,
    shaktiPeethaNo: 47,
    sacredPart: "Pani-Padma (Palms & Soles)",
    deityForms: "Devi: Jashoreshwari · Bhairava: Chanda",
    bestSeason: "Nov — Mar",
    annualFootfall: "~180,000 devotees/yr",
    summary:
      "16th-century Sundarbans-fringe shrine built by Raja Pratapaditya housing a unique black stone head-and-palms murti.",
    story:
      "Marking where Sati’s palms fell in the mangrove delta, Jessoreswari was discovered in dense forest by a courtier of Maharaja Pratapaditya of Jessore around the late 1500s. Its distinctive sanctum and brick natmandir echo late-medieval Bengal architecture.",
    howToReach: {
      nearestAirport: "Jashore Airport (~105 km)",
      nearestRail: "Khulna Railway Station (~95 km)",
      roadLastMile: "Khulna–Satkhira–Shyamnagar delta highway to Ishwaripur.",
      permitOrYatraNote: "Bangladesh visa required for international travelers.",
    },
    officialLinks: [
      {
        label: "Bangladesh Tourism Board",
        url: "https://tourismboard.gov.bd/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_48_attahas",
    name: "Attahas (Fullara Devi) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Labhpur, Birbhum",
    lat: 23.8165,
    lng: 87.8075,
    shaktiPeethaNo: 48,
    sacredPart: "Adharoshtha (Lower Lip)",
    deityForms: "Devi: Fullara · Bhairava: Vishwesh",
    bestSeason: "Oct — Mar (Magh Purnima)",
    annualFootfall: "~350,000 devotees/yr",
    summary:
      "Birbhum Shakti shrine beside a vast sacred lotus pond celebrating Maa Fullara and Hanuman’s lotus legend.",
    story:
      "Where Sati’s lower lip descended, Maa Fullara is worshipped as a large 18-foot-circumference rock symbol rather than an anthropomorphic idol. Legend links the nearby lake to blue lotuses gathered by Lord Rama during Akal Bodhon Durga Puja.",
    howToReach: {
      nearestAirport: "Andal Airport (~75 km)",
      nearestRail: "Labhpur / Ahmadpur (~16 km) / Bolpur (~32 km)",
      roadLastMile: "State highway east from Ahmadpur/Suri to Labhpur.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_49_nandikeshwari",
    name: "Nandikeshwari (Nandipur) Peetha",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Sainthia, Birbhum",
    lat: 23.9461,
    lng: 87.6852,
    shaktiPeethaNo: 49,
    sacredPart: "Kanthahara (Necklace)",
    deityForms: "Devi: Nandini · Bhairava: Nandikeshwar",
    bestSeason: "Oct — Mar",
    annualFootfall: "~250,000 visitors/yr",
    summary:
      "Shaded banyan-tree shrine in Sainthia where a crimson stone tortoise rock represents Devi Nandini.",
    story:
      "Right beside the railway lines in Birbhum’s Sainthia, Sati’s necklace fell beneath an ancient banyan canopy. Devotees tie red votive threads around the sacred tree and offer prayers to the turtle-backed stone shila.",
    howToReach: {
      nearestAirport: "Andal Airport (~75 km)",
      nearestRail: "Sainthia Junction (500 m walk)",
      roadLastMile: "Connected directly via Suri–Sainthia–Rampurhat corridor.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_50_kankalitala",
    name: "Kankalitala (Kanchi / Devagarbha)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Bolpur–Santiniketan, Birbhum",
    lat: 23.6967,
    lng: 87.7524,
    shaktiPeethaNo: 50,
    sacredPart: "Kankala (Pelvis / Waist Bones)",
    deityForms: "Devi: Devagarbha · Bhairava: Ruru",
    bestSeason: "Oct — Mar (Poush Mela in Dec)",
    annualFootfall: "~600,000 visitors/yr",
    summary:
      "Peaceful Kopai River shrine 9 km from Tagore’s Santiniketan where no idol exists—only a sacred framed painting and pond.",
    story:
      "Marking the fall of Sati’s pelvis along the Kopai River, Kankalitala holds a serene brick sanctum facing a deep lotus kund where the sacred bones are believed to rest underwater.",
    howToReach: {
      nearestAirport: "Andal Airport (~65 km)",
      nearestRail: "Bolpur Santiniketan Railway Station (~9 km)",
      roadLastMile: "Smooth tree-lined road east from Santiniketan across the Kopai River.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sp_51_lankapuri",
    name: "Lankapuri (Shankari / Nagapooshani)",
    category: "shakti_peetha",
    circuitTag: "51 Shakti Peethas",
    country: "Sri Lanka",
    stateName: "Northern / Eastern Coast",
    districtOrRegion: "Nainativu (Jaffna) & Trincomalee",
    lat: 9.6122,
    lng: 79.7697,
    shaktiPeethaNo: 51,
    sacredPart: "Nupur (Anklets)",
    deityForms: "Devi: Indrakshi (Nagapooshani) · Bhairava: Rakshaseshwar",
    bestSeason: "Jan — Sep (Aadi Pooram & Navratri)",
    annualFootfall: "~300,000 pilgrims/yr",
    summary:
      "Island ocean Shakti shrine off the Jaffna peninsula honoring the ancient Sri Lankan Indrakshi / Shankari Peetha.",
    story:
      "Celebrating the Lankapuri Shakti Peetha where Sati’s anklets fell, Nagapooshani Amman on Nainativu island (alongside Trincomalee’s Shankari Peetha tradition) traces roots to Ravana’s devotion and Chola–Jaffna royal patronage.",
    howToReach: {
      nearestAirport: "Jaffna International Airport (~45 km) / Colombo (~390 km)",
      nearestRail: "Jaffna Railway Station (~38 km to Kurikadduwan jetty)",
      roadLastMile:
        "Drive to Kurikadduwan Jetty on Punkudutivu island, followed by a 20-minute ferry to Nainativu.",
      permitOrYatraNote: "Sri Lanka ETA / tourist visa required for international visitors.",
    },
    officialLinks: [
      {
        label: "Sri Lanka Tourism Official Portal",
        url: "https://www.srilanka.travel/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India (Ministry of Tourism)",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_01_somnath",
    name: "Somnath Jyotirlinga Temple",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Prabhas Patan, Gir Somnath",
    lat: 20.888,
    lng: 70.4014,
    jyotirlingaNo: 1,
    stotramVerse: "सौराष्ट्रे सोमनाथं च (Saurāṣṭre Somanāthaṁ ca)",
    deityForms: "Shiva: Someshwara (Lord of the Moon)",
    bestSeason: "Oct — Mar (Maha Shivaratri & Kartik Purnima)",
    annualFootfall: "~9.5M pilgrims/yr",
    summary:
      "The Adya (first) Jyotirlinga in the Dwadasha Jyotirlinga Stotram, standing directly on the Arabian Sea shore at Prabhas Patan.",
    story:
      "Invoked first in Adi Shankaracharya’s Dwadasha Jyotirlinga Stotram (“Saurashtre Somanaatham cha”), Soma (the Moon God) performed severe tapasya at Prabhas Kshetra until Lord Shiva restored his radiance. Reconstructed in classic Chaulukya stone in 1951 under Sardar Vallabhbhai Patel.",
    howToReach: {
      nearestAirport: "Diu Airport (~85 km) / Rajkot Hirasar (~195 km)",
      nearestRail: "Veraval Junction (~6 km) / Somnath Railway Station (~1 km)",
      roadLastMile: "NH-51 coastal highway straight to Somnath Promenade.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Shree Somnath Trust (Darshan & Aarti)",
        url: "https://somnath.org/",
        kind: "temple_trust",
      },
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_02_mallikarjuna",
    name: "Mallikarjuna Jyotirlinga (Srisailam)",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Andhra Pradesh",
    districtOrRegion: "Nallamala Hills, Nandyal",
    lat: 16.0736,
    lng: 78.8689,
    jyotirlingaNo: 2,
    stotramVerse: "श्रीशैले मल्लिकार्जुनम् (Śrīśaile Mallikārjunam)",
    deityForms: "Shiva: Mallikarjuna · Shakti: Bhramaramba",
    bestSeason: "Oct — Mar",
    annualFootfall: "~5M pilgrims/yr",
    summary:
      "Known as Dakshina Kailash, Srisailam is the 2nd Stotram Jyotirlinga and unites both a Jyotirlinga and a Maha Shakti Peetha inside one fort.",
    story:
      "Celebrated second in the Stotram (“Shrishaile Mallikarjunam”), Shiva and Parvati descended to Krauncha hill to console Kartikeya and stayed as Mallikarjuna and Bhramaramba. Inscriptions preserve patronage from Ikshvakus, Chalukyas, Kakatiyas, and Chhatrapati Shivaji Maharaj.",
    howToReach: {
      nearestAirport: "Hyderabad RGIA (~215 km)",
      nearestRail: "Markapur Road (~85 km) / Kurnool City (~180 km)",
      roadLastMile: "NH-765 through Amrabad–Nallamala Tiger Reserve ghat road.",
      permitOrYatraNote: "Tiger reserve ghat road closes 9 PM – 6 AM daily.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Srisailam Devasthanam Online Seva",
        url: "https://www.srisailadevasthanam.org/",
        kind: "temple_trust",
      },
      {
        label: "Andhra Pradesh Tourism",
        url: "https://tourism.ap.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_03_mahakaleshwar",
    name: "Mahakaleshwar Jyotirlinga (Ujjain)",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Ujjain (Shipra River)",
    lat: 23.1829,
    lng: 75.7682,
    jyotirlingaNo: 3,
    stotramVerse: "उज्जयिन्यां महाकालं (Ujjayinyāṁ Mahākālaṁ)",
    deityForms: "Shiva: Mahakala (Dakshinamurti)",
    bestSeason: "Oct — Mar (Shravan & Simhastha Kumbh)",
    annualFootfall: "~30M+ devotees/yr",
    summary:
      "Bharat’s 3rd Stotram Jyotirlinga and sole south-facing (Dakshinamurti) Jyotirlinga, renowned for pre-dawn Bhasma Aarti and Mahakal Lok.",
    story:
      "Chanted third in the Stotram (“Ujjayinyam Mahakalam”), Lord Shiva manifested in ancient Avantika—Bharat’s classical prime meridian—as Mahakala (Lord of Time) to defeat demon Dushana and grant liberation to devotees.",
    howToReach: {
      nearestAirport: "Indore Airport (IDR, ~55 km)",
      nearestRail: "Ujjain Junction (~2 km)",
      roadLastMile: "Four-lane Indore–Ujjain highway directly to Mahakal Lok.",
      permitOrYatraNote: "Advance online booking required for Bhasma Aarti.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Shri Mahakaleshwar Temple Trust",
        url: "https://shrimahakaleshwar.com/",
        kind: "temple_trust",
      },
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_04_omkareshwar",
    name: "Omkareshwar & Mamleshwar Jyotirlinga",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Mandhata Island, Khandwa (Narmada River)",
    lat: 22.2455,
    lng: 76.1512,
    jyotirlingaNo: 4,
    stotramVerse: "ओङ्कारममलेश्वरम् (Oṅkāram Amaleśvaram)",
    deityForms: "Shiva: Omkareshwar & Amaleshwar (Mamleshwar)",
    bestSeason: "Oct — Mar",
    annualFootfall: "~3.5M pilgrims/yr",
    summary:
      "4th Stotram Jyotirlinga on Mandhata island shaped naturally like the sacred Om (ॐ) where Narmada and Kaveri streams meet.",
    story:
      "Recited fourth in the Stotram (“Omkaretvam Amaleshwaram”), Shiva manifested at Mandhata in two halves—Omkareshwar on the river island and Amaleshwar (Mamleshwar) on the southern bank. Adi Shankara met his guru Govindapada in a cave directly below this shrine.",
    howToReach: {
      nearestAirport: "Indore Airport (~82 km)",
      nearestRail: "Omkareshwar Road (~12 km) / Khandwa Junction (~72 km)",
      roadLastMile:
        "Highway from Indore via Barwaha; pedestrian suspension bridge & boats to island.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Shri Omkareshwar Temple Trust",
        url: "https://shriomkareshwar.org/",
        kind: "temple_trust",
      },
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_05_parli_vaijnath",
    name: "Parli Vaijnath Jyotirlinga",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Parli, Beed (Meru / Naga-Narayan Hill)",
    lat: 18.8481,
    lng: 76.5214,
    jyotirlingaNo: 5,
    stotramVerse: "परल्यां वैद्यनाथं च (Paralyāṁ Vaidyanāthaṁ ca)",
    deityForms: "Shiva: Vaijnath (Vaidyanatha, Lord of Healing)",
    bestSeason: "Oct — Mar (Maha Shivaratri & Shravan)",
    annualFootfall: "~3M pilgrims/yr",
    summary:
      "Explicitly named 5th in the Dwadasha Jyotirlinga Stotram (“Paralyaam Vaidyanaatham cha”), perched on a fortified hillock in Marathwada.",
    story:
      "Directly named in the Stotram verse “Paralyaam Vaidyanaatham cha”, tradition links this Swayambhu lingam to the churning of the cosmic ocean (Samudra Manthan) when Shiva safeguarded Amrita and medicinal herbs here; devotees also revere Deoghar’s Baba Baidyanath in the same healing lineage. Rebuilt by Maharani Ahilyabai Holkar in 1784.",
    howToReach: {
      nearestAirport: "Latur (~90 km) / Nanded (~105 km) / Chhatrapati Sambhajinagar (~215 km)",
      nearestRail: "Parli Vaijnath Railway Station (~2.5 km)",
      roadLastMile: "Well-connected via NH-548B & Beed–Parli state highway.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Shri Vaijnath Temple Trust, Parli",
        url: "https://vaijnathparli.org/",
        kind: "temple_trust",
      },
      {
        label: "Maharashtra Tourism (MTDC)",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_06_bhimashankar",
    name: "Bhimashankar Jyotirlinga",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Khed, Pune (Dakini / Sahyadri Crest)",
    lat: 19.0721,
    lng: 73.5357,
    jyotirlingaNo: 6,
    stotramVerse: "डाकिन्यां भीमशङ्करम् (Ḍākinyāṁ Bhīmaśaṅkaram)",
    deityForms: "Shiva: Bhimashankara",
    bestSeason: "Oct — Mar (Monsoon Mist Jul — Sep)",
    elevationOrDifficulty: "1,000 m Sahyadri Wildlife Sanctuary",
    annualFootfall: "~2M devotees/yr",
    summary:
      "6th Stotram Jyotirlinga (“Dakinyam Bhimashankaram”), Nagara-Hemadpanti temple nestled inside Sahyadri cloud forests at the Bhima River source.",
    story:
      "Invoked sixth in the Stotram (“Dakinyam Bhimashankaram”), Shiva rested upon the Sahyadri crest after vanquishing Tripurasura, where drops of sweat formed the Bhima River. Surrounded by dense shola-like forests protecting the Malabar Giant Squirrel (Shekru).",
    howToReach: {
      nearestAirport: "Pune International Airport (~110 km)",
      nearestRail: "Pune Junction (~112 km) / Karjat (~165 km via road)",
      roadLastMile: "Direct state highway via Rajgurunagar–Manchar–Ghodegaon.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Bhimashankar Temple Official Portal",
        url: "https://bhimashankar.in/",
        kind: "temple_trust",
      },
      {
        label: "Maharashtra Tourism (MTDC)",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_07_rameswaram",
    name: "Ramanathaswamy Jyotirlinga & Char Dham",
    category: "jyotirlinga",
    alsoInCategories: ["char_dham"],
    circuitTag: "Dwadasha Jyotirlinga Stotram & Char Dham",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Rameswaram (Setubandha, Pamban Island)",
    lat: 9.2881,
    lng: 79.3174,
    jyotirlingaNo: 7,
    stotramVerse: "सेतुबन्धे तु रामेशं (Setubandhe tu Rāmeśaṁ)",
    scriptureRef: "Valmiki Ramayana (Yuddha Kanda) · Skanda Purana · Dwadasha Jyotirlinga Stotram",
    deityForms: "Shiva: Ramanathaswamy · Devi: Parvatavardhini",
    bestSeason: "Oct — Apr",
    annualFootfall: "~5M+ pilgrims/yr",
    summary:
      "7th Stotram Jyotirlinga (“Setubandhe tu Ramesham”) on Pamban Island, famed for its 1,212-pillar corridor and 22 sacred theerthams.",
    story:
      "Placed seventh in the Stotram (“Setubandhe tu Ramesham”), Lord Rama consecrated Sita Devi’s sand lingam (Ramalingam) beside the Kailash Vishwalingam brought by Hanuman upon returning from Lanka. Also anchors the southern pillar of Adi Shankara’s National Char Dham.",
    howToReach: {
      nearestAirport: "Madurai Airport (~175 km)",
      nearestRail: "Rameswaram Railway Station (~1.5 km via iconic Pamban Bridge)",
      roadLastMile: "NH-87 over Pamban Road Bridge directly onto Rameswaram Island.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Ramanathaswamy Temple Official",
        url: "https://rameswaramtemple.tnhrce.in/",
        kind: "temple_trust",
      },
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_08_nageshwar",
    name: "Nageshwar Jyotirlinga (Darukavana)",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Darukavana, Devbhumi Dwarka",
    lat: 22.3357,
    lng: 69.0867,
    jyotirlingaNo: 8,
    stotramVerse: "नागेशं दारुकावने (Nāgeśaṁ Dārukāvane)",
    deityForms: "Shiva: Nageshwara (Lord of Serpents)",
    bestSeason: "Oct — Mar",
    annualFootfall: "~2.5M pilgrims/yr",
    summary:
      "8th Stotram Jyotirlinga (“Nagesham Darukavane”) along the Dwarka–Bet Dwarka route, marked by an 85-foot seated Shiva icon.",
    story:
      "Celebrated eighth in the Stotram (“Nagesham Darukavane”), Shiva rescued devotee Supriya from demon Daruka in the sacred Darukavana forest and abided as Nageshwar alongside Nageshwari. Pilgrims also revere Aundha Nagnath in Maharashtra and Jageshwar in Uttarakhand within the Nagesha tradition.",
    howToReach: {
      nearestAirport: "Jamnagar Airport (~135 km) / Porbandar (~120 km)",
      nearestRail: "Dwarka Railway Station (~17 km)",
      roadLastMile: "Dwarka–Okha coastal road (18 km north of Dwarkadhish Temple).",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_09_kashi_vishwanath",
    name: "Kashi Vishwanath Jyotirlinga",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Varanasi (Western Ganga Bank)",
    lat: 25.3109,
    lng: 83.0107,
    jyotirlingaNo: 9,
    stotramVerse: "वाराणस्यां तु विश्वेशं (Vārāṇasyāṁ tu Viśveśaṁ)",
    deityForms: "Shiva: Vishveshwara (Lord of the Universe)",
    bestSeason: "Oct — Mar (Dev Deepawali & Maha Shivaratri)",
    annualFootfall: "~50M+ devotees/yr",
    summary:
      "9th Stotram Jyotirlinga (“Varanasyam tu Vishwesham”), eternal spiritual axis of Kashi linked to Lalita Ghat via the Kashi Vishwanath Corridor.",
    story:
      "Named ninth in the Stotram (“Varanasyam tu Vishwesham”), a cosmic pillar of infinite light (Jyotirlinga) pierced the earth at Kashi—the city Shiva never forsakes. Maharani Ahilyabai Holkar built the present shrine in 1780 CE, later gold-plated by Maharaja Ranjit Singh.",
    howToReach: {
      nearestAirport: "Lal Bahadur Shastri International Airport, Varanasi (~25 km)",
      nearestRail: "Varanasi Junction (BSB, ~4.5 km) / Banaras (BSBS, ~5 km)",
      roadLastMile:
        "Godowlia / Maidagin heritage pedestrian zone or direct Ganga boat to Lalita Ghat.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Shri Kashi Vishwanath Temple Trust",
        url: "https://www.shrikashivishwanath.org/",
        kind: "temple_trust",
      },
      {
        label: "UP Tourism Official Portal",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_10_trimbakeshwar",
    name: "Trimbakeshwar Jyotirlinga",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Trimbak, Nashik (Gautami / Godavari Bank)",
    lat: 19.9322,
    lng: 73.5307,
    jyotirlingaNo: 10,
    stotramVerse: "त्र्यम्बकं गौतमीतटे (Tryambakaṁ Gautamītaṭe)",
    deityForms: "Shiva: Tryambakeshvara (Three-Faced Lingam)",
    bestSeason: "Oct — Mar (Simhastha Kumbh)",
    annualFootfall: "~4M+ pilgrims/yr",
    summary:
      "10th Stotram Jyotirlinga (“Tryambakam Gautameetate”) at Brahmagiri Hill, origin of the sacred Godavari (Gautami) River.",
    story:
      "Chanted tenth in the Stotram (“Tryambakam Gautameetate”), Shiva brought the Ganga south as the Gautami–Godavari in answer to sage Gautama’s penance. Its unique sunken three-faced lingam embodies Brahma, Vishnu, and Shiva inside a carved black-basalt Peshwa sanctum.",
    howToReach: {
      nearestAirport: "Nashik (Ozar) Airport (~50 km) / Mumbai (~175 km)",
      nearestRail: "Nashik Road Railway Station (~38 km)",
      roadLastMile: "4-lane Trimbak Road directly from Nashik city.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Trimbakeshwar Devasthan Trust",
        url: "https://www.trimbakeshwartrust.com/",
        kind: "temple_trust",
      },
      {
        label: "Maharashtra Tourism (MTDC)",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_11_kedarnath",
    name: "Kedarnath Dham & Jyotirlinga",
    category: "jyotirlinga",
    alsoInCategories: ["char_dham"],
    circuitTag: "Dwadasha Jyotirlinga Stotram & Char Dham",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Rudraprayag (Himalaya, Mandakini Valley)",
    lat: 30.7352,
    lng: 79.0669,
    jyotirlingaNo: 11,
    stotramVerse: "हिमालये तु केदारं (Himālaye tu Kedāraṁ)",
    scriptureRef: "Mahabharata · Skanda Purana (Kedara Khanda) · Dwadasha Jyotirlinga Stotram",
    deityForms: "Shiva: Kedarnath (Lord of Kedar Khand)",
    bestSeason: "May — Jun, Sep — Oct (Closed Winter)",
    elevationOrDifficulty: "3,583 m · 16 km Steep Trek / Helicopter",
    annualFootfall: "~1.6M+ yatris/season",
    summary:
      "11th Stotram Jyotirlinga (“Himalaye tu Kedaram”) at 3,583 m beneath snow-draped Kedarnath Dome, anchoring Uttarakhand’s Char Dham.",
    story:
      "Honored eleventh in the Stotram (“Himalaye tu Kedaram”), the Pandavas sought Shiva across Garhwal after Kurukshetra until Shiva submerged into the mountain in bull form, leaving his sacred hump worshipped here. Rebuilt in massive stone slabs by Adi Shankara.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~238 km to Gaurikund)",
      nearestRail: "Yog Nagari Rishikesh (~215 km to Gaurikund)",
      roadLastMile:
        "Char Dham All-Weather Highway to Sonprayag/Gaurikund + 16 km trek (or Phata/Guptkashi/Sirsi helipad).",
      permitOrYatraNote: "Mandatory Uttarakhand Char Dham Yatra registration online.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Badrinath-Kedarnath Temple Committee",
        url: "https://badrinath-kedarnath.gov.in/",
        kind: "temple_trust",
      },
      {
        label: "Uttarakhand Tourism Registration",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_12_grishneshwar",
    name: "Grishneshwar Jyotirlinga (Ellora)",
    category: "jyotirlinga",
    circuitTag: "Dwadasha Jyotirlinga Stotram",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Verul (Shivalaya), Chhatrapati Sambhajinagar",
    lat: 20.0249,
    lng: 75.1697,
    jyotirlingaNo: 12,
    stotramVerse: "घुश्मेशं च शिवालये (Ghuśmeśaṁ ca Śivālaye)",
    deityForms: "Shiva: Ghushmeshwara (Lord of Compassion)",
    bestSeason: "Oct — Mar",
    annualFootfall: "~2.2M visitors/yr",
    summary:
      "12th and culminating Stotram Jyotirlinga (“Ghushmesham cha Shivalaye”), red volcanic-stone temple footsteps from UNESCO Ellora Caves.",
    story:
      "Completing the twelve in the Stotram (“Ghushmesham cha Shivalaye / Vishalake”), Shiva revived devotee Kusuma’s (Ghushma’s) slain son beside the Shivalaya tank and manifested here. Rebuilt in ornate Maratha-Nagara red stone by Maharani Ahilyabai Holkar.",
    howToReach: {
      nearestAirport: "Chhatrapati Sambhajinagar (Aurangabad) Airport (~36 km)",
      nearestRail: "Aurangabad Railway Station (~30 km)",
      roadLastMile: "NH-52 / Verul Ghat road right beside Ellora Caves gate.",
    },
    officialLinks: [
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Maharashtra Tourism (MTDC)",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "jyo_vaidyanath_deoghar",
    name: "Baba Baidyanath Dham (Deoghar)",
    category: "jyotirlinga",
    circuitTag: "Vaidyanath Parampara & Shakti Peetha Complex",
    country: "Bharat",
    stateName: "Jharkhand",
    districtOrRegion: "Deoghar",
    lat: 24.4922,
    lng: 86.7001,
    stotramVerse: "वैद्यनाथ परम्परा — Kamana Linga & Shakti Peetha",
    deityForms: "Shiva: Vaidyanatha (Kamana Linga) · Shakti: Jai Durga",
    bestSeason: "Jul — Aug (Kanwar Yatra), Oct — Mar",
    annualFootfall: "~10M+ pilgrims/yr",
    summary:
      "Sacred Kamana Linga and Shakti Peetha complex where millions of Kanwariyas offer holy Ganga water carried 105 km on foot from Sultanganj.",
    story:
      "Revered across eastern Bharat as the Kamana Linga placed by Ravana in Deoghar when tricked by Vishnu in cowherd guise, this shrine shares the Vaidyanath healing tradition alongside Parli Vaijnath in the Dwadasha Jyotirlinga Stotram and unites Shiva and Jai Durga Shakti spires with sacred red threads.",
    howToReach: {
      nearestAirport: "Deoghar Airport (DGH, ~9 km)",
      nearestRail: "Jasidih Junction (~7 km) / Baidyanathdham (~1 km)",
      roadLastMile: "NH-114A and NH-333 straight into Deoghar town.",
    },
    officialLinks: [
      {
        label: "Baba Baidyanath Dham Official",
        url: "https://babadham.org/",
        kind: "temple_trust",
      },
      {
        label: "Dwadash Jyotirlinga list — Rajasthan Devasthan Dept (gov.in)",
        url: "https://devasthan.rajasthan.gov.in/jyotirling.asp",
        kind: "official_tradition_list",
      },
      {
        label: "Jharkhand Tourism",
        url: "https://tourism.jharkhand.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cd_badrinath",
    name: "Badrinath Dham (Chota & National Char Dham)",
    category: "char_dham",
    circuitTag: "National & Uttarakhand Char Dham",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Chamoli (Alaknanda Valley)",
    lat: 30.7433,
    lng: 79.4938,
    scriptureRef: "Bhagavata Purana · Vishnu Purana · Skanda Purana (Badarikashrama)",
    deityForms: "Vishnu: Badri Narayan (Nara-Narayana)",
    bestSeason: "May — Jun, Sep — Nov",
    elevationOrDifficulty: "3,133 m · Motorable All-Weather Highway",
    annualFootfall: "~1.8M+ yatris/season",
    summary:
      "Vibrant Himalayan Vishnu sanctuary framed by Nar and Narayan peaks on the Alaknanda River, linking both Char Dham circuits.",
    story:
      "Goddess Lakshmi shielded Vishnu in the form of a Badri (jujube) tree while he meditated in snowbound Garhwal. Adi Shankara recovered the black Shaligram Badri Narayan idol from Narad Kund in the 8th century and established Badrinath as the northern pillar of Bharat’s National Char Dham.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~310 km)",
      nearestRail: "Rishikesh / Haridwar Railway Station (~295 km)",
      roadLastMile: "Direct motorable NH-7 via Joshimath & Vishnuprayag right to temple bridge.",
      permitOrYatraNote: "Mandatory Uttarakhand Char Dham Yatra registration.",
    },
    officialLinks: [
      {
        label: "Badrinath-Kedarnath Temple Committee",
        url: "https://badrinath-kedarnath.gov.in/",
        kind: "temple_trust",
      },
      {
        label: "Uttarakhand Tourism",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cd_gangotri",
    name: "Gangotri Dham",
    category: "char_dham",
    circuitTag: "Chota Char Dham (Uttarakhand)",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Uttarkashi (Bhagirathi Gorge)",
    lat: 30.9947,
    lng: 78.9398,
    scriptureRef: "Valmiki Ramayana (Bala Kanda) · Bhagavata Purana · Skanda Purana",
    deityForms: "Ganga Maa · Bhagirathi Origin Seat",
    bestSeason: "May — Jun, Sep — Oct",
    elevationOrDifficulty: "3,100 m · Motorable to Temple",
    annualFootfall: "~800,000 yatris/season",
    summary:
      "High-altitude white granite temple overlooking the rushing Bhagirathi River, 19 km below the Gaumukh Glacier snout.",
    story:
      "King Bhagiratha performed centuries of austerity on Bhagirath Shila here until Goddess Ganga descended from heaven onto Shiva’s matted locks to liberate his ancestors. The Gorkha commander Amar Singh Thapa built the shimmering white temple in the 18th century.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~250 km)",
      nearestRail: "Rishikesh Railway Station (~235 km)",
      roadLastMile: "NH-34 highway via Uttarkashi and Harsil directly to Gangotri parking.",
      permitOrYatraNote:
        "Char Dham registration required; separate Forest Permit needed only for Gaumukh trek.",
    },
    officialLinks: [
      {
        label: "Uttarakhand Tourism",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Shri Gangotri Temple Committee",
        url: "https://uttarakhandtourism.gov.in/destination/gangotri",
        kind: "temple_trust",
      },
    ],
  },
  {
    id: "cd_yamunotri",
    name: "Yamunotri Dham",
    category: "char_dham",
    circuitTag: "Chota Char Dham (Uttarakhand)",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Uttarkashi (Bandarpunch Massif)",
    lat: 31.014,
    lng: 78.46,
    scriptureRef: "Skanda Purana (Kedara Khanda) · Mahabharata · Surya Purana",
    deityForms: "Yamuna Maa · Surya Kund Hot Springs",
    bestSeason: "May — Jun, Sep — Oct",
    elevationOrDifficulty: "3,293 m · 5 km Steep Walk from Janki Chatti",
    annualFootfall: "~650,000 yatris/season",
    summary:
      "Western starting point of the Uttarakhand Char Dham Yatra where pilgrims cook prasad rice in steaming thermal springs.",
    story:
      "Perched beneath the Bandarpunch glacier beside sage Asit Muni’s ashram, Yamunotri honors Goddess Yamuna—sister of Yama, offering devotees freedom from fear of untimely death. Maharani Guleria of Jaipur erected the current shrine in the 19th century.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~210 km)",
      nearestRail: "Dehradun (~175 km) / Rishikesh (~200 km)",
      roadLastMile: "Drive via Barkot to Janki Chatti, followed by a 5 km paved mountain trail.",
      permitOrYatraNote: "Char Dham Yatra registration mandatory.",
    },
    officialLinks: [
      {
        label: "Uttarakhand Tourism",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cd_dwarka",
    name: "Dwarkadhish Temple (Jagat Mandir)",
    category: "char_dham",
    alsoInCategories: ["scriptural_pilgrimage"],
    circuitTag: "National Char Dham (West) & Sapta Puri",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Devbhumi Dwarka (Gomti Creek)",
    lat: 22.2376,
    lng: 68.9674,
    scriptureRef:
      "Mahabharata (Mausala & Sabha Parva) · Bhagavata Purana · Garuda Purana (Sapta Puri)",
    deityForms: "Krishna: Dwarkadhish (King of Dwarka)",
    bestSeason: "Oct — Mar (Janmashtami)",
    annualFootfall: "~4.5M pilgrims/yr",
    summary:
      "Five-storied 72-pillar limestone citadel rising above the Gomti–Arabian Sea confluence, western pillar of Bharat’s Char Dham.",
    story:
      "Founded by Sri Krishna as his golden coastal kingdom after leaving Mathura, Dwarka’s 2,200-year-old heritage sanctum (rebuilt in the 15th–16th centuries) crowns the Gomti banks. The towering 52-yard flag (Dhwaja) is hoisted five times daily.",
    howToReach: {
      nearestAirport: "Jamnagar Airport (~127 km)",
      nearestRail: "Dwarka Railway Station (~2 km)",
      roadLastMile: "NH-51 and Sudama Setu footbridge across Gomti Creek.",
    },
    officialLinks: [
      {
        label: "Dwarkadhish Temple Official",
        url: "https://dwarkadhish.org/",
        kind: "temple_trust",
      },
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "cd_puri",
    name: "Shree Jagannath Temple (Puri)",
    category: "char_dham",
    circuitTag: "National Char Dham (East)",
    country: "Bharat",
    stateName: "Odisha",
    districtOrRegion: "Puri (Bay of Bengal)",
    lat: 19.8049,
    lng: 85.8179,
    scriptureRef: "Skanda Purana (Purushottama Kshetra Mahatmya) · Brahma Purana",
    deityForms: "Jagannath, Balabhadra & Subhadra",
    bestSeason: "Oct — Mar (Rath Yatra in June/July)",
    annualFootfall: "~15M+ pilgrims/yr",
    summary:
      "12th-century Kalinga mega-temple housing wooden Daru-Brahma deities and the world’s largest temple kitchen (Mahaprasad).",
    story:
      "Built by Eastern Ganga king Anantavarman Chodaganga Deva in the 12th century, Puri’s Srimandir houses Lord Jagannath—carved uniquely from neem wood and renewed during Nabakalebara every 12–19 years. Every summer the iconic Rath Yatra chariots roll down Bada Danda.",
    howToReach: {
      nearestAirport: "Bhubaneswar Airport (~60 km)",
      nearestRail: "Puri Railway Terminus (~3 km)",
      roadLastMile: "NH-316 Marine Drive & Grand Road (Bada Danda).",
    },
    officialLinks: [
      {
        label: "Shree Jagannath Temple Administration",
        url: "https://www.shreejagannatha.in/",
        kind: "temple_trust",
      },
      {
        label: "Odisha Tourism",
        url: "https://odishatourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_ayodhya",
    name: "Shri Ram Janmabhoomi Mandir (Ayodhya)",
    category: "scriptural_pilgrimage",
    circuitTag: "Sapta Puri & Ramayana Circuit",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Ayodhya (Saryu River)",
    lat: 26.7956,
    lng: 82.1944,
    scriptureRef: "Valmiki Ramayana · Atharvaveda (Ayodhya Sukta) · Garuda Purana (Sapta Puri)",
    deityForms: "Shri Ram Lalla Virajman",
    bestSeason: "Oct — Mar (Ram Navami & Deepotsav)",
    annualFootfall: "~50M+ pilgrims/yr",
    summary:
      "Monumental Nagara-style pink sandstone temple consecrated in 2024 in Ayodhya, first of the seven sacred Sapta Puris.",
    story:
      "Revered as the birthplace of Lord Rama on the Saryu banks, the three-storied pink Bansi Paharpur sandstone temple spans 2.7 acres without iron or steel, echoing traditional Sompura Nagara engineering with intricate Ramayana reliefs.",
    howToReach: {
      nearestAirport: "Maharishi Valmiki International Airport, Ayodhya (~10 km)",
      nearestRail: "Ayodhya Dham Junction (~1.5 km)",
      roadLastMile: "Rampath & Bhakti Path express corridors straight to temple gate.",
    },
    officialLinks: [
      {
        label: "Shri Ram Janmbhoomi Teerth Kshetra",
        url: "https://srjbtkshetra.org/",
        kind: "temple_trust",
      },
      {
        label: "UP Tourism Official Portal",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_tirupati",
    name: "Tirumala Venkateswara Temple",
    category: "scriptural_pilgrimage",
    circuitTag: "Divya Desam & Sacred Heritage",
    country: "Bharat",
    stateName: "Andhra Pradesh",
    districtOrRegion: "Tirumala Seven Hills, Tirupati",
    lat: 13.6833,
    lng: 79.3472,
    scriptureRef: "Venkatachala Mahatmyam (12 Puranas) · Nalayira Divya Prabandham",
    deityForms: "Vishnu: Sri Venkateswara (Balaji)",
    bestSeason: "Sep — Mar (Brahmotsavam)",
    annualFootfall: "~25M+ pilgrims/yr",
    summary:
      "Earth’s most visited hill shrine atop Seshachalam’s seven peaks, showcasing Dravidian gold vimana architecture.",
    story:
      "Standing at 853 m on Venkatadri Hill, Tirumala celebrates Vishnu’s Kali Yuga manifestation as Srinivasa. Patronized lavishly by Pallavas, Cholas, and Krishnadevaraya of Vijayanagara, the shrine manages one of Bharat’s largest community kitchens and ecological hill corridors.",
    howToReach: {
      nearestAirport: "Tirupati Airport, Renigunta (~40 km)",
      nearestRail: "Tirupati Railway Station (~24 km)",
      roadLastMile: "Twin one-way Seshachalam ghat roads or Alipiri / Srivari Mettu foot-steps.",
      permitOrYatraNote: "Advance online Darshan tokens recommended via TTD portal.",
    },
    officialLinks: [
      {
        label: "Tirumala Tirupati Devasthanams (TTD)",
        url: "https://ttdevasthanams.ap.gov.in/",
        kind: "temple_trust",
      },
      {
        label: "Andhra Pradesh Tourism",
        url: "https://tourism.ap.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_vaishno_devi",
    name: "Shri Mata Vaishno Devi Shrine",
    category: "scriptural_pilgrimage",
    circuitTag: "Trikuta Shakti & Himalayan Pilgrimage",
    country: "Bharat",
    stateName: "Jammu & Kashmir",
    districtOrRegion: "Katra, Reasi (Trikuta Mountains)",
    lat: 33.0308,
    lng: 74.949,
    scriptureRef: "Devi Mahatmya (Markandeya Purana) · Skanda Purana (Trikuta Tradition)",
    deityForms: "Maha Kali, Maha Lakshmi & Maha Saraswati (Three Pindis)",
    bestSeason: "Year-round (Peak Mar — Jul, Sep — Nov)",
    elevationOrDifficulty: "1,585 m · 12 km Paved Mountain Track from Katra",
    annualFootfall: "~9.5M yatris/yr",
    summary:
      "Holy cave sanctuary tucked in the Trikuta limestone cliffs where Devi is worshipped as three natural rock Pindis.",
    story:
      "Legend tells how young Vaishnavi meditated in the Trikuta cave before vanquishing Bhairon Nath, granting him final salvation at the summit Bhairon temple. Pilgrims trek 12 km up from Katra through Banganga and Adhkuwari to reach the Bhawan.",
    howToReach: {
      nearestAirport: "Jammu Airport (~48 km to Katra)",
      nearestRail: "Shri Mata Vaishno Devi Katra (SVDK) Terminus (Vande Bharat link)",
      roadLastMile:
        "12 km uphill path from Katra (electric autos, helicopter to Sanjichhat, Bhairon ropeway).",
      permitOrYatraNote: "Free RFID Yatra Card mandatory at Katra / online.",
    },
    officialLinks: [
      {
        label: "Shri Mata Vaishno Devi Shrine Board",
        url: "https://www.maavaishnodevi.org/",
        kind: "temple_trust",
      },
      {
        label: "J&K Tourism Official Portal",
        url: "https://tourism.jk.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_bodhgaya",
    name: "Mahabodhi Temple & Bodhi Tree",
    category: "scriptural_pilgrimage",
    alsoInCategories: ["unesco_heritage"],
    circuitTag: "Buddhist Sacred Circuit (UNESCO)",
    country: "Bharat",
    stateName: "Bihar",
    districtOrRegion: "Bodh Gaya (Niranjana River)",
    lat: 24.6961,
    lng: 84.9914,
    scriptureRef: "Tipitaka (Ariyapariyesana Sutta) · Lalitavistara Sutra · Buddhacarita",
    deityForms: "Siddhartha Gautama Buddha (Enlightenment Site)",
    bestSeason: "Oct — Mar",
    annualFootfall: "~2M+ global pilgrims/yr",
    summary:
      "55-meter brick Gupta-era pyramidal stupa beside the sacred Bodhi Tree where Prince Siddhartha attained Enlightenment.",
    story:
      "Emperor Ashoka erected the first Diamond Throne shrine beneath the Bodhi Tree in the 3rd century BCE; the current soaring pyramidal brick temple dates largely to the 5th–6th century Gupta era and serves as the spiritual epicenter of world Buddhism.",
    howToReach: {
      nearestAirport: "Gaya International Airport (~12 km)",
      nearestRail: "Gaya Junction (~16 km)",
      roadLastMile: "NH-22 / Bodh Gaya ring road.",
    },
    officialLinks: [
      {
        label: "Bodh Gaya Temple Management Committee",
        url: "https://bodhgayatemple.com/",
        kind: "temple_trust",
      },
      {
        label: "Bihar Tourism",
        url: "https://tourism.bihar.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/1056",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "sac_golden_temple",
    name: "Sri Harmandir Sahib (Golden Temple)",
    category: "scriptural_pilgrimage",
    circuitTag: "Sikh Takht & Sacred Heritage",
    country: "Bharat",
    stateName: "Punjab",
    districtOrRegion: "Amritsar (Amrit Sarovar)",
    lat: 31.62,
    lng: 74.8765,
    scriptureRef: "Sri Guru Granth Sahib Ji · Sikh Rahit Maryada (Prakash 1604 CE)",
    deityForms: "Sri Guru Granth Sahib Ji · Sikhism Holiest Shrine",
    bestSeason: "Oct — Mar (Gurpurab & Baisakhi)",
    annualFootfall: "~35M+ devotees/yr",
    summary:
      "Gold-domed spiritual sanctum of Sikhism set amidst the Amrit Sarovar, famed for open four-door hospitality and the world’s largest community Langar.",
    story:
      "Conceived by Guru Ram Das Ji and completed by Guru Arjan Dev Ji in 1604 CE with its foundation laid in universal brotherhood, Sri Harmandir Sahib welcomes pilgrims of every faith through four doors facing all cardinal directions, later gilded by Maharaja Ranjit Singh.",
    howToReach: {
      nearestAirport: "Sri Guru Ram Dass Jee International Airport, Amritsar (~13 km)",
      nearestRail: "Amritsar Junction (~2.5 km)",
      roadLastMile: "Heritage Street pedestrian corridor directly to Darbar Sahib.",
    },
    officialLinks: [
      {
        label: "SGPC Sri Harmandir Sahib Portal",
        url: "https://www.sgpc.net/",
        kind: "temple_trust",
      },
      {
        label: "Punjab Tourism",
        url: "https://punjabtourism.punjab.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_meenakshi_madurai",
    name: "Meenakshi Sundareswarar Temple (Madurai)",
    category: "scriptural_pilgrimage",
    circuitTag: "Shakti & Pandya Temple Heritage",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Madurai (Vaigai River)",
    lat: 9.9195,
    lng: 78.1193,
    scriptureRef: "Tiruvilaiyadal Puranam · Sangam Literature (Paripadal) · Halasya Mahatmya",
    deityForms: "Devi: Meenakshi (Fish-Eyed Goddess) · Shiva: Sundareswarar",
    bestSeason: "Oct — Mar (Chithirai Thiruvizha in April)",
    annualFootfall: "~12M+ visitors/yr",
    summary:
      "Towering 14-gopuram Dravidian temple city at the heart of Madurai, showcasing Nayak-era sculpture, Hall of Thousand Pillars, and Golden Lotus Tank.",
    story:
      "Chronicled in Sangam Tamil literature and expanded majestically under Vishwanatha and Thirumalai Nayak in the 16th–17th centuries, the temple celebrates the divine marriage of Princess Meenakshi (Parvati) and Lord Sundareswarar (Shiva).",
    howToReach: {
      nearestAirport: "Madurai International Airport (~12 km)",
      nearestRail: "Madurai Junction (~1 km)",
      roadLastMile: "Pedestrian Masi/Avani Moola heritage streets surrounding temple walls.",
    },
    officialLinks: [
      {
        label: "Madurai Meenakshi Temple Official",
        url: "https://maduraimeenakshi.hrce.tn.gov.in/",
        kind: "temple_trust",
      },
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_shirdi_sai",
    name: "Shirdi Sai Baba Samadhi Mandir",
    category: "scriptural_pilgrimage",
    circuitTag: "Deccan Pilgrimage & Multi-Faith Shrine",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Shirdi, Ahilyanagar",
    lat: 19.7662,
    lng: 74.4774,
    scriptureRef: "Shri Sai Satcharita (Hemadpant)",
    deityForms: "Shri Sai Baba of Shirdi (Sabka Malik Ek)",
    bestSeason: "Year-round (Guru Purnima, Vijayadashami & Ram Navami)",
    annualFootfall: "~20M+ devotees/yr",
    summary:
      "One of Bharat’s most visited devotional centers honoring Shri Sai Baba’s message of compassion, charity, and unity across faiths.",
    story:
      "Shri Sai Baba lived in Shirdi for over six decades until his Mahasamadhi in 1918, teaching “Shraddha” (faith) and “Saburi” (patience) from Dwarkamai mosque and Chavadi while serving the needy through continuous Annadan.",
    howToReach: {
      nearestAirport: "Shirdi International Airport, Kakadi (~14 km)",
      nearestRail: "Sainagar Shirdi (~3 km) / Kopargaon (~16 km)",
      roadLastMile: "Samruddhi Mahamarg (Mumbai–Nagpur Expressway) Shirdi interchange.",
    },
    officialLinks: [
      {
        label: "Shri Saibaba Sansthan Trust, Shirdi",
        url: "https://sai.org.in/",
        kind: "temple_trust",
      },
      {
        label: "Maharashtra Tourism (MTDC)",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_sabarimala",
    name: "Sabarimala Sree Dharma Sastha Temple",
    category: "scriptural_pilgrimage",
    circuitTag: "Western Ghats Forest Pilgrimage",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Pathanamthitta (Periyar Tiger Reserve)",
    lat: 9.4337,
    lng: 77.0816,
    scriptureRef: "Bhutanatha Upakhyanam · Brahma Purana · Hariharasuta Tradition",
    deityForms: "Swami Ayyappan (Dharma Sastha)",
    bestSeason: "Nov — Jan (Mandala–Makaravilakku)",
    elevationOrDifficulty: "914 m · 5 km Steep Forest Trek from Pamba",
    annualFootfall: "~30M+ pilgrims/season",
    summary:
      "Hilltop forest shrine deep inside the Periyar Tiger Reserve climbed barefoot via the sacred 18 golden steps (Pathinettam Padi).",
    story:
      "After defeating Mahishi and fulfilling his earthly purpose in Pandalam, Prince Manikandan (Lord Ayyappa) merged into the Dharma Sastha shrine atop Sabarimala hill, welcoming devotees observing a 41-day Vratham regardless of caste or creed.",
    howToReach: {
      nearestAirport: "Cochin (~160 km) / Thiruvananthapuram (~170 km to Pamba)",
      nearestRail: "Chengannur (~90 km to Pamba) / Kottayam (~110 km)",
      roadLastMile:
        "KSRTC pilgrimage buses to Nilakkal & Pamba base, followed by 5 km Neeli Mala trek.",
      permitOrYatraNote: "Mandatory Virtual-Q online booking via Travancore Devaswom portal.",
    },
    officialLinks: [
      {
        label: "Sabarimala Official Virtual-Q Portal",
        url: "https://sabarimalaonline.org/",
        kind: "temple_trust",
      },
      {
        label: "Kerala Tourism Official Portal",
        url: "https://www.keralatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_padmanabhaswamy",
    name: "Sree Padmanabhaswamy Temple",
    category: "scriptural_pilgrimage",
    circuitTag: "108 Divya Desams (Malainadu)",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Thiruvananthapuram (East Fort)",
    lat: 8.4828,
    lng: 76.9436,
    scriptureRef:
      "Bhagavata Purana (Balarama Tirthayatra) · Nalayira Divya Prabandham · Syanandura Purana",
    deityForms: "Vishnu: Anantha Padmanabha (Reclining on Adishesha)",
    bestSeason: "Oct — Mar (Alpashi & Painkuni)",
    annualFootfall: "~4M+ visitors/yr",
    summary:
      "Fusion of Kerala and Dravidian stone architecture enshrining an 18-foot Vishnu idol formed of 12,008 sacred Shaligram stones from Gandaki.",
    story:
      "Worshipped since Sangam antiquity and rebuilt majestically by Travancore Maharaja Marthanda Varma in the 18th century, the colossal reclining idol is viewed simultaneously through three sanctum doors.",
    howToReach: {
      nearestAirport: "Thiruvananthapuram International Airport (~5 km)",
      nearestRail: "Thiruvananthapuram Central (~1.5 km)",
      roadLastMile: "East Fort heritage square in central Thiruvananthapuram.",
      permitOrYatraNote: "Traditional Kerala attire (dhoti/mundu & saree) required inside sanctum.",
    },
    officialLinks: [
      {
        label: "Sree Padmanabhaswamy Temple Official",
        url: "https://spst.in/",
        kind: "temple_trust",
      },
      {
        label: "Kerala Tourism Official Portal",
        url: "https://www.keralatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_haridwar_rishikesh",
    name: "Haridwar Har Ki Pauri & Rishikesh Ghats",
    category: "scriptural_pilgrimage",
    circuitTag: "Sapta Puri, Kumbh Mela & Char Dham Gateway",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Haridwar–Rishikesh (Ganga Foothills)",
    lat: 29.9565,
    lng: 78.171,
    scriptureRef: "Skanda Purana (Mayapuri Mahatmya) · Mahabharata · Garuda Purana (Sapta Puri)",
    deityForms: "Ganga Maa · Vishwa Yoga Capital & Kumbh Tirtha",
    bestSeason: "Oct — Apr (Ganga Aarti & Kumbh / Kanwar)",
    annualFootfall: "~40M+ pilgrims/yr",
    summary:
      "Sacred threshold where the Ganga leaves the Himalayas onto the plains, hosting twilight Ganga Aarti and serving as gateway to the Char Dham.",
    story:
      "Named among the seven Sapta Puris (Maya / Haridwar) and one of the four Kumbh Mela tirthas where drops of Amrita fell at Brahmakund, Har Ki Pauri pairs seamlessly upstream with Rishikesh’s Ram/Lakshman Jhula and Triveni Ghat.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~35 km)",
      nearestRail: "Haridwar Junction (~2 km) / Yog Nagari Rishikesh (~24 km)",
      roadLastMile: "NH-334 Delhi–Haridwar expressway directly to Upper Road.",
    },
    officialLinks: [
      {
        label: "Uttarakhand Tourism Official Portal",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_prayagraj_sangam",
    name: "Prayagraj Triveni Sangam (Maha Kumbh)",
    category: "scriptural_pilgrimage",
    circuitTag: "Tirtharaj & Maha Kumbh Confluence",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Prayagraj (Ganga–Yamuna–Saraswati)",
    lat: 25.4258,
    lng: 81.8842,
    scriptureRef: "Rigveda Khila · Matsya & Padma Puranas (Prayaga Mahatmya) · Valmiki Ramayana",
    deityForms: "Triveni Sangam · Akshayavat · Bade Hanuman Ji",
    bestSeason: "Oct — Mar (Magh Mela & Maha Kumbh)",
    annualFootfall: "~60M+ (400M+ during Maha Kumbh)",
    summary:
      "Tirtharaj—king of all pilgrimage confluences where the Ganga, Yamuna, and invisible Saraswati merge, hosting the grand Maha Kumbh Mela.",
    story:
      "Extolled in the Rigveda, Ramayana, and Puranas as the site of Brahma’s Prakrishta Yajna, Prayagraj’s Sangam hosts the world’s largest peaceful human gathering every 12 years alongside the eternal Akshayavat banyan tree inside Akbar’s fort.",
    howToReach: {
      nearestAirport: "Prayagraj Airport, Bamrauli (~18 km)",
      nearestRail: "Prayagraj Junction (~7 km) / Prayagraj Sangam (~2 km)",
      roadLastMile: "Direct Sangam Nose promenade & licensed rowboats.",
    },
    officialLinks: [
      {
        label: "Maha Kumbh / UP Tourism Portal",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Prayagraj District Heritage",
        url: "https://prayagraj.nic.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_mathura_vrindavan",
    name: "Mathura–Vrindavan Braj Dham",
    category: "scriptural_pilgrimage",
    circuitTag: "Sapta Puri & Krishna Bhakti Circuit",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Mathura & Vrindavan (Yamuna River)",
    lat: 27.5046,
    lng: 77.67,
    scriptureRef: "Srimad Bhagavata Purana (10th Canto) · Harivamsa · Garuda Purana (Sapta Puri)",
    deityForms: "Shri Krishna Janmabhoomi · Banke Bihari · Prem Mandir",
    bestSeason: "Oct — Mar (Janmashtami & Braj Holi)",
    annualFootfall: "~45M+ pilgrims/yr",
    summary:
      "Sacred Braj Bhoomi heartland uniting Shri Krishna Janmasthan in Mathura with Vrindavan’s ancient temples, Nidhivan, and Yamuna Ghats.",
    story:
      "Listed among Bharat’s seven liberation-granting Sapta Puris, Mathura and Vrindavan preserve the childhood pastimes of Sri Krishna—rediscovered by Chaitanya Mahaprabhu and the Six Goswamis alongside Govardhan Parikrama and Barsana.",
    howToReach: {
      nearestAirport: "Agra Airport (~62 km) / Delhi IGI (~165 km)",
      nearestRail: "Mathura Junction (~3 km)",
      roadLastMile: "Yamuna Expressway (Exit near Vrindavan) & NH-19.",
    },
    officialLinks: [
      {
        label: "UP Tourism Braj Circuit",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Shri Krishna Janmasthan Trust",
        url: "https://shrikrishnajanmasthan.net/",
        kind: "temple_trust",
      },
    ],
  },
  {
    id: "sac_shravanabelagola",
    name: "Shravanabelagola (Gommateshwara Bahubali)",
    category: "scriptural_pilgrimage",
    circuitTag: "Jain Tirtha & Mahamastakabhisheka",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Hassan (Vindhyagiri & Chandragiri Hills)",
    lat: 12.8576,
    lng: 76.4875,
    scriptureRef: "Adi Purana (Jinasena) · Gommata Sutta · Brihat Katha Kosha",
    deityForms: "Bhagawan Bahubali (57-ft Monolithic Statue)",
    bestSeason: "Oct — Mar (Mahamastakabhisheka every 12 yrs)",
    annualFootfall: "~1.5M+ pilgrims/yr",
    summary:
      "World’s tallest monolithic free-standing stone statue (57 ft, carved 981 CE) crowning Vindhyagiri Hill, premier Jain pilgrimage center.",
    story:
      "Commissioned by Western Ganga minister Chavundaraya in 981 CE atop 614 rock-cut steps, the granite Bahubali idol stands across Kalyani pond from Chandragiri Hill, where Emperor Chandragupta Maurya and Acharya Bhadrabahu meditated in the 3rd century BCE.",
    howToReach: {
      nearestAirport: "Bengaluru KIA (~155 km) / Mysuru (~85 km)",
      nearestRail: "Shravanabelagola (~2 km) / Hassan (~50 km)",
      roadLastMile: "NH-75 Bengaluru–Mangaluru expressway via Channarayapatna.",
    },
    officialLinks: [
      {
        label: "Karnataka Tourism Official Portal",
        url: "https://www.karnatakatourism.org/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_palitana",
    name: "Shatrunjaya Hills Jain Temples (Palitana)",
    category: "scriptural_pilgrimage",
    circuitTag: "Shwetambara Jain Siddha Kshetra",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Palitana, Bhavnagar",
    lat: 21.5008,
    lng: 71.8124,
    scriptureRef: "Shatrunjaya Mahatmya (Dhaneshvara Suri) · Jain Agamas",
    deityForms: "Bhagawan Adinath (Rishabhanatha) · 863 Marble Temples",
    bestSeason: "Nov — Mar (Kartik Purnima)",
    elevationOrDifficulty: "600 m · 3,500 Stone Steps Ascent",
    annualFootfall: "~1.2M+ pilgrims/yr",
    summary:
      "Sacred hilltop city of 863 intricately carved white-marble Jain temples atop Shatrunjaya Hill—the holiest Shwetambara Jain tirtha.",
    story:
      "Sanctified by 23 of the 24 Jain Tirthankaras (most notably Adinath Bhagawan) and countless ascetics attaining moksha, the twin-peaked marble complex was built across nine centuries from the 11th century onward, with no one permitted to stay atop overnight.",
    howToReach: {
      nearestAirport: "Bhavnagar Airport (~58 km) / Ahmedabad (~215 km)",
      nearestRail: "Palitana (~2 km) / Bhavnagar Terminus (~55 km)",
      roadLastMile: "Dawn ascent begins 6 AM via 3,500 steps from Taleti base.",
    },
    officialLinks: [
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_tawang_monastery",
    name: "Tawang Monastery (Galden Namgey Lhatse)",
    category: "scriptural_pilgrimage",
    circuitTag: "Himalayan Buddhist & Monpa Heritage",
    country: "Bharat",
    stateName: "Arunachal Pradesh",
    districtOrRegion: "Tawang (Eastern Himalayas)",
    lat: 27.5861,
    lng: 91.8594,
    scriptureRef: "Kangyur & Tengyur Canon · Gelugpa Monastic Chronicles",
    deityForms: "Shakyamuni Buddha · Gelugpa Vajrayana Lineage",
    bestSeason: "Mar — Jun, Sep — Nov",
    elevationOrDifficulty: "3,048 m · Mountain Highway via Sela Tunnel",
    annualFootfall: "~120,000 pilgrims & travelers/yr",
    summary:
      "Bharat’s largest Buddhist monastery (founded 1680 CE) overlooking the Tawang-Chu valley and birthplace of the 6th Dalai Lama.",
    story:
      "Founded by Merak Lama Lodre Gyatso under the guidance of the 5th Dalai Lama in 1680–81 CE, the fortified hilltop complex houses a 28-foot gilded Shakyamuni Buddha, priceless Kangyur manuscripts, and traditional Monpa monastic courtyards.",
    howToReach: {
      nearestAirport: "Tezpur (~320 km) / Guwahati LGBI (~440 km)",
      nearestRail: "Rangapara North / Naharlagun",
      roadLastMile:
        "NH-13 Trans-Arunachal highway via Bomdila and the new all-weather Sela Tunnel.",
      permitOrYatraNote:
        "Inner Line Permit (ILP) required for domestic visitors; PAP for foreign nationals.",
    },
    officialLinks: [
      {
        label: "Arunachal Pradesh Tourism & ILP",
        url: "https://arunachaltourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "Tawang District Official Portal",
        url: "https://tawang.nic.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_naimisharanya",
    name: "Naimisharanya (Chakra Tirtha & Neemsar)",
    category: "scriptural_pilgrimage",
    circuitTag: "Puranic Forest & Maha-Satra Tirtha",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Sitapur (Gomti River)",
    lat: 27.3492,
    lng: 80.4836,
    scriptureRef: "Mahabharata (Adi & Vana Parva) · Srimad Bhagavata Purana · 18 Puranas",
    deityForms: "Chakra Tirtha · Maa Lalita Devi · Vyasa Gaddi",
    bestSeason: "Oct — Mar (84 Kosi Parikrama in Phalguna)",
    annualFootfall: "~2.5M+ pilgrims/yr",
    summary:
      "Ancient sacred forest on the Gomti River where 88,000 sages gathered around Suta Goswami to hear the Mahabharata and eighteen Puranas.",
    story:
      "Created where Lord Brahma’s Manomaya Chakra touched the earth (“Nimi” — blinking of an eye), Naimisharanya became the Vedic academy where Sage Veda Vyasa taught and Suta Maharishi recited the Puranas. Nearby Misrikh hosts Maharishi Dadhichi Kund.",
    howToReach: {
      nearestAirport: "Lucknow International Airport (~95 km)",
      nearestRail: "Naimisharanya (~2 km) / Sitapur Junction (~35 km)",
      roadLastMile: "Direct state highway off NH-30 (Lucknow–Sitapur–Hardoi).",
    },
    officialLinks: [
      {
        label: "UP Tourism Naimisharanya Guide",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Sitapur District Portal",
        url: "https://sitapur.nic.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_chitrakoot",
    name: "Chitrakoot Dham (Kamadgiri & Ramghat)",
    category: "scriptural_pilgrimage",
    circuitTag: "Ramayana Vanavasa Circuit",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Chitrakoot (Mandakini River, MP–UP Border)",
    lat: 25.1778,
    lng: 80.8655,
    scriptureRef: "Valmiki Ramayana (Ayodhya Kanda) · Ramcharitmanas · Padma Purana",
    deityForms: "Shri Rama, Sita & Lakshmana · Kamtanath (Kamadgiri)",
    bestSeason: "Oct — Mar (Amavasya & Deepavali)",
    annualFootfall: "~4M+ pilgrims/yr",
    summary:
      "Forested Vindhya hill sanctuary along the Mandakini River where Shri Rama, Sita Mata, and Lakshmana spent over eleven years of Vanavasa.",
    story:
      "Chronicled vividly in Valmiki Ramayana and Goswami Tulsidas’s Ramcharitmanas, Chitrakoot witnessed Bharat Milap (where Bharat received Rama’s Padukas), Anasuya Mata’s ashram at Sati Anusuya, and Tulsidas’s darshan at Ramghat.",
    howToReach: {
      nearestAirport: "Prayagraj (~120 km) / Khajuraho (~175 km)",
      nearestRail: "Chitrakoot Dham Karwi (~8 km)",
      roadLastMile: "NH-35 / Bundelkhand Expressway link into Kamadgiri Parikrama.",
    },
    officialLinks: [
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
      {
        label: "UP Tourism Official Portal",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_gaya_vishnupad",
    name: "Gaya Kshetra & Vishnupad Temple",
    category: "scriptural_pilgrimage",
    circuitTag: "Puranic Pitru-Tirtha & Moksha Kshetra",
    country: "Bharat",
    stateName: "Bihar",
    districtOrRegion: "Gaya (Phalgu / Niranjana River)",
    lat: 24.7777,
    lng: 85.0085,
    scriptureRef: "Vayu Purana (Gaya Mahatmya) · Valmiki Ramayana · Garuda Purana",
    deityForms: "Vishnu: Dharmashila Footprint · Mangala Gauri",
    bestSeason: "Sep — Mar (Pitru Paksha Mela)",
    annualFootfall: "~2M+ pilgrims/yr",
    summary:
      "Foremost Pitru-Tirtha on the Phalgu River enshrining a 40-cm rock imprint of Lord Vishnu’s foot atop Dharmashila.",
    story:
      "In the Vayu Purana’s Gaya Mahatmya, Lord Vishnu stabilized Gayasura beneath the Dharmashila stone and blessed the entire kshetra for ancestral liberation; Valmiki Ramayana recounts Shri Rama and Sita offering Pind Daan for King Dasharatha here under the Akshayavata.",
    howToReach: {
      nearestAirport: "Gaya International Airport (~10 km)",
      nearestRail: "Gaya Junction (~3 km)",
      roadLastMile: "Vishnupad Temple road above the Phalgu Rubber Dam ghat.",
    },
    officialLinks: [
      {
        label: "Bihar Tourism Official Portal",
        url: "https://tourism.bihar.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Gaya District Heritage",
        url: "https://gaya.nic.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_kurukshetra_jyotisar",
    name: "Kurukshetra: Brahma Sarovar & Jyotisar",
    category: "scriptural_pilgrimage",
    circuitTag: "Mahabharata & Bhagavad Gita Dharma Kshetra",
    country: "Bharat",
    stateName: "Haryana",
    districtOrRegion: "Kurukshetra (Saraswati Basin)",
    lat: 29.9695,
    lng: 76.8266,
    scriptureRef: "Rigveda · Shatapatha Brahmana · Mahabharata (Bhagavad Gita)",
    deityForms: "Shri Krishna (Vishwaroopa Gita Upadesha) · Brahma Sarovar",
    bestSeason: "Oct — Mar (International Gita Mahotsav & Solar Eclipse)",
    annualFootfall: "~3M+ visitors/yr",
    summary:
      "Vedic Dharma Kshetra where Lord Krishna imparted the timeless Bhagavad Gita to Arjuna beneath the immortal banyan tree at Jyotisar.",
    story:
      "Extolled since the Rigveda and Brahmanas as a sacred sacrificial plain between the Saraswati and Drishadvati rivers, Kurukshetra opens the Bhagavad Gita (“Dharmakshetre Kurukshetre”) and preserves Brahma Sarovar, Jyotisar’s ancient Vatavriksha, and Sannihit Sarovar.",
    howToReach: {
      nearestAirport: "Chandigarh Airport (~95 km) / Delhi IGI (~170 km)",
      nearestRail: "Kurukshetra Junction (~3 km)",
      roadLastMile: "NH-44 Grand Trunk Road directly via Pipli interchange.",
    },
    officialLinks: [
      {
        label: "Kurukshetra Development Board",
        url: "https://kurukshetra.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Haryana Tourism",
        url: "https://haryanatourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_pushkar_brahma",
    name: "Pushkar Tirtha & Jagatpita Brahma Mandir",
    category: "scriptural_pilgrimage",
    circuitTag: "Puranic Tirtha-Guru & Brahma Kshetra",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Pushkar, Ajmer (Aravalli Basin)",
    lat: 26.4871,
    lng: 74.5446,
    scriptureRef: "Padma Purana (Srishti Khanda) · Valmiki Ramayana · Mahabharata Vana Parva",
    deityForms: "Lord Brahma (Chaturmukha) & Devi Gayatri / Savitri",
    bestSeason: "Oct — Mar (Kartik Purnima)",
    annualFootfall: "~2M+ pilgrims/yr",
    summary:
      "Tirtha-Guru circling the sacred Pushkar Sarovar with 52 bathing ghats and one of the world’s rarest ancient temples dedicated to Lord Brahma.",
    story:
      "Per the Padma Purana, Pushkar Lake sprang where three lotus petals fell from Lord Brahma’s hand while slaying demon Vajranabha. Valmiki Ramayana records Vishwamitra’s penance here, complemented by the Manibandh Shakti Peetha on nearby Gayatri Hill.",
    howToReach: {
      nearestAirport: "Kishangarh Airport (~40 km) / Jaipur (~145 km)",
      nearestRail: "Ajmer Junction (~15 km) / Pushkar Terminus",
      roadLastMile: "NH-89 via Nag Pahar ghat pass from Ajmer.",
    },
    officialLinks: [
      {
        label: "Rajasthan Tourism Official Portal",
        url: "https://www.tourism.rajasthan.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Ajmer District Official Portal",
        url: "https://ajmer.rajasthan.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_arunachala",
    name: "Arunachala (Annamalaiyar Temple & Girivalam)",
    category: "scriptural_pilgrimage",
    circuitTag: "Pancha Bhoota Sthala (Agni — Fire)",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Tiruvannamalai (Arunachala Hill)",
    lat: 12.2319,
    lng: 79.0677,
    scriptureRef: "Skanda Purana (Arunachala Mahatmya) · Shiva Purana · Tevaram (Tirumurai)",
    deityForms: "Shiva: Arunachaleswara (Tejo Lingam) · Unnamalai Amman",
    bestSeason: "Oct — Mar (Karthigai Deepam in Nov/Dec)",
    annualFootfall: "~10M+ devotees/yr (2.5M+ on Full Moon nights)",
    summary:
      "Colossal 25-acre Pancha Bhoota temple symbolizing Agni (Fire), framed by the sacred Arunachala peak and its 14-km barefoot Girivalam path.",
    story:
      "Both Shiva Purana and Skanda Purana proclaim Arunachala as the primordial pillar of fire (Jyotir-Sthambha) whose ends Brahma and Vishnu could not fathom, cooling into a red granite mountain. Revered by the Nayanars and 20th-century Advaita sage Sri Ramana Maharshi.",
    howToReach: {
      nearestAirport: "Chennai Airport (~175 km) / Puducherry (~105 km)",
      nearestRail: "Tiruvannamalai Railway Station (~2 km)",
      roadLastMile: "NH-77 & 14 km Girivalam ring road around Arunachala Hill.",
    },
    officialLinks: [
      {
        label: "Arunachaleswarar Temple Official (TNHRCE)",
        url: "https://annamalaiyar.hrce.tn.gov.in/",
        kind: "temple_trust",
      },
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_chidambaram",
    name: "Chidambaram Thillai Nataraja Temple",
    category: "scriptural_pilgrimage",
    circuitTag: "Pancha Bhoota Sthala (Akasha — Ether)",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Chidambaram, Cuddalore",
    lat: 11.3992,
    lng: 79.6936,
    scriptureRef: "Chidambara Mahatmya · Tirumandiram · Tevaram · Patanjali Tradition",
    deityForms: "Shiva: Ananda Tandava Nataraja & Akasha Rahasyam",
    bestSeason: "Oct — Mar (Arudra Darshan & Natyanjali)",
    annualFootfall: "~2M+ visitors/yr",
    summary:
      "Golden-roofed cosmic dance sanctum (Chit Sabha) representing Akasha (Space) in the Pancha Bhoota Sthala tradition and home to the Chidambara Rahasyam.",
    story:
      "Praised across Tamil Shaiva Tirumurai hymns and Sangam traditions, sages Vyaghrapada and Patanjali witnessed Lord Shiva’s Ananda Tandava in the Thillai mangrove grove. Beside the dancing bronze stands an empty veiled space (Chidambara Rahasyam) signifying formless consciousness.",
    howToReach: {
      nearestAirport: "Puducherry (~65 km) / Tiruchirappalli (~165 km)",
      nearestRail: "Chidambaram Railway Station (~1.5 km)",
      roadLastMile: "NH-32 East Coast corridor between Puducherry and Thanjavur.",
    },
    officialLinks: [
      {
        label: "Tamil Nadu Tourism Official Portal",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_kanchipuram_saptapuri",
    name: "Kanchipuram (Ekambareswarar & Varadaraja)",
    category: "scriptural_pilgrimage",
    circuitTag: "Sapta Puri & Pancha Bhoota Sthala (Prithvi)",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Kanchipuram (Palar Basin)",
    lat: 12.8473,
    lng: 79.6997,
    scriptureRef: "Garuda Purana (Sapta Puri) · Kanchi Mahatmya · Nalayira Divya Prabandham",
    deityForms: "Shiva: Ekambaranatha (Earth) · Vishnu: Varadaraja Perumal",
    bestSeason: "Oct — Mar (Panguni Uthiram & Vaikasi Brahmotsavam)",
    annualFootfall: "~4M+ devotees/yr",
    summary:
      "Southernmost of the seven liberation cities (Sapta Puris), enshrining the Prithvi (Earth) sand Lingam under a 3,500-year-old mango tree beside Kamakshi & Varadaraja.",
    story:
      "Kanchi unites Shaiva, Vaishnava, and Shakta scriptural streams: Devi Parvati fashioned a sand Prithvi Lingam at Ekambareswarar under the sacred four-Veda mango tree, Lord Brahma performed Ashwamedha Yajna at Hastigiri (Varadaraja Perumal), and Adi Shankara consecrated Kamakshi Peetha nearby.",
    howToReach: {
      nearestAirport: "Chennai International Airport (~65 km)",
      nearestRail: "Kanchipuram Railway Station (~2 km)",
      roadLastMile: "NH-48 Chennai–Bengaluru expressway turnoff at Walajabad.",
    },
    officialLinks: [
      {
        label: "Ekambareswarar Temple Official (TNHRCE)",
        url: "https://ekambareswarar.hrce.tn.gov.in/",
        kind: "temple_trust",
      },
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_guruvayur",
    name: "Guruvayur Sree Krishna Temple",
    category: "scriptural_pilgrimage",
    circuitTag: "Bhuloka Vaikuntha & Bhagavata Tradition",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Guruvayur, Thrissur",
    lat: 10.5942,
    lng: 76.0389,
    scriptureRef: "Bhagavata Purana · Narayaneeyam (1586 CE) · Skanda Purana",
    deityForms: "Vishnu / Krishna: Guruvayurappan (Patalanjana Vigraha)",
    bestSeason: "Oct — Mar (Ekadashi & Utsavam)",
    annualFootfall: "~10M+ devotees/yr",
    summary:
      "Kerala’s celebrated “Bhuloka Vaikuntha” where Guru (Brihaspati) and Vayu installed Krishna’s four-armed Dwarka vigraha beside Rudratirtha.",
    story:
      "Rescued from the flooding of Dwarka by Brihaspati and Vayu as foretold in Krishna’s parting discourse in the Bhagavata Purana, the temple is equally renowned as the sanctuary where Melpathur Narayana Bhattathiri composed the 1,036-verse Sanskrit hymn Narayaneeyam in 1586 CE.",
    howToReach: {
      nearestAirport: "Cochin International Airport (~80 km)",
      nearestRail: "Guruvayur (~0.8 km) / Thrissur (~29 km)",
      roadLastMile: "Thrissur–Kunnamkulam–Guruvayur highway directly to East Nada.",
      permitOrYatraNote: "Traditional Kerala temple dress code observed inside Nalambalam.",
    },
    officialLinks: [
      {
        label: "Guruvayur Devaswom Official",
        url: "https://guruvayurdevaswom.in/",
        kind: "temple_trust",
      },
      {
        label: "Kerala Tourism Official Portal",
        url: "https://www.keralatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_kishkindha_anjanadri",
    name: "Kishkindha & Anjanadri Hill (Pampa Sarovar)",
    category: "scriptural_pilgrimage",
    circuitTag: "Ramayana Kishkindha Kanda Circuit",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Anegundi / Koppal (Tungabhadra River)",
    lat: 15.3516,
    lng: 76.4946,
    scriptureRef: "Valmiki Ramayana (Kishkindha Kanda) · Pampa Mahatmya · Skanda Purana",
    deityForms: "Shri Hanuman (Birthplace Hill) · Pampa Sarovar · Shabari Cave",
    bestSeason: "Oct — Feb (Hanuman Jayanti)",
    elevationOrDifficulty: "575 Steps Stone Ascent to Anjanadri Summit",
    annualFootfall: "~1.5M+ pilgrims/yr",
    summary:
      "Granite boulder kingdom across the Tungabhadra from UNESCO Hampi—birthplace of Shri Hanuman (Anjanadri) and site of Rama’s alliance with Sugriva.",
    story:
      "Across the river from Vijayanagara’s ruins lie the timeless Ramayana landmarks of the Kishkindha Kanda: Anjanadri Betta (Hanuman’s birthplace), Pampa Sarovar where Shabari awaited Shri Rama with sweet berries, Rishyamukha Hill, and Malyavanta Raghunatha temple.",
    howToReach: {
      nearestAirport: "Hubballi (~155 km) / Jindal Vijayanagar (~42 km)",
      nearestRail: "Hosapete Junction (~22 km)",
      roadLastMile: "Sanapur–Anegundi road north of the Tungabhadra bridge.",
    },
    officialLinks: [
      {
        label: "Karnataka Tourism Official Portal",
        url: "https://www.karnatakatourism.org/",
        kind: "govt_tourism",
      },
      {
        label: "Incredible India",
        url: "https://www.incredibleindia.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_sarnath",
    name: "Sarnath (Rishipatana Mrigadava)",
    category: "scriptural_pilgrimage",
    circuitTag: "Buddhist First Sermon & Ashokan Heritage",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Varanasi (10 km Northeast of Kashi)",
    lat: 25.3811,
    lng: 83.0214,
    scriptureRef: "Dhammacakkappavattana Sutta (Samyutta Nikaya) · Lalitavistara · Divyavadana",
    deityForms: "Gautama Buddha (Dharmachakra Pravartana) · Dhamek Stupa",
    bestSeason: "Oct — Mar (Buddha Purnima & Kartik)",
    annualFootfall: "~1.5M+ global visitors/yr",
    summary:
      "Quiet deer park (Mrigadava) where Gautama Buddha preached his first sermon after Enlightenment, anchored by Dhamek Stupa and the Lion Capital of Ashoka.",
    story:
      "Recorded in the Dhammacakkappavattana Sutta, the Buddha taught the Four Noble Truths and Noble Eightfold Path here to his first five disciples, launching the Sangha. Emperor Ashoka raised the Dharmarajika Stupa and polished sandstone pillar whose four-lion capital is Bharat’s national emblem.",
    howToReach: {
      nearestAirport: "Varanasi Lal Bahadur Shastri Airport (~28 km)",
      nearestRail: "Sarnath (~1 km) / Varanasi Junction (~10 km)",
      roadLastMile: "Varanasi Ring Road & Sarnath–Ashapur avenue.",
    },
    officialLinks: [
      {
        label: "Archaeological Survey of India (Sarnath)",
        url: "https://asi.nic.in/",
        kind: "unesco_asi",
      },
      {
        label: "UP Tourism Buddhist Circuit",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "sac_nasik_panchavati",
    name: "Panchavati & Godavari Ramkund (Nashik)",
    category: "scriptural_pilgrimage",
    circuitTag: "Ramayana Aranya Kanda & Kumbh Mela",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Nashik (Godavari River)",
    lat: 20.0085,
    lng: 73.7924,
    scriptureRef: "Valmiki Ramayana (Aranya Kanda) · Brahma Purana (Gautami Mahatmya)",
    deityForms: "Kalaram Mandir · Sita Gufaa · Kapaleshwar & Ramkund",
    bestSeason: "Oct — Mar (Simhastha Kumbh Mela)",
    annualFootfall: "~5M+ pilgrims/yr",
    summary:
      "Sacred five-banyan grove along the Godavari where Shri Rama, Sita, and Lakshmana built their leaf hermitage and site of the Simhastha Kumbh Mela.",
    story:
      "Immortalized in the Aranya Kanda of Valmiki Ramayana, Panchavati preserves the five ancient Vatavriksha trees, Sita Gufaa, Tapovan (named after Lakshmana’s austerities), the black-stone Kalaram Mandir, and Ramkund—where Amrita drops blessed the Godavari for the Kumbh Mela.",
    howToReach: {
      nearestAirport: "Nashik (Ozar) Airport (~22 km) / Mumbai (~165 km)",
      nearestRail: "Nashik Road Railway Station (~9 km)",
      roadLastMile: "Old Mumbai–Agra Road directly to Panchavati & Ramkund Ghats.",
    },
    officialLinks: [
      {
        label: "Maharashtra Tourism (MTDC)",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Nashik District Official Portal",
        url: "https://nashik.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_taj_mahal",
    name: "Taj Mahal & Agra Fort",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage (Golden Triangle)",
    country: "Bharat",
    stateName: "Uttar Pradesh",
    districtOrRegion: "Agra (Yamuna River)",
    lat: 27.1751,
    lng: 78.0421,
    bestSeason: "Oct — Mar (Closed Fridays)",
    annualFootfall: "~6.5M visitors/yr",
    summary:
      "Ivory-white Makrana marble mausoleum completed in 1648 CE on the Yamuna banks, crowned by Mughal pietra dura artistry.",
    story:
      "Commissioned by Emperor Shah Jahan in 1632 CE for Mumtaz Mahal, the Taj Mahal fuses Persian, Timurid, and Indian symmetry across charbagh gardens and mirror-water channels, paired upstream with the red sandstone citadel of Agra Fort.",
    howToReach: {
      nearestAirport: "Agra Airport (~13 km) / Delhi IGI (~220 km)",
      nearestRail: "Agra Cantt Railway Station (~6 km · Gatimaan/Vande Bharat)",
      roadLastMile: "Yamuna Expressway & Taj East Gate metro/EV shuttles.",
    },
    officialLinks: [
      {
        label: "ASI & Taj Official Ticketing",
        url: "https://www.tajmahal.gov.in/",
        kind: "unesco_asi",
      },
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/252",
        kind: "unesco_asi",
      },
      {
        label: "UP Tourism",
        url: "https://uptourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_hampi",
    name: "Group of Monuments at Hampi",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage (Vijayanagara)",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Vijayanagara (Tungabhadra River)",
    lat: 15.335,
    lng: 76.46,
    bestSeason: "Oct — Feb",
    annualFootfall: "~900,000 visitors/yr",
    summary:
      "Surreal granite-boulder capital of the 14th-century Vijayanagara Empire featuring Vittala’s stone chariot and Virupaksha Temple.",
    story:
      "Once one of the richest cities in the medieval world, Hampi sprawls over 4,100 hectares of sacred granite hills along the Tungabhadra River (Kishkindha of the Ramayana), preserving royal baths, lotus mahals, musical pillars, and bazaar avenues.",
    howToReach: {
      nearestAirport: "Jindal Vijayanagara (Toranagallu) Airport (~38 km) / Hubballi (~165 km)",
      nearestRail: "Hosapete Junction (~13 km)",
      roadLastMile: "NH-50 to Hosapete, then short bus/EV shuttle into Hampi Bazaar.",
    },
    officialLinks: [
      {
        label: "Karnataka Tourism",
        url: "https://karnatakatourism.org/",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/241",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "une_ajanta",
    name: "Ajanta Caves",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Waghora Gorge, Chhatrapati Sambhajinagar",
    lat: 20.5519,
    lng: 75.7033,
    bestSeason: "Oct — Mar (Closed Mondays)",
    annualFootfall: "~550,000 visitors/yr",
    summary:
      "30 horseshoe-curved rock-cut Buddhist caves preserving luminous 2nd-century BCE to 5th-century CE Vakataka frescoes.",
    story:
      "Carved into a sheer volcanic basalt amphitheater above the Waghora River, Ajanta’s chaityas and viharas safeguard Bharat’s finest surviving ancient murals—depicting Bodhisattva Padmapani and Jataka parables—rediscovered in 1819 by a British hunting party.",
    howToReach: {
      nearestAirport: "Chhatrapati Sambhajinagar (Aurangabad) Airport (~100 km) / Jalgaon (~60 km)",
      nearestRail: "Jalgaon Junction (~58 km) / Aurangabad (~102 km)",
      roadLastMile: "NH-753F to Fardapur T-point + mandatory eco-shuttle bus to cave steps.",
    },
    officialLinks: [
      {
        label: "Archaeological Survey of India (ASI)",
        url: "https://asi.nic.in/",
        kind: "unesco_asi",
      },
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/242",
        kind: "unesco_asi",
      },
      {
        label: "Maharashtra Tourism",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_ellora",
    name: "Ellora Caves (Kailasa Temple)",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Maharashtra",
    districtOrRegion: "Verul, Chhatrapati Sambhajinagar",
    lat: 20.0268,
    lng: 75.1771,
    bestSeason: "Oct — Mar (Closed Tuesdays)",
    annualFootfall: "~1.4M visitors/yr",
    summary:
      "34 Buddhist, Hindu, and Jain rock-cut sanctuaries featuring Cave 16—the monolithic Kailasa Temple carved top-down from a single cliff.",
    story:
      "Excavated between the 6th and 10th centuries CE along the Charanandri hills, Ellora’s Rashtrakuta masterpiece Kailasanatha (Cave 16) removed over 200,000 tons of solid basalt from the top down to sculpt a multi-story temple, courtyards, and life-sized elephants.",
    howToReach: {
      nearestAirport: "Chhatrapati Sambhajinagar Airport (~35 km)",
      nearestRail: "Aurangabad Railway Station (~30 km)",
      roadLastMile: "30-minute paved highway drive northwest of Aurangabad.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/243",
        kind: "unesco_asi",
      },
      {
        label: "Maharashtra Tourism",
        url: "https://www.maharashtratourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_khajuraho",
    name: "Khajuraho Group of Monuments",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Chhatarpur (Bundelkhand)",
    lat: 24.8518,
    lng: 79.9199,
    bestSeason: "Oct — Mar (Khajuraho Dance Festival in Feb)",
    annualFootfall: "~450,000 visitors/yr",
    summary:
      "Pinnacle of Chandela Nagara temple architecture (950–1050 CE), uniting Hindu and Jain sandstone spires.",
    story:
      "Constructed by the Chandela dynasty in just a century, 25 surviving temples led by Kandariya Mahadeva rise from high jagati plinths like sculpted Himalayan peaks, celebrating every facet of cosmic and human life in sandstone.",
    howToReach: {
      nearestAirport: "Khajuraho Airport (HJR, ~5 km)",
      nearestRail: "Khajuraho Railway Station (~7 km · Vande Bharat from Delhi)",
      roadLastMile: "NH-39 Bundelkhand highway.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/240",
        kind: "unesco_asi",
      },
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_konark",
    name: "Konark Sun Temple",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage (Odisha Golden Triangle)",
    country: "Bharat",
    stateName: "Odisha",
    districtOrRegion: "Konark, Puri Coast",
    lat: 19.8876,
    lng: 86.0945,
    bestSeason: "Oct — Mar (Konark Dance Festival Dec)",
    annualFootfall: "~2.8M visitors/yr",
    summary:
      "13th-century cosmic chariot of Surya carved in khondalite stone with 24 giant sundial wheels pulled by seven horses.",
    story:
      'Erected around 1250 CE by Eastern Ganga king Narasimhadeva I, the "Black Pagoda" served as a coastal landmark for mariners. Its 24 carved chariot wheels function as precision sundials measuring time to the minute.',
    howToReach: {
      nearestAirport: "Bhubaneswar Airport (~64 km)",
      nearestRail: "Puri (~35 km) / Bhubaneswar (~62 km)",
      roadLastMile: "Scenic Puri–Konark Marine Drive along the Bay of Bengal.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/246",
        kind: "unesco_asi",
      },
      {
        label: "Odisha Tourism",
        url: "https://odishatourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_dholavira",
    name: "Dholavira: A Harappan City",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage (Indus Civilization)",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Khadir Bet Island, Kutch",
    lat: 23.8866,
    lng: 70.2121,
    bestSeason: "Nov — Feb (Rann Utsav)",
    annualFootfall: "~220,000 visitors/yr",
    summary:
      "4,500-year-old Bronze Age Harappan metropolis on an island in the Great Rann of Kutch, famed for stone reservoirs and signboard script.",
    story:
      "Inhabited continuously from 3000 to 1500 BCE, Dholavira showcases sophisticated three-tier urban zoning—Citadel, Middle Town, and Lower Town—ringed by giant monsoon-harvesting stepwells and the world’s earliest monumental Indus signboard.",
    howToReach: {
      nearestAirport: "Bhuj Airport (~220 km)",
      nearestRail: "Bhuj / Bhachau Railway Station (~145 km)",
      roadLastMile:
        'Spectacular "Road to Heaven" causeway across the white salt flats from Khavda.',
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/1645",
        kind: "unesco_asi",
      },
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_ranikivav",
    name: "Rani ki Vav (Queen’s Stepwell)",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Patan",
    lat: 23.8589,
    lng: 72.1017,
    bestSeason: "Oct — Mar",
    annualFootfall: "~400,000 visitors/yr",
    summary:
      "11th-century seven-story subterranean inverted temple stepwell honored on Bharat’s INR 100 banknote.",
    story:
      "Commissioned by Queen Udayamati in memory of Chaulukya king Bhima I around 1063 CE, Rani ki Vav transforms utilitarian water harvesting into a sculptural masterpiece housing over 500 major sandstone Dashavatara and Apsara panels.",
    howToReach: {
      nearestAirport: "Ahmedabad International Airport (~128 km)",
      nearestRail: "Patan Railway Station (~4 km) / Mehsana (~55 km)",
      roadLastMile: "4-lane Ahmedabad–Mehsana–Patan highway.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/922",
        kind: "unesco_asi",
      },
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_mahabalipuram",
    name: "Group of Monuments at Mahabalipuram",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Mamallapuram, Chengalpattu Coast",
    lat: 12.6164,
    lng: 80.1994,
    bestSeason: "Nov — Feb",
    annualFootfall: "~2M visitors/yr",
    summary:
      "7th–8th century Pallava granite Shore Temple, Five Rathas monoliths, and Descent of the Ganges bas-relief by the Bay of Bengal.",
    story:
      "Port capital of the Pallava kings Narasimhavarman I and Rajasimha, Mamallapuram marks the birthplace of South Indian stone-temple architecture, transitioning from single-boulder Pancha Rathas to structural sea-facing vimanas.",
    howToReach: {
      nearestAirport: "Chennai International Airport (~55 km)",
      nearestRail: "Chengalpattu Junction (~29 km)",
      roadLastMile: "Scenic East Coast Road (ECR) south from Chennai.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/249",
        kind: "unesco_asi",
      },
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_chola_thanjavur",
    name: "Great Living Chola Temples (Brihadisvara)",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Tamil Nadu",
    districtOrRegion: "Thanjavur (Kaveri Delta)",
    lat: 10.7828,
    lng: 79.1318,
    bestSeason: "Oct — Mar",
    annualFootfall: "~2.2M visitors/yr",
    summary:
      "1010 CE Chola granite engineering marvel topped by a 66-meter hollow vimana and an 80-ton monolithic cupola.",
    story:
      "Consecrated by Emperor Rajaraja Chola I in 1010 CE in the fertile Kaveri delta, the Big Temple at Thanjavur (linked with Gangaikonda Cholapuram and Darasuram) showcases unparalleled Dravidian precision, Chola bronzes, and 1,000 years of living music and Bharatanatyam.",
    howToReach: {
      nearestAirport: "Tiruchirappalli International Airport (~58 km)",
      nearestRail: "Thanjavur Junction (~2 km)",
      roadLastMile: "NH-83 east from Tiruchirappalli.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/250",
        kind: "unesco_asi",
      },
      {
        label: "Tamil Nadu Tourism",
        url: "https://www.tamilnadutourism.tn.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_jaipur",
    name: "Jaipur Walled City & Amber Hill Fort",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage (Golden Triangle)",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Jaipur",
    lat: 26.9239,
    lng: 75.8267,
    bestSeason: "Oct — Mar",
    annualFootfall: "~4M+ visitors/yr",
    summary:
      "1727 CE grid-planned Pink City uniting Hawa Mahal, Jantar Mantar astronomical observatory, and Amber Fort.",
    story:
      "Founded by Maharaja Sawai Jai Singh II using Vastu Shastra and Silpa Shastra nine-square geometry, Jaipur’s walled bazaar streets, UNESCO Jantar Mantar sundials, and surrounding Aravalli forts exemplify Rajput urban planning.",
    howToReach: {
      nearestAirport: "Jaipur International Airport (~12 km)",
      nearestRail: "Jaipur Junction (~4 km)",
      roadLastMile: "Delhi–Mumbai Expressway (NE-4) & Jaipur Metro Pink Line to Badi Chaupar.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/1605",
        kind: "unesco_asi",
      },
      {
        label: "Rajasthan Tourism",
        url: "https://www.tourism.rajasthan.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_nalanda",
    name: "Archaeological Site of Nalanda Mahavihara",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage (Buddhist Circuit)",
    country: "Bharat",
    stateName: "Bihar",
    districtOrRegion: "Nalanda",
    lat: 25.1357,
    lng: 85.4439,
    bestSeason: "Oct — Mar",
    annualFootfall: "~550,000 visitors/yr",
    summary:
      "5th-to-12th century residential monastic university ruins that drew scholars from China, Tibet, Korea, and Central Asia.",
    story:
      "Founded under Gupta king Kumaragupta I, Nalanda housed 10,000 students and 2,000 teachers across soaring brick stupas, lecture halls, and three legendary libraries, chronicled in detail by pilgrim Xuanzang.",
    howToReach: {
      nearestAirport: "Patna Airport (~90 km) / Gaya (~75 km)",
      nearestRail: "Rajgir (~12 km) / Bakhtiyarpur (~40 km)",
      roadLastMile: "NH-20 & Buddhist Circuit express highway.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/1502",
        kind: "unesco_asi",
      },
      {
        label: "Bihar Tourism",
        url: "https://tourism.bihar.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_sanchi",
    name: "Buddhist Monuments at Sanchi",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Madhya Pradesh",
    districtOrRegion: "Raisen (Near Bhopal)",
    lat: 23.4793,
    lng: 77.7399,
    bestSeason: "Oct — Mar",
    annualFootfall: "~350,000 visitors/yr",
    summary:
      "3rd-century BCE Great Stupa commissioned by Emperor Ashoka with four intricately sculpted Satavahana torana gateways.",
    story:
      "Resting on a peaceful hilltop overlooking the Betwa valley, Sanchi represents Bharat’s oldest surviving stone architecture—spanning Mauryan brick cores, Shunga railings, Ashokan Lion Capital inscriptions, and Gupta temples.",
    howToReach: {
      nearestAirport: "Raja Bhoj Airport, Bhopal (~55 km)",
      nearestRail: "Sanchi (~1.5 km) / Vidisha (~10 km) / Bhopal (~48 km)",
      roadLastMile: "Direct NH-46 / Bhopal–Vidisha highway.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/524",
        kind: "unesco_asi",
      },
      {
        label: "Madhya Pradesh Tourism",
        url: "https://www.mptourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_hoysala",
    name: "Sacred Ensembles of the Hoysalas (Belur–Halebidu)",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Hassan",
    lat: 13.1628,
    lng: 75.8602,
    bestSeason: "Sep — Mar",
    annualFootfall: "~700,000 visitors/yr",
    summary:
      "12th-century soapstone star-plan temples at Belur, Halebidu, and Somanathapura famed for lathe-turned pillars and micro-carving.",
    story:
      "Inscribed by UNESCO in 2023, the Hoysala temples showcase chloritic schist stonework so fine it resembles carved ivory—featuring signature star-shaped platforms, madanika bracket figures, and continuous Mahabharata narrative friezes.",
    howToReach: {
      nearestAirport: "Mangaluru (~155 km) / Bengaluru (~220 km)",
      nearestRail: "Hassan Junction (~38 km)",
      roadLastMile: "NH-75 Bangalore–Hassan Expressway then 38 km north to Belur.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/1670",
        kind: "unesco_asi",
      },
      {
        label: "Karnataka Tourism",
        url: "https://karnatakatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_ramappa",
    name: "Kakatiya Rudreshwara (Ramappa) Temple",
    category: "unesco_heritage",
    circuitTag: "UNESCO World Heritage",
    country: "Bharat",
    stateName: "Telangana",
    districtOrRegion: "Palampet, Mulugu",
    lat: 18.2593,
    lng: 79.9433,
    bestSeason: "Oct — Mar",
    annualFootfall: "~350,000 visitors/yr",
    summary:
      "1213 CE Kakatiya temple featuring floating lightweight bricks in its vimana and earthquake-resilient sandbox foundations.",
    story:
      "Named unusually after its master sculptor Ramappa rather than the patron king, this sandstone Shiva sanctuary blends buoyant porous-brick towers with polished black basalt bracket dancers inspired by the Perini Shivatandavam.",
    howToReach: {
      nearestAirport: "Hyderabad RGIA (~220 km)",
      nearestRail: "Warangal / Kazipet Junction (~70 km)",
      roadLastMile: "NH-163 east from Warangal through Mulugu to Palampet.",
    },
    officialLinks: [
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/1570",
        kind: "unesco_asi",
      },
      {
        label: "Telangana Tourism",
        url: "https://tourism.telangana.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "une_kaziranga",
    name: "Kaziranga National Park & Tiger Reserve",
    category: "unesco_heritage",
    circuitTag: "UNESCO Natural World Heritage",
    country: "Bharat",
    stateName: "Assam",
    districtOrRegion: "Golaghat–Nagaon (Brahmaputra Floodplain)",
    lat: 26.5775,
    lng: 93.1711,
    bestSeason: "Nov — Apr (Closed Monsoon)",
    annualFootfall: "~320,000 safari visitors/yr",
    summary:
      "Tall elephant-grass floodplains sheltering two-thirds of the world’s Great Indian One-Horned Rhinoceroses.",
    story:
      "Protected since 1905 following Mary Curzon’s plea, Kaziranga’s alluvial wetlands host thriving populations of one-horned rhinos, wild water buffalo, swamp deer, and one of the highest Bengal tiger densities anywhere.",
    howToReach: {
      nearestAirport: "Jorhat Airport (~95 km) / Guwahati (~210 km)",
      nearestRail: "Furkating (~75 km) / Guwahati Junction (~200 km)",
      roadLastMile: "NH-715 passes directly past Kohora, Bagori, and Agoratoli safari ranges.",
      permitOrYatraNote: "Jeep & elephant safari permits booked via Assam Forest Dept portal.",
    },
    officialLinks: [
      {
        label: "Kaziranga National Park Official",
        url: "https://kaziranga.assam.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/337",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "trk_valley_of_flowers",
    name: "Valley of Flowers & Hemkund Sahib Trek",
    category: "trekking_trail",
    circuitTag: "UNESCO & Himalayan Alpine Trek",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Chamoli (Garhwal Himalaya)",
    lat: 30.728,
    lng: 79.6053,
    bestSeason: "Jul — Sep (Monsoon Bloom)",
    elevationOrDifficulty: "3,658 m (4,329 m Hemkund) · Moderate · 38 km RT",
    annualFootfall: "~25,000 trekkers/yr",
    summary:
      "UNESCO alpine meadow bursting with 500+ wildflower species including Brahma Kamal and Himalayan Blue Poppy.",
    story:
      "Documented globally by mountaineer Frank Smythe in 1931 and linked in local legend to Hanuman’s Sanjeevani quest, the glacial valley connects via Ghangaria to the high-altitude Gurudwara Sri Hemkund Sahib beside a glacial tarn.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~290 km to Govindghat)",
      nearestRail: "Rishikesh / Haridwar (~275 km)",
      roadLastMile:
        "Drive to Govindghat on Badrinath highway, shuttle to Pulna, then 10 km trek to Ghangaria base.",
      permitOrYatraNote:
        "Nanda Devi Biosphere Reserve entry ticket at Ghangaria; 6 AM–5 PM valley entry only.",
    },
    officialLinks: [
      {
        label: "Uttarakhand Tourism",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "UNESCO World Heritage",
        url: "https://whc.unesco.org/en/list/335",
        kind: "unesco_asi",
      },
    ],
  },
  {
    id: "trk_kedarkantha",
    name: "Kedarkantha Summit Snow Trek",
    category: "trekking_trail",
    circuitTag: "Himalayan Winter Trek",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Sankri, Uttarkashi (Govind Wildlife Sanctuary)",
    lat: 31.0233,
    lng: 78.1711,
    bestSeason: "Dec — Apr (Snow), May — Jun",
    elevationOrDifficulty: "3,810 m · Easy-Moderate · 20 km RT (4 Days)",
    annualFootfall: "~40,000 trekkers/yr",
    summary:
      "Bharat’s signature winter snow summit featuring 360-degree panoramas of Swargarohini, Black Peak, and Bandarpunch.",
    story:
      "Starting from the wooden pine hamlet of Sankri inside Govind Pashu Vihar National Park, the ridge climbs past frozen Juda Ka Talab lake to a summit shrine originally tied in Garhwali folklore to Shiva’s meditation before shifting to Kedarnath.",
    howToReach: {
      nearestAirport: "Jolly Grant Airport, Dehradun (~215 km to Sankri)",
      nearestRail: "Dehradun Railway Station (~195 km)",
      roadLastMile: "Mountain drive via Mussoorie/Naugaon–Purola–Mori to Sankri basecamp.",
      permitOrYatraNote: "Govind Wildlife Sanctuary entry fee at Netwar forest checkpost.",
    },
    officialLinks: [
      {
        label: "Uttarakhand Tourism",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "trk_hampta_pass",
    name: "Hampta Pass Crossover Trek",
    category: "trekking_trail",
    circuitTag: "Himalayan Crossover Trek",
    country: "Bharat",
    stateName: "Himachal Pradesh",
    districtOrRegion: "Manali to Lahaul–Chandratal",
    lat: 32.2636,
    lng: 77.3592,
    bestSeason: "Jun — Sep",
    elevationOrDifficulty: "4,270 m · Moderate · 26 km (5 Days)",
    annualFootfall: "~22,000 trekkers/yr",
    summary:
      "Dramatic ecological crossover climbing from lush Kullu pine meadows over a snowy col straight into Spiti–Lahaul’s barren desert.",
    story:
      "Historically used by Gaddi shepherds moving flocks from Kullu into summer pastures of Lahaul, the Hampta saddle connects Balu Ka Ghera to Shea Goru and onward via Atal Tunnel or Chandratal Lake.",
    howToReach: {
      nearestAirport: "Kullu–Manali (Bhuntar) Airport (~62 km)",
      nearestRail: "Joginder Nagar / Chandigarh (~310 km)",
      roadLastMile: "Cab from Manali up Jobra forest road (trailhead).",
    },
    officialLinks: [
      {
        label: "Himachal Pradesh Tourism",
        url: "https://himachaltourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "trk_roopkund",
    name: "Roopkund (Mystery Lake) Trail",
    category: "trekking_trail",
    circuitTag: "Himalayan High Altitude Trek",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Lohajung, Chamoli",
    lat: 30.2624,
    lng: 79.7318,
    bestSeason: "May — Jun, Sep — Oct",
    elevationOrDifficulty: "4,800 m · Challenging · 53 km RT",
    annualFootfall: "Regulated Alpine Trail",
    summary:
      "High glacial tarn beneath Trishul and Nanda Ghunti framed by Bharat’s grandest alpine bugyals (Bedni & Ali Bugyal).",
    story:
      "Crossing vast emerald high-altitude meadows along the sacred Nanda Devi Raj Jat route, the trail ascends past Kalu Vinayak ridge to a glacial basin famed for ancient skeletal remains studied by historians and geneticists.",
    howToReach: {
      nearestAirport: "Pantnagar Airport (~220 km) / Dehradun (~275 km)",
      nearestRail: "Kathgodam Railway Station (~200 km)",
      roadLastMile: "Drive via Haldwani–Bhimtal–Gwaldam–Dewal to Lohajung base.",
      permitOrYatraNote:
        "Check current High Court / Forest Dept alpine camping regulations for Bedni Bugyal.",
    },
    officialLinks: [
      {
        label: "Uttarakhand Tourism",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "trk_sandakphu",
    name: "Sandakphu & Singalila Ridge Trek",
    category: "trekking_trail",
    circuitTag: "Eastern Himalaya Panoramic Trek",
    country: "Bharat",
    stateName: "West Bengal",
    districtOrRegion: "Manebhanjan, Darjeeling",
    lat: 27.1064,
    lng: 88.0017,
    bestSeason: "Mar — May (Rhododendrons), Oct — Dec",
    elevationOrDifficulty: "3,636 m · Moderate · 45 km (5–6 Days)",
    annualFootfall: "~18,000 trekkers/yr",
    summary:
      "West Bengal’s highest peak offering simultaneous views of four of the world’s five highest mountains: Everest, Kanchenjunga, Lhotse, and Makalu.",
    story:
      'Straddling the Bharat–Nepal Singalila ridge inside Red Panda habitat, the trail traces old Himalayan tea-era pony paths from Manebhanjan through Tonglu and Kalipokhri to the "Sleeping Buddha" horizon of Kanchenjunga.',
    howToReach: {
      nearestAirport: "Bagdogra Airport (~90 km to Manebhanjan)",
      nearestRail: "New Jalpaiguri (NJP) Junction (~92 km)",
      roadLastMile: "Shared jeep or cab via Sukhiapokhri to Manebhanjan trailhead.",
      permitOrYatraNote:
        "Singalila National Park entry permit & mandatory local guide at Manebhanjan.",
    },
    officialLinks: [
      {
        label: "West Bengal Tourism",
        url: "https://wbtourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "trk_chadar",
    name: "Chadar Frozen Zanskar River Trek",
    category: "trekking_trail",
    circuitTag: "Trans-Himalayan Winter Expedition",
    country: "Bharat",
    stateName: "Ladakh",
    districtOrRegion: "Chilling to Nerak (Zanskar Gorge)",
    lat: 33.8612,
    lng: 77.2693,
    bestSeason: "Jan — Feb",
    elevationOrDifficulty: "3,400 m · Extreme Cold (-25 C) · 62 km",
    annualFootfall: "~3,500 expeditioners/yr",
    summary:
      'Walking directly across the frozen turquoise ice sheet ("chadar") of the Zanskar River inside towering 600 m canyon walls.',
    story:
      "For centuries the frozen winter river served as Zanskar’s sole link to Leh when mountain passes were buried in snow. Today, small guided winter expeditions camp in riverside caves past the monumental frozen Nerak waterfall.",
    howToReach: {
      nearestAirport: "Leh Kushok Bakula Rimpochee Airport (~65 km to Chilling)",
      nearestRail: "Jammu Tawi / Udhampur (winter access by air to Leh only)",
      roadLastMile:
        "48-hour Leh acclimatization required, then drive via Nimmu Sangam to Tilat Sumdo.",
      permitOrYatraNote:
        "Mandatory ALTOA/LAHDC wildlife & medical acclimatization clearance in Leh.",
    },
    officialLinks: [
      {
        label: "Ladakh Official Tourism Portal",
        url: "https://ladakh.nic.in/tourism/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "trk_dzukou",
    name: "Dzükou Valley & Japfü Peak Trek",
    category: "trekking_trail",
    circuitTag: "Northeast Biodiversity Trail",
    country: "Bharat",
    stateName: "Nagaland",
    districtOrRegion: "Viswema / Zakhama (Kohima–Manipur Border)",
    lat: 25.5572,
    lng: 94.0844,
    bestSeason: "Jun — Sep (Lilies), Nov — Feb",
    elevationOrDifficulty: "2,452 m · Moderate · 16 km RT (2 Days)",
    annualFootfall: "~20,000 trekkers/yr",
    summary:
      "Rolling dwarf-bamboo hills and meandering emerald streams famous for the endemic Dzükou Lily.",
    story:
      "Nestled along the Nagaland–Manipur watershed south of Kohima, Dzükou’s surreal velvety valleys emerge suddenly after an initial steep cloud-forest climb from Viswema or Zakhama, cared for by Angami Naga village communities.",
    howToReach: {
      nearestAirport: "Dimapur Airport (~95 km to Kohima/Viswema)",
      nearestRail: "Dimapur Railway Station (~90 km)",
      roadLastMile: "NH-2 from Kohima to Viswema resthouse, then cab to trek start.",
      permitOrYatraNote:
        "Inner Line Permit (ILP) required for non-Nagaland residents visiting Nagaland.",
    },
    officialLinks: [
      {
        label: "Nagaland Tourism",
        url: "https://tourism.nagaland.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "trk_kudremukh",
    name: "Kudremukh Peak Shola Trek",
    category: "trekking_trail",
    circuitTag: "Western Ghats Rainforest Trek",
    country: "Bharat",
    stateName: "Karnataka",
    districtOrRegion: "Chikkamagaluru (Mullodi)",
    lat: 13.2194,
    lng: 75.2528,
    bestSeason: "Sep — Feb",
    elevationOrDifficulty: "1,894 m · Moderate · 20 km RT (1 Day)",
    annualFootfall: "Capped 50–300 permits/day",
    summary:
      "Rolling Shola grassland ridges shaped like a horse’s face inside UNESCO Western Ghats biodiversity reserve.",
    story:
      'Rising abruptly above Kalasa and Bhadra river headwaters, Kudremukh ("Horse Face") winds through evergreen rainforest streams, abandoned coffee tracks, and panoramic monsoon ridges with strict daily Forest Dept hiker caps.',
    howToReach: {
      nearestAirport: "Mangaluru International Airport (~115 km)",
      nearestRail: "Mangaluru Junction (~115 km) / Hassan (~145 km)",
      roadLastMile: "Road to Kalasa / Balegal, then 4x4 jeep to Mullodi homestays.",
      permitOrYatraNote: "Online Karnataka Forest Dept eco-trail permit mandatory.",
    },
    officialLinks: [
      {
        label: "Karnataka Eco-Tourism Booking",
        url: "https://aranyavihaara.karnataka.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Karnataka Tourism",
        url: "https://karnatakatourism.org/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "nat_jim_corbett",
    name: "Jim Corbett National Park",
    category: "wildlife_nature",
    circuitTag: "Tiger Reserve & Heritage Park",
    country: "Bharat",
    stateName: "Uttarakhand",
    districtOrRegion: "Ramnagar, Nainital",
    lat: 29.53,
    lng: 78.7747,
    bestSeason: "Nov — Jun (Dhikala Zone Nov 15–Jun 15)",
    annualFootfall: "~400,000 safari guests/yr",
    summary:
      "Bharat’s oldest national park (established 1936 as Hailey National Park) along the Ramganga riverine valleys.",
    story:
      "Named after conservationist-hunter Jim Corbett, this Terai-Bhabar tiger reserve became the launchpad for Project Tiger in 1973, combining sal foothills, Dhikala grasslands, elephants, gharials, and one of Bharat’s healthiest Bengal tiger populations.",
    howToReach: {
      nearestAirport: "Pantnagar Airport (~80 km) / Delhi (~245 km)",
      nearestRail: "Ramnagar Railway Station (~12 km to Amdanda/Bijrani gates)",
      roadLastMile: "NH-9 & NH-309 via Moradabad–Kashipur directly to Ramnagar.",
      permitOrYatraNote: "Advance safari zone permits booked via Corbett Online portal.",
    },
    officialLinks: [
      {
        label: "Corbett Tiger Reserve Official Booking",
        url: "https://corbettonline.uk.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Uttarakhand Tourism",
        url: "https://uttarakhandtourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "nat_ranthambore",
    name: "Ranthambore National Park & Fort",
    category: "wildlife_nature",
    circuitTag: "Tiger Reserve & UNESCO Hill Fort",
    country: "Bharat",
    stateName: "Rajasthan",
    districtOrRegion: "Sawai Madhopur",
    lat: 26.0173,
    lng: 76.5026,
    bestSeason: "Oct — Jun",
    annualFootfall: "~550,000 visitors/yr",
    summary:
      "Dramatic dry-deciduous tiger reserve where royal Bengal tigers prowl lakeside ruins beneath the UNESCO 10th-century Ranthambore Fort.",
    story:
      "Where the Aravallis meet the Vindhyas, the ancient Chauhan stronghold of Ranthambore (UNESCO Hill Forts of Rajasthan) overlooks Padam Talao and Malik Talao—the world-famous open hunting lakes of Ranthambore’s photographed tigers.",
    howToReach: {
      nearestAirport: "Jaipur International Airport (~155 km)",
      nearestRail: "Sawai Madhopur Junction (~12 km on Delhi–Mumbai trunk rail)",
      roadLastMile: "Delhi–Mumbai Expressway (NE-4) exit directly to Sawai Madhopur.",
      permitOrYatraNote: "Zones 1–10 Gypsy/Canter permits booked via Rajasthan SSO FMDSS portal.",
    },
    officialLinks: [
      {
        label: "Rajasthan Forest Dept Safari Booking",
        url: "https://fmdss.forest.rajasthan.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Rajasthan Tourism",
        url: "https://www.tourism.rajasthan.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "nat_gir",
    name: "Gir National Park (Sasan Gir)",
    category: "wildlife_nature",
    circuitTag: "Asiatic Lion Sanctuary",
    country: "Bharat",
    stateName: "Gujarat",
    districtOrRegion: "Sasan Gir, Junagadh",
    lat: 21.1243,
    lng: 70.8242,
    bestSeason: "Oct — Jun (Closed Jun 16 – Oct 15)",
    annualFootfall: "~750,000 visitors/yr",
    summary:
      "Sole remaining natural home of the wild Asiatic Lion on Earth across Saurashtra’s teak and thorny scrub valleys.",
    story:
      "Rescued from fewer than two dozen individuals at the turn of the 20th century through Nawab of Junagadh and post-independence conservation, Gir now sustains over 670 wild Asiatic lions coexisting alongside Maldhari pastoralists.",
    howToReach: {
      nearestAirport: "Keshod Airport (~70 km) / Rajkot (~160 km) / Diu (~95 km)",
      nearestRail: "Sasan Gir (~1 km) / Junagadh Junction (~60 km)",
      roadLastMile: "NH-51 & Junagadh–Veraval link road to Sinh Sadan.",
      permitOrYatraNote:
        "Gir Jungle Trail & Devalia Safari permits booked online at Girlion portal.",
    },
    officialLinks: [
      {
        label: "Gir National Park Official Booking",
        url: "https://girlion.gujarat.gov.in/",
        kind: "govt_tourism",
      },
      {
        label: "Gujarat Tourism Official Portal",
        url: "https://www.gujarattourism.com/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "nat_andaman",
    name: "Andaman Islands (Swaraj Dweep & Cellular Jail)",
    category: "wildlife_nature",
    circuitTag: "Island Marine & Freedom Heritage",
    country: "Bharat",
    stateName: "Andaman & Nicobar Islands",
    districtOrRegion: "Sri Vijaya Puram (Port Blair) & Havelock",
    lat: 11.9761,
    lng: 92.9876,
    bestSeason: "Oct — May",
    annualFootfall: "~600,000 visitors/yr",
    summary:
      "Emerald Bay of Bengal archipelago pairing Radhanagar coral beaches with the historic Cellular Jail National Memorial.",
    story:
      "Stretching across volcanic coral reefs in the Andaman Sea, the islands preserve both Bharat’s Kala Pani freedom-struggle monument at Cellular Jail (1906) and vibrant tropical marine ecosystems across Swaraj Dweep (Havelock) and Shaheed Dweep.",
    howToReach: {
      nearestAirport: "Veer Savarkar International Airport, Sri Vijaya Puram (Port Blair)",
      nearestRail:
        "No rail link; accessible by direct flights from Chennai, Kolkata, Delhi & Bengaluru.",
      roadLastMile:
        "High-speed govt & private catamarans (90 min) from Haddo Jetty to Swaraj Dweep.",
    },
    officialLinks: [
      {
        label: "Andaman & Nicobar Tourism",
        url: "https://www.andamantourism.gov.in/",
        kind: "govt_tourism",
      },
    ],
  },
  {
    id: "nat_munnar_periyar",
    name: "Western Ghats: Munnar & Periyar Reserve",
    category: "wildlife_nature",
    circuitTag: "UNESCO Western Ghats & Spice Highlands",
    country: "Bharat",
    stateName: "Kerala",
    districtOrRegion: "Idukki (Cardamom Hills)",
    lat: 9.6031,
    lng: 77.1615,
    bestSeason: "Sep — May",
    annualFootfall: "~1.2M visitors/yr",
    summary:
      "Mist-covered High Range tea estates, Nilgiri Tahr habitats, and Periyar’s elephant-lined reservoir in the Cardamom Hills.",
    story:
      "Part of the UNESCO Western Ghats biodiversity hotspot, the High Ranges rise from Periyar Lake’s bamboo groves to Eravikulam’s Anamudi summit (2,695 m—highest peak south of the Himalayas), blooming once every 12 years with purple Neelakurinji.",
    howToReach: {
      nearestAirport:
        "Cochin International Airport (~110 km to Munnar / 145 km to Thekkady) / Madurai (~140 km)",
      nearestRail: "Ernakulam (~130 km) / Kottayam (~110 km)",
      roadLastMile: "NH-85 Kochi–Munnar–Madurai hill highway.",
    },
    officialLinks: [
      {
        label: "Kerala Tourism Official Portal",
        url: "https://www.keralatourism.org/",
        kind: "govt_tourism",
      },
      {
        label: "Periyar Tiger Reserve Official",
        url: "https://www.periyartigerreserve.org/",
        kind: "govt_tourism",
      },
    ],
  },
];
