import type { ResourceBelt } from "@/lib/schemas";

export const RESOURCE_BELTS: ResourceBelt[] = [
  {
    id: "belt_chota_nagpur_minerals",
    name: "Chota Nagpur & Odisha Mineral Basin",
    beltType: "mineral_energy",
    commodities: ["Iron Ore", "Coking & Thermal Coal", "Bauxite", "Manganese"],
    states: ["Jharkhand", "Odisha", "Chhattisgarh", "West Bengal"],
    summary:
      "India's primary ferrous and metallic mineral heartland, anchoring integrated steel, aluminium smelting, and eastern power generation.",
    keyOutputLabel: "60%+ of India's iron ore & coal reserves",
    linkedNodeIds: [
      "res_chota_nagpur_ore",
      "res_bailadila_bhilai_cg",
      "ind_jamshedpur_rourkela",
      "ind_kalinganagar_angul",
      "port_paradip",
      "port_vizag",
    ],
    coordinates: [
      [
        [83.1, 23.8],
        [86.9, 23.9],
        [87.2, 22.1],
        [86.1, 20.4],
        [83.6, 20.3],
        [82.2, 21.8],
        [83.1, 23.8],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ibm_minerals"],
      asOfYear: 2024,
      methodNote: "Macro regional mineral envelope generalized from IBM mineral belt reports.",
    },
  },
  {
    id: "belt_indo_gangetic_grain",
    name: "Indo-Gangetic Staple Grain & Dairy Belt",
    beltType: "crop_grain",
    commodities: ["Wheat", "Paddy Rice", "Dairy", "Sugarcane"],
    states: ["Punjab", "Haryana", "Uttar Pradesh", "Bihar"],
    summary:
      "Irrigated alluvial basin supplying India's public grain reserves, northern flour/rice milling, and high-density rural labor to industrial belts.",
    keyOutputLabel: "Core national wheat & rice surplus",
    linkedNodeIds: [
      "res_punjab_grain",
      "ind_ludhiana_textile",
      "city_delhi_ncr",
      "ind_kanpur_agro_leather",
    ],
    coordinates: [
      [
        [74.2, 32.1],
        [77.8, 30.8],
        [81.8, 28.4],
        [84.9, 26.8],
        [85.2, 25.1],
        [80.2, 25.8],
        [76.1, 28.6],
        [74.0, 30.2],
        [74.2, 32.1],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb"],
      asOfYear: 2024,
    },
  },
  {
    id: "belt_deccan_cotton_sugar",
    name: "Western Deccan & Saurashtra Cotton–Sugar Belt",
    beltType: "cotton_sugar",
    commodities: ["Cotton", "Sugarcane", "Oilseeds"],
    states: ["Gujarat", "Maharashtra"],
    summary:
      "Black-soil agricultural core feeding India's western spinning mills, synthetic-cotton textile clusters in Surat/Ahmedabad, and cooperative sugar mills.",
    keyOutputLabel: "Leading cotton & sugar industrial feedstock zone",
    linkedNodeIds: [
      "res_saurashtra_cotton",
      "ind_surat_textile_diamond",
      "ind_ahmedabad_vadodara",
      "port_mundra",
    ],
    coordinates: [
      [
        [69.4, 22.9],
        [73.4, 23.6],
        [78.2, 21.6],
        [77.8, 19.2],
        [74.1, 17.6],
        [72.6, 20.6],
        [70.1, 21.1],
        [69.4, 22.9],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb"],
      asOfYear: 2024,
    },
  },
  {
    id: "belt_sahyadri_horticulture",
    name: "Sahyadri & Nashik Export Horticulture Belt",
    beltType: "horticulture",
    commodities: ["Table Grapes", "Onions", "Pomegranates", "Alphonso Mango"],
    states: ["Maharashtra"],
    summary:
      "High-value fruit and vegetable belt clustered around Nashik and Western Maharashtra, directly tied to JNPT cold-chain exports.",
    keyOutputLabel: "70%+ of India's table grape exports",
    linkedNodeIds: ["res_nashik_horti", "ind_pune_chakan_auto", "port_jnpt", "city_mumbai_mmr"],
    coordinates: [
      [
        [73.2, 20.8],
        [74.9, 20.7],
        [75.1, 18.8],
        [73.8, 17.3],
        [72.9, 18.4],
        [73.2, 20.8],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb"],
      asOfYear: 2024,
    },
  },
  {
    id: "belt_assam_dooars_tea",
    name: "Brahmaputra Valley & Dooars Tea Belt",
    beltType: "plantation_spice",
    commodities: ["Assam CTC Tea", "Darjeeling Orthodox Tea", "Timber & Bamboo"],
    states: ["Assam", "West Bengal"],
    summary:
      "India's largest tea-producing plantation corridor running from Upper Assam through the Dooars funnel into Kolkata auction and Haldia port.",
    keyOutputLabel: "Over 50% of India's tea production",
    linkedNodeIds: [
      "res_upper_assam_tea",
      "res_dooars_tea",
      "edu_iit_guwahati",
      "city_kolkata_haldia",
    ],
    coordinates: [
      [
        [88.1, 27.1],
        [91.8, 26.8],
        [95.6, 27.9],
        [95.4, 26.7],
        [92.1, 25.9],
        [88.4, 26.4],
        [88.1, 27.1],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["tea_coffee_boards"],
      asOfYear: 2024,
    },
  },
  {
    id: "belt_western_ghats_plantation",
    name: "Malabar, Coorg & Nilgiri Plantation Belt",
    beltType: "plantation_spice",
    commodities: ["Coffee", "Black Pepper & Cardamom", "Natural Rubber", "Nilgiri Tea"],
    states: ["Kerala", "Karnataka", "Tamil Nadu"],
    summary:
      "High-value export plantation arc along the southern Western Ghats supplying Cochin spice exchanges, Bengaluru roasters, and Coimbatore industry.",
    keyOutputLabel: "70%+ of India's coffee & spice exports",
    linkedNodeIds: [
      "res_malabar_spices",
      "port_cochin",
      "ind_tiruppur_coimbatore",
      "ind_bengaluru_tech_aero",
    ],
    coordinates: [
      [
        [75.1, 13.4],
        [76.8, 12.6],
        [77.3, 10.6],
        [77.2, 8.6],
        [76.2, 9.5],
        [75.4, 11.7],
        [75.1, 13.4],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["tea_coffee_boards"],
      asOfYear: 2024,
    },
  },
  {
    id: "belt_singrauli_korba_energy",
    name: "Singrauli–Korba Thermal Coal & Aluminium Basin",
    beltType: "mineral_energy",
    commodities: ["Thermal Coal", "Bauxite", "Captive Power"],
    states: ["Madhya Pradesh", "Uttar Pradesh", "Chhattisgarh"],
    summary:
      "Central India's pithead power and aluminium smelting corridor feeding northern industrial demand and eastern heavy-metal value chains.",
    keyOutputLabel: "Major pithead thermal & aluminium belt",
    linkedNodeIds: ["res_singrauli_coal", "ind_kalinganagar_angul"],
    coordinates: [
      [
        [81.3, 24.5],
        [83.5, 24.4],
        [83.7, 22.1],
        [81.8, 21.8],
        [81.3, 24.5],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ibm_minerals"],
      asOfYear: 2024,
    },
  },
  {
    id: "belt_coastal_andhra_aqua",
    name: "Krishna–Godavari Delta Rice & Aquaculture Belt",
    beltType: "crop_grain",
    commodities: ["Shrimp Aquaculture", "Paddy Rice", "Natural Gas"],
    states: ["Andhra Pradesh"],
    summary:
      "India's premier coastal aquaculture export zone paired with fertile delta grain output feeding Visakhapatnam and Kakinada marine terminals.",
    keyOutputLabel: "Largest shrimp aquaculture export belt",
    linkedNodeIds: ["res_coastal_andhra_aqua", "port_vizag", "ind_vizag_pharma_steel"],
    coordinates: [
      [
        [80.2, 16.0],
        [82.4, 17.3],
        [82.7, 16.7],
        [80.8, 15.6],
        [80.2, 16.0],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb"],
      asOfYear: 2024,
    },
  },
  {
    id: "tour_up_spiritual_heritage",
    name: "UP Spiritual & Mughal Heritage Circuit",
    beltType: "tourism_circuit",
    commodities: ["Religious & Heritage Tourism", "Agra–Varanasi–Ayodhya", "Hospitality & Rail"],
    states: ["Uttar Pradesh"],
    summary:
      "India's #1 domestic tourism engine (646.8M domestic + 2.27M foreign visits in 2024), anchoring aviation, expressway hospitality, and handicraft economies from Agra to Varanasi and Ayodhya.",
    keyOutputLabel: "646.8M domestic · 2.27M foreign visits (2024)",
    linkedNodeIds: ["city_delhi_ncr", "ind_kanpur_agro_leather", "edu_bhu_varanasi"],
    coordinates: [
      [
        [77.8, 27.6],
        [81.8, 27.2],
        [83.3, 25.5],
        [82.6, 25.0],
        [78.0, 26.8],
        [77.8, 27.6],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ministry_tourism_india"],
      asOfYear: 2024,
      methodNote: "Circuit footprint enclosing Agra–Lucknow–Ayodhya–Prayagraj–Varanasi corridor.",
    },
  },
  {
    id: "tour_rajasthan_golden_triangle",
    name: "Golden Triangle & Mewar Heritage Circuit",
    beltType: "tourism_circuit",
    commodities: ["Heritage Palaces", "Inbound Foreign Tourism", "Gem & Craft Retail"],
    states: ["Rajasthan", "Delhi (NCT)"],
    summary:
      "Anchors northern India's international leisure itineraries from Delhi-NCR through Jaipur, Jodhpur, and Udaipur—driving boutique hospitality, wedding GVA, and artisan exports.",
    keyOutputLabel: "179M+ domestic · 1.70M+ foreign visits",
    linkedNodeIds: ["city_delhi_ncr", "edu_bits_pilani", "edu_iim_udaipur"],
    coordinates: [
      [
        [70.8, 27.2],
        [77.2, 28.5],
        [76.4, 26.2],
        [73.8, 24.5],
        [70.8, 27.2],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ministry_tourism_india"],
      asOfYear: 2024,
    },
  },
  {
    id: "tour_kerala_backwaters_wellness",
    name: "Kerala Backwaters, Wellness & Coastal Circuit",
    beltType: "tourism_circuit",
    commodities: ["Backwaters & Eco-Tourism", "Ayurveda Wellness", "International Arrivals"],
    states: ["Kerala"],
    summary:
      "High per-visitor yield hospitality circuit stretching from Kochi and Munnar tea hills through Alleppey backwaters to Kovalam.",
    keyOutputLabel: "22.25M domestic · 0.74M foreign visits (2024)",
    linkedNodeIds: ["port_cochin", "port_vizhinjam", "res_malabar_spices"],
    coordinates: [
      [
        [75.6, 11.4],
        [77.1, 10.4],
        [77.1, 8.4],
        [76.1, 9.4],
        [75.6, 11.4],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ministry_tourism_india"],
      asOfYear: 2024,
    },
  },
  {
    id: "tour_konkan_goa_western",
    name: "Mumbai–Goa Konkan Coastal & Heritage Circuit",
    beltType: "tourism_circuit",
    commodities: ["Beach & Leisure Tourism", "Inbound Air Gateways", "MICE & Cruise"],
    states: ["Maharashtra", "Goa"],
    summary:
      "Pairs Maharashtra (#1 in Foreign Tourist Visits at 3.71M via Mumbai gateways & Ajanta–Ellora) with Goa's dense high-spending beach hospitality belt.",
    keyOutputLabel: "MH #1 FTV (3.71M) + Goa (9.94M dom / 0.47M FTV)",
    linkedNodeIds: ["city_mumbai_mmr", "ind_goa_verna_pharma", "port_jnpt"],
    coordinates: [
      [
        [72.6, 19.2],
        [73.9, 19.0],
        [74.2, 15.2],
        [73.6, 15.3],
        [72.6, 19.2],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ministry_tourism_india"],
      asOfYear: 2024,
    },
  },
  {
    id: "tour_himalayan_spiritual_eco",
    name: "Himalayan Spiritual, Eco & Winter Tourism Belt",
    beltType: "tourism_circuit",
    commodities: ["Mountain Hospitality", "Pilgrimage Circuits", "Eco-Adventure"],
    states: ["Uttarakhand", "Himachal Pradesh", "Jammu & Kashmir"],
    summary:
      "Major northern services earner uniting Uttarakhand Char Dham/Rishikesh (60.9M visits) with Himachal hill towns (18.0M) and Kashmir alpine tourism.",
    keyOutputLabel: "~100M+ combined Himalayan visits (2024)",
    linkedNodeIds: ["edu_iit_roorkee", "ind_baddi_pharma", "res_kashmir_horti_tourism"],
    coordinates: [
      [
        [74.2, 34.4],
        [79.9, 30.8],
        [80.2, 29.4],
        [77.5, 29.9],
        [76.1, 32.0],
        [74.2, 34.4],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ministry_tourism_india"],
      asOfYear: 2024,
    },
  },
  {
    id: "belt_konkan_orchard",
    name: "Konkan Coastal Orchard & Spice Belt",
    beltType: "horticulture",
    commodities: ["Alphonso Mango", "Cashew", "Kokum", "Spices"],
    states: ["Maharashtra"],
    summary:
      "Coastal orchard and cashew belt along Ratnagiri and Sindhudurg, linking GI-tagged Alphonso harvests toward Navi Mumbai Airport cargo and JNPT.",
    keyOutputLabel: "240K MT high-value coastal fruit & cashew",
    linkedNodeIds: ["agr_ratnagiri_orchard", "air_navi_mumbai", "port_jnpt"],
    coordinates: [
      [
        [73.22, 17.78],
        [73.65, 17.75],
        [73.85, 16.15],
        [73.5, 16.25],
        [73.22, 17.78],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb"],
      asOfYear: 2025,
    },
  },
  {
    id: "belt_salem_cauvery",
    name: "Salem–Cauvery Mineral & Agro Heartland",
    beltType: "mineral_energy",
    commodities: ["Turmeric", "Cauvery Paddy", "Magnesite", "Iron Ore"],
    states: ["Tamil Nadu"],
    summary:
      "Balanced agro-mineral corridor uniting Erode turmeric and Cauvery basin agriculture with Salem magnesite/steel foundries and Hosur–Coimbatore engineering.",
    keyOutputLabel: "2.4M MT mineral & agro base",
    linkedNodeIds: ["agr_cauvery_agro", "ind_coimbatore_msme", "ind_hosur_ev"],
    coordinates: [
      [
        [77.75, 12.02],
        [78.75, 12.05],
        [78.85, 10.95],
        [77.6, 11.05],
        [77.75, 12.02],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb", "ibm_minerals"],
      asOfYear: 2025,
    },
  },
  {
    id: "belt_kashmir_temperate",
    name: "Kashmir Valley Temperate Apple & Saffron Belt",
    beltType: "horticulture",
    commodities: ["Kashmir Apple", "Pampore Saffron (GI)", "Walnuts", "Cherries"],
    states: ["Jammu & Kashmir"],
    summary:
      "India's premier temperate fruit and saffron basin accounting for over three-quarters of national apple output and linked to northern cold-chain corridors.",
    keyOutputLabel: "2.1M MT temperate fruit · 75%+ India apples",
    linkedNodeIds: ["agr_kashmir_horticulture", "ind_ludhiana_textile"],
    coordinates: [
      [
        [74.15, 34.45],
        [75.5, 34.4],
        [75.45, 33.45],
        [74.2, 33.5],
        [74.15, 34.45],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb"],
      asOfYear: 2025,
    },
  },
  {
    id: "belt_mithila_litchi",
    name: "Mithila–Gandak Makhana & Litchi Basin",
    beltType: "horticulture",
    commodities: ["Mithila Makhana (GI)", "Shahi Litchi (GI)", "Maize", "Mango"],
    states: ["Bihar"],
    summary:
      "High-value specialty aquatic-horticulture bowl producing 85%+ of India's Makhana and Shahi Litchi, anchoring emerging cold-chain and food-processing parks.",
    keyOutputLabel: "480K MT specialty agro · 85%+ India Makhana",
    linkedNodeIds: ["agr_muzaffarpur_litchi", "log_varanasi_nw1"],
    coordinates: [
      [
        [84.7, 26.62],
        [86.45, 26.38],
        [86.6, 25.65],
        [84.75, 25.65],
        [84.7, 26.62],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb"],
      asOfYear: 2025,
    },
  },
  {
    id: "belt_malwa_soy_pulses",
    name: "Malwa Soybean, Pulses & Agro Basin",
    beltType: "crop_grain",
    commodities: ["Soyabean", "Chickpea & Tur Pulses", "Durum Wheat", "Maize"],
    states: ["Madhya Pradesh"],
    summary:
      "Central India's primary protein-pulse and oilseed bowl feeding Pithampur food-processing parks and the Delhi–Mumbai Expressway.",
    keyOutputLabel: "6.8M MT oilseed & pulses (#1 India Pulses)",
    linkedNodeIds: ["res_malwa_pulses_soya", "ind_indore_pithampur", "ind_pithampur_indore"],
    coordinates: [
      [
        [74.95, 23.95],
        [76.9, 24.0],
        [76.8, 22.15],
        [74.85, 22.25],
        [74.95, 23.95],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["economic_survey_2025_26", "agri_des_nhb"],
      asOfYear: 2025,
    },
  },
  {
    id: "belt_thar_solar_petrochem",
    name: "Thar Utility Solar, Gypsum & Petrochem Basin",
    beltType: "mineral_energy",
    commodities: ["Utility Solar (Bhadla)", "Barmer Crude", "Gypsum", "Cumin & Guar"],
    states: ["Rajasthan"],
    summary:
      "Arid clean-energy, hydrocarbon, and arid-spice powerhouse hosting ultra-mega solar parks, Pachpadra refinery-petrochem, and cumin/guar cultivation.",
    keyOutputLabel: "18+ GW solar + 9 MMTPA Pachpadra refinery",
    linkedNodeIds: ["ind_barmer_petrochem", "port_mundra"],
    coordinates: [
      [
        [70.45, 27.62],
        [73.1, 27.55],
        [72.95, 25.32],
        [71.05, 25.45],
        [70.45, 27.62],
      ],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ibm_minerals", "pib_infra"],
      asOfYear: 2025,
    },
  },
];
