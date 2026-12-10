import { EXPANDED_ECONOMIC_FLOWS } from "@/data/expandedFlows";
import { FLOW_OBSERVATIONS } from "@/data/observations";
import type { EconomicFlow } from "@/lib/schemas";

/**
 * Field-level honesty normalization, applied once at export so every flow
 * carries an explicit magnitude status. The *linkage* may be sourced while
 * its *magnitude* (weight/volumeLabel) remains modeled unless a numeric
 * FlowObservation backs it. Flows without a method note get a default note
 * stating exactly that — no magnitude is ever silently upgraded.
 */
const DEFAULT_FLOW_METHOD_NOTE =
  "Structural linkage inferred from published facility/resource locations; weight is an editorial 1-100 rank for display scaling, not a measured shipment volume.";

const flowsWithNumericObservation = new Set(
  FLOW_OBSERVATIONS.filter((fo) => fo.value !== undefined).map((fo) => fo.economicFlowId),
);

function normalizeFlow(flow: EconomicFlow): EconomicFlow {
  const hasNumericObservation = flowsWithNumericObservation.has(flow.id);
  const magnitudeStatus =
    flow.magnitudeStatus ??
    (hasNumericObservation
      ? (FLOW_OBSERVATIONS.find((fo) => fo.economicFlowId === flow.id && fo.value !== undefined)
          ?.status ?? "estimated")
      : "modeled");
  return {
    ...flow,
    magnitudeStatus,
    provenance: {
      ...flow.provenance,
      methodNote: flow.provenance.methodNote ?? DEFAULT_FLOW_METHOD_NOTE,
    },
  };
}

const BASE_ECONOMIC_FLOWS: EconomicFlow[] = [
  // ==========================================
  // RESOURCE -> INDUSTRY (Primary to Value-Add)
  // ==========================================
  {
    id: "flow_ore_to_jamshedpur",
    sourceId: "res_chota_nagpur_ore",
    targetId: "ind_jamshedpur_rourkela",
    flowType: "resource_to_industry",
    sector: "iron_steel",
    weight: 95,
    volumeLabel: "High-tonnage iron ore & coking coal feed",
    description:
      "Short-haul rail runs move Singhbhum–Keonjhar hematite iron ore and coal directly into blast furnaces at Jamshedpur, Rourkela, and Bokaro.",
    viaCorridorId: "corr_mumbai_howrah_rail",
    provenance: {
      confidence: "sourced",
      sourceIds: ["ibm_minerals"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_ore_to_angul",
    sourceId: "res_chota_nagpur_ore",
    targetId: "ind_kalinganagar_angul",
    flowType: "resource_to_industry",
    sector: "metals_aluminium",
    weight: 86,
    volumeLabel: "Odisha ore, bauxite & coal smelter input",
    description:
      "Minerals and captive thermal coal power primary aluminium smelting and coastal steelmaking across Angul and Kalinganagar.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["ibm_minerals"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_tea_to_dooars_kolkata",
    sourceId: "res_upper_assam_tea",
    targetId: "city_kolkata_haldia",
    flowType: "resource_to_industry",
    sector: "tea_plantations",
    weight: 74,
    volumeLabel: "Brahmaputra valley tea -> Kolkata auction & Haldia docks",
    description:
      "Bulk Assam tea transits through the Siliguri corridor and Gangetic rail spine into Kolkata blending houses and Haldia export terminals.",
    waypoints: [
      [91.74, 26.14],
      [88.43, 26.72],
      [88.0, 24.8],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["tea_coffee_boards"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_cotton_to_surat_ahm",
    sourceId: "res_saurashtra_cotton",
    targetId: "ind_surat_textile_diamond",
    flowType: "resource_to_industry",
    sector: "textiles",
    weight: 78,
    volumeLabel: "Saurashtra raw cotton -> Gujarat spinning & weaving",
    description:
      "Saurashtra cotton feeds spinning mills across Ahmedabad and Surat's textile-processing complexes.",
    waypoints: [[72.15, 21.76]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["agri_des_nhb", "gravity_flow_model"],
      asOfYear: 2024,
      methodNote:
        "Regional cotton production-to-mill flow estimated from state ginning concentration.",
    },
  },
  {
    id: "flow_cotton_to_tiruppur",
    sourceId: "res_saurashtra_cotton",
    targetId: "ind_tiruppur_coimbatore",
    flowType: "resource_to_industry",
    sector: "textiles",
    weight: 72,
    volumeLabel: "Western cotton bales -> Tamil Nadu spinning & knitwear",
    description:
      "Long-haul highway and rail shipments supply western cotton to Coimbatore spinners and Tiruppur knitwear exporters.",
    waypoints: [
      [73.85, 18.75],
      [76.5, 14.5],
    ],
    provenance: {
      confidence: "modeled",
      sourceIds: ["agri_des_nhb", "gravity_flow_model"],
      asOfYear: 2024,
      methodNote: "Inter-state cotton yarn supply inferred from regional textile capacity.",
    },
  },
  {
    id: "flow_barmer_to_jamnagar",
    sourceId: "res_barmer_energy",
    targetId: "ind_jamnagar_refinery",
    flowType: "resource_to_industry",
    sector: "hydrocarbons",
    weight: 80,
    volumeLabel: "Onshore crude heated pipeline -> Jamnagar refining",
    description:
      "Barmer crude flows south via dedicated heated pipeline straight into Gujarat's coastal refining complexes.",
    waypoints: [[71.1, 23.8]],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ibm_minerals"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_grain_to_ncr",
    sourceId: "res_punjab_grain",
    targetId: "city_delhi_ncr",
    flowType: "resource_to_industry",
    sector: "food_supply",
    weight: 84,
    volumeLabel: "Northern grain & dairy -> NCR food processing & EDFC",
    description:
      "Surplus wheat, rice, and dairy flow continuously into NCR processing hubs and onto the Eastern DFC rail trunk.",
    viaCorridorId: "corr_edfc",
    provenance: {
      confidence: "derived",
      sourceIds: ["agri_des_nhb", "dfccil_status"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_nashik_to_pune_jnpt",
    sourceId: "res_nashik_horti",
    targetId: "port_jnpt",
    flowType: "resource_to_industry",
    sector: "horticulture_export",
    weight: 79,
    volumeLabel: "Reefer horticulture -> JNPT cold export terminals",
    description:
      "Table grapes, onions, and processed produce move across the Western Ghats via NH-160/Samruddhi to JNPT reefer berths.",
    viaCorridorId: "corr_samruddhi",
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb", "ipa_ports"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_malabar_to_cochin",
    sourceId: "res_malabar_spices",
    targetId: "port_cochin",
    flowType: "resource_to_industry",
    sector: "spices_coffee",
    weight: 76,
    volumeLabel: "Western Ghats spices, coffee & rubber -> Cochin exchange",
    description:
      "Cardamom, pepper, and coffee move down Western Ghat routes to Cochin spice grading and container terminals.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["tea_coffee_boards", "ipa_ports"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_andhra_aqua_to_vizag",
    sourceId: "res_coastal_andhra_aqua",
    targetId: "port_vizag",
    flowType: "resource_to_industry",
    sector: "seafood_export",
    weight: 70,
    volumeLabel: "Delta frozen shrimp -> Visakhapatnam reefer export",
    description:
      "Coastal Andhra processing plants ship frozen aquaculture containers north to Vizag deep-water berths.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb", "ipa_ports"],
      asOfYear: 2024,
    },
  },

  // ==========================================
  // INDUSTRY -> GATEWAY / METROS (Goods & Exports)
  // ==========================================
  {
    id: "flow_steel_to_pune_chennai",
    sourceId: "ind_jamshedpur_rourkela",
    targetId: "ind_pune_chakan_auto",
    flowType: "goods_to_gateway",
    sector: "steel_to_auto",
    weight: 82,
    volumeLabel: "Automotive flat steel -> Pune engineering & assembly",
    description:
      "Eastern rolled steel coils feed western automotive stamping and forging plants along central rail corridors.",
    viaCorridorId: "corr_mumbai_howrah_rail",
    waypoints: [[79.05, 21.07]],
    evidenceIds: ["evid_mh_steel_supply_modeled"],
    provenance: {
      confidence: "modeled",
      sourceIds: ["ibm_minerals", "siam_acma_auto", "gravity_flow_model"],
      asOfYear: 2024,
      methodNote: "Modeled steel-to-auto corridor weight along central trunk.",
    },
  },
  {
    id: "flow_steel_to_paradip",
    sourceId: "ind_kalinganagar_angul",
    targetId: "port_paradip",
    flowType: "goods_to_gateway",
    sector: "metals_export",
    weight: 90,
    volumeLabel: "Finished steel, aluminium & pellets -> Paradip Port",
    description:
      "High-volume rail evacuation connects Odisha smelters directly to Paradip deep-draft bulk berths.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["ipa_ports", "ibm_minerals"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_ncr_to_mundra_wdfc",
    sourceId: "ind_gurugram_manesar",
    targetId: "port_mundra",
    flowType: "goods_to_gateway",
    sector: "wdfc_container_freight",
    weight: 92,
    volumeLabel: "Double-stack WDFC container freight -> Mundra Port",
    description:
      "Northern auto, consumer goods, and ICD containers ride the Western DFC straight to Gujarat's deep-water port.",
    viaCorridorId: "corr_wdfc",
    waypoints: [
      [75.15, 26.9],
      [72.42, 24.17],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["dfccil_status", "ipa_ports"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_gujarat_to_mundra",
    sourceId: "ind_ahmedabad_vadodara",
    targetId: "port_mundra",
    flowType: "goods_to_gateway",
    sector: "chemicals_pharma_export",
    weight: 88,
    volumeLabel: "Chemicals, textiles & pharma -> Mundra gateway",
    description:
      "Central Gujarat's industrial heartland ships bulk chemicals and containerized pharma exports via Mundra and Hazira.",
    provenance: {
      confidence: "derived",
      sourceIds: ["ipa_ports", "nicdc_corridors"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_pune_to_jnpt",
    sourceId: "ind_pune_chakan_auto",
    targetId: "port_jnpt",
    flowType: "goods_to_gateway",
    sector: "auto_machinery_export",
    weight: 91,
    volumeLabel: "Export vehicles & precision components -> JNPT Port",
    description:
      "Mumbai–Pune Expressway funnels finished vehicles and engineered exports down the Western Ghats to JNPT.",
    evidenceIds: ["evid_mh_jnpt_scale"],
    provenance: {
      confidence: "sourced",
      sourceIds: ["siam_acma_auto", "ipa_ports"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_chennai_hosur_to_port",
    sourceId: "ind_chennai_hosur_auto",
    targetId: "port_chennai_ennore",
    flowType: "goods_to_gateway",
    sector: "auto_electronics_export",
    weight: 94,
    volumeLabel: "Vehicles & electronics EMS -> Chennai / Ennore Ports",
    description:
      "One of India's tightest port-industrial links: auto and EMS factories export within 40–250 km of sea berths.",
    evidenceIds: ["evid_tn_port_throughput"],
    provenance: {
      confidence: "sourced",
      sourceIds: ["siam_acma_auto", "ipa_ports"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_hyderabad_to_jnpt",
    sourceId: "ind_hyderabad_pharma",
    targetId: "port_jnpt",
    flowType: "goods_to_gateway",
    sector: "pharma_export",
    weight: 83,
    volumeLabel: "Containerized bulk pharma & APIs -> JNPT",
    description:
      "Deccan pharmaceutical shipments move northwest by rail/road ICDs to JNPT and west-coast maritime routes.",
    waypoints: [[75.9, 17.65]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["ipa_ports", "gravity_flow_model"],
      asOfYear: 2024,
      methodNote: "Hinterland ICD-to-JNPT pharma corridor share modeled from export gateway data.",
    },
  },
  {
    id: "flow_ludhiana_to_edfc_kolkata",
    sourceId: "ind_ludhiana_textile",
    targetId: "city_kolkata_haldia",
    flowType: "goods_to_gateway",
    sector: "edfc_freight",
    weight: 76,
    volumeLabel: "Eastern DFC light-engineering & grain corridor",
    description:
      "EDFC connects Punjab manufacturing and agricultural basins across UP and Bihar directly to eastern river-sea terminals.",
    viaCorridorId: "corr_edfc",
    waypoints: [
      [78.08, 27.89],
      [81.85, 25.43],
      [85.2, 24.6],
    ],
    provenance: {
      confidence: "sourced",
      sourceIds: ["dfccil_status"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_nagpur_to_jnpt",
    sourceId: "ind_nagpur_mihan_mmlp",
    targetId: "port_jnpt",
    flowType: "goods_to_gateway",
    sector: "central_mmlp_freight",
    weight: 77,
    volumeLabel: "Central India freight via Samruddhi Mahamarg -> MMR",
    description:
      "Expressway consolidation cuts central Maharashtra-to-port haul times for cotton, pulses, and MMLP containers.",
    viaCorridorId: "corr_samruddhi",
    waypoints: [[75.85, 19.88]],
    provenance: {
      confidence: "derived",
      sourceIds: ["nhai_bharatmala"],
      asOfYear: 2025,
    },
  },

  // ==========================================
  // EDUCATION & TALENT -> CITIES & INDUSTRY
  // ==========================================
  {
    id: "flow_kharagpur_to_bengaluru",
    sourceId: "edu_iit_kharagpur",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "engineering_talent",
    weight: 86,
    volumeLabel: "Eastern engineering talent -> Bengaluru GCC & tech core",
    description:
      "Represents India's major east-to-south technical talent stream feeding Bengaluru software, chip design, and aerospace firms.",
    waypoints: [[82.5, 17.5]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "nasscom_gcc", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Inter-regional graduate-to-GCC placement gravity model.",
    },
  },
  {
    id: "flow_kanpur_to_ncr",
    sourceId: "edu_iit_kanpur",
    targetId: "city_delhi_ncr",
    flowType: "talent_to_cluster",
    sector: "engineering_talent",
    weight: 84,
    volumeLabel: "Ganga plain STEM & AI talent -> Delhi–NCR & Noida",
    description:
      "High-skill engineering and startup talent feeds NCR product companies, Gurugram GCCs, and Noida electronics R&D.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Talent attraction modeled from NIRF campus output and metro GCC employment.",
    },
  },
  {
    id: "flow_kanpur_to_bengaluru",
    sourceId: "edu_iit_kanpur",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "engineering_talent",
    weight: 82,
    volumeLabel: "Northern STEM graduates -> Bengaluru R&D cluster",
    description:
      "Long-distance high-skill migration links north-central premier institutes directly to Bengaluru's global R&D centers.",
    waypoints: [[78.8, 19.5]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "nasscom_gcc", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Inter-regional engineering placement gravity model.",
    },
  },
  {
    id: "flow_bhu_to_pune_ncr",
    sourceId: "edu_bhu_varanasi",
    targetId: "ind_pune_chakan_auto",
    flowType: "talent_to_cluster",
    sector: "engineering_talent",
    weight: 76,
    volumeLabel: "Eastern UP engineering basin -> Pune auto & IT hub",
    description:
      "Engineering and metallurgy graduates migrate southwest into Pune's automotive R&D, software, and industrial hubs.",
    waypoints: [[78.5, 21.8]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Estimated from graduate supply vs regional industrial absorption.",
    },
  },
  {
    id: "flow_delhi_to_manesar_noida",
    sourceId: "edu_iit_delhi",
    targetId: "ind_gurugram_manesar",
    flowType: "talent_to_cluster",
    sector: "engineering_talent",
    weight: 85,
    volumeLabel: "Local metro R&D & founder talent -> NCR industry",
    description:
      "Tight intra-metropolitan loop supplying product founders, AI researchers, and manufacturing leaders across Gurugram and Noida.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "nasscom_gcc", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_roorkee_to_ncr",
    sourceId: "edu_iit_roorkee",
    targetId: "city_delhi_ncr",
    flowType: "talent_to_cluster",
    sector: "infra_tech_talent",
    weight: 75,
    volumeLabel: "Civil, infra & software engineers -> NCR hub",
    description:
      "Upper Ganga technical talent flows straight down the Delhi–Dehradun corridor into NCR infrastructure firms and tech hubs.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_guwahati_to_bengaluru",
    sourceId: "edu_iit_guwahati",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "engineering_talent",
    weight: 73,
    volumeLabel: "Northeast premier STEM talent -> Bengaluru & Hyderabad",
    description:
      "Connects Northeast India's highest-ranked engineering campus directly into national deep-tech employment hubs.",
    waypoints: [[85.2, 20.5]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_bombay_to_mmr_pune",
    sourceId: "edu_iit_bombay",
    targetId: "city_mumbai_mmr",
    flowType: "talent_to_cluster",
    sector: "fintech_engineering_talent",
    weight: 88,
    volumeLabel: "IIT Bombay talent -> Mumbai fintech, AI & industrial HQs",
    description:
      "Powers Mumbai's financial quant teams, venture startups, and corporate technology centers along with Pune R&D.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_madras_to_chennai_hosur",
    sourceId: "edu_iit_madras",
    targetId: "ind_chennai_hosur_auto",
    flowType: "talent_to_cluster",
    sector: "auto_ems_deeptech_talent",
    weight: 91,
    volumeLabel: "IIT Madras Research Park -> Chennai–Hosur Auto & EMS",
    description:
      "Direct campus-to-factory R&D pipeline supporting mobility engineering, robotics, and semiconductor startups in Tamil Nadu.",
    evidenceIds: ["evid_tn_workforce_sfurti"],
    provenance: {
      confidence: "sourced",
      sourceIds: ["nirf_aishe", "siam_acma_auto"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_trichy_to_chennai_blr",
    sourceId: "edu_nit_trichy_vellore",
    targetId: "ind_chennai_hosur_auto",
    flowType: "talent_to_cluster",
    sector: "manufacturing_engineering_talent",
    weight: 84,
    volumeLabel: "Tamil Nadu engineering belt -> Chennai–Hosur plants",
    description:
      "Sustains high-density production, embedded software, and automotive design engineers across the southern manufacturing triangle.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_warangal_to_hyderabad",
    sourceId: "edu_nit_warangal_krishna",
    targetId: "city_hyderabad_metro",
    flowType: "talent_to_cluster",
    sector: "software_pharma_talent",
    weight: 87,
    volumeLabel: "Telugu engineering pipeline -> Hyderabad Cyberabad & Pharma",
    description:
      "Dense regional engineering supply feeds Hyderabad's software GCCs and Genome Valley life-sciences labs.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "nasscom_gcc", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iith_to_hyderabad",
    sourceId: "edu_iit_hyderabad",
    targetId: "ind_hyderabad_pharma",
    flowType: "talent_to_cluster",
    sector: "chips_biotech_talent",
    weight: 80,
    volumeLabel: "IIT Hyderabad & IIIT-H -> Deccan R&D & pharma",
    description:
      "Strong local retention keeps AI, VLSI, and bio-engineering researchers inside Hyderabad's industrial ring.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iisc_to_bengaluru",
    sourceId: "edu_iisc_bengaluru",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "science_aerospace_ai",
    weight: 93,
    volumeLabel: "IISc doctoral & deep-tech core -> Bengaluru ecosystem",
    description:
      "Anchors India's highest concentration of aerospace, chip architecture, and deep-science startups.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["nirf_aishe", "nasscom_gcc"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_surathkal_to_bengaluru",
    sourceId: "edu_nit_surathkal_manipal",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "engineering_talent",
    weight: 78,
    volumeLabel: "Coastal Karnataka graduates -> Bengaluru tech hub",
    description:
      "Direct coastal-to-plateau engineering pipeline fueling Bengaluru software and hardware teams.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iima_to_mmr_gift",
    sourceId: "edu_iim_ahmedabad",
    targetId: "city_ahmedabad_gift",
    flowType: "talent_to_cluster",
    sector: "management_finance_talent",
    weight: 81,
    volumeLabel: "Management & supply-chain leadership -> GIFT & MMR",
    description:
      "Feeds financial structuring, industrial operations, and corporate strategy talent across western metros.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_bits_to_bengaluru",
    sourceId: "edu_bits_pilani",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "software_startup_talent",
    weight: 85,
    volumeLabel: "BITS Pilani founders & chip/software talent -> Bengaluru",
    description:
      "Strong startup-founder and semiconductor-design alumni pipeline linking rural Rajasthan directly to Bengaluru.",
    waypoints: [[75.5, 21.0]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "nasscom_gcc", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Alumni placement and startup founder gravity flow.",
    },
  },
  {
    id: "flow_bits_to_ncr",
    sourceId: "edu_bits_pilani",
    targetId: "city_delhi_ncr",
    flowType: "talent_to_cluster",
    sector: "tech_management_talent",
    weight: 77,
    volumeLabel: "BITS Pilani engineering talent -> Delhi–NCR tech",
    description:
      "Short highway/rail corridor feeds engineering and product managers straight into Gurugram and Noida tech firms.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_kolkata_edu_to_bengaluru_mmr",
    sourceId: "edu_iim_calcutta",
    targetId: "city_mumbai_mmr",
    flowType: "talent_to_cluster",
    sector: "quant_finance_talent",
    weight: 84,
    volumeLabel: "IIM Calcutta & ISI Kolkata quant talent -> Mumbai finance",
    description:
      "Quantitative finance, banking, and statistical modeling talent flows west from Kolkata campuses to Mumbai capital markets.",
    waypoints: [[80.0, 21.0]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_ism_to_eastern_industry",
    sourceId: "edu_ism_dhanbad",
    targetId: "ind_jamshedpur_rourkela",
    flowType: "talent_to_cluster",
    sector: "mining_metallurgy_talent",
    weight: 82,
    volumeLabel: "IIT (ISM) mining & metallurgy -> Chota Nagpur steel & coal",
    description:
      "Direct regional mineral-engineering feeder serving Jamshedpur, Bokaro, Dhanbad coalfields, and Odisha smelters.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["nirf_aishe", "ibm_minerals"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_pune_edu_to_auto_it",
    sourceId: "edu_iiser_pune_coep",
    targetId: "ind_pune_chakan_auto",
    flowType: "talent_to_cluster",
    sector: "auto_biotech_talent",
    weight: 83,
    volumeLabel: "COEP, IISER & NCL -> Pune auto, biotech & IT",
    description:
      "Intra-city research and engineering talent feeds Chakan automotive plants, chemical labs, and Hinjewadi IT.",
    provenance: {
      confidence: "derived",
      sourceIds: ["nirf_aishe", "siam_acma_auto"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iimb_to_bengaluru",
    sourceId: "edu_iim_bangalore",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "venture_product_talent",
    weight: 86,
    volumeLabel: "IIM Bangalore leadership & ventures -> Bengaluru GCCs",
    description:
      "Executive, product, and venture-backed startup leadership flows directly into Bengaluru's tech and aerospace ecosystem.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["nirf_aishe", "nasscom_gcc"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iit_indore_to_pithampur",
    sourceId: "edu_iit_indore",
    targetId: "ind_indore_pithampur",
    flowType: "talent_to_cluster",
    sector: "central_pharma_auto_talent",
    weight: 74,
    volumeLabel: "IIT & IIM Indore -> Pithampur pharma & auto belt",
    description:
      "Feeds bioscience, chemical, and operations graduates directly into central India's manufacturing belt.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iit_bbsr_to_angul",
    sourceId: "edu_iit_bhubaneswar",
    targetId: "ind_kalinganagar_angul",
    flowType: "talent_to_cluster",
    sector: "metallurgy_coastal_talent",
    weight: 75,
    volumeLabel: "IIT Bhubaneswar -> Odisha steel & aluminium belt",
    description:
      "Connects metallurgy, ocean, and systems graduates with Odisha's coastal heavy-industry corridor.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iit_patna_to_ncr",
    sourceId: "edu_iit_patna",
    targetId: "city_delhi_ncr",
    flowType: "talent_to_cluster",
    sector: "software_engineering_talent",
    weight: 78,
    volumeLabel: "IIT Patna STEM pipeline -> Delhi–NCR & Bengaluru",
    description:
      "Illustrates Bihar's premier engineering talent flow along the Gangetic axis toward NCR tech hubs.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iim_lucknow_to_ncr",
    sourceId: "edu_iim_lucknow",
    targetId: "city_delhi_ncr",
    flowType: "talent_to_cluster",
    sector: "management_consulting_talent",
    weight: 82,
    volumeLabel: "IIM Lucknow -> NCR corporate & consulting HQs",
    description:
      "Direct management talent pipeline connecting Lucknow and Noida campuses into Gurugram and Delhi headquarters.",
    provenance: { confidence: "derived", sourceIds: ["nirf_aishe"], asOfYear: 2025 },
  },
  {
    id: "flow_iim_mumbai_to_pune_mmr",
    sourceId: "edu_iim_mumbai",
    targetId: "ind_pune_chakan_auto",
    flowType: "talent_to_cluster",
    sector: "supply_chain_operations_talent",
    weight: 84,
    volumeLabel: "IIM Mumbai supply-chain leaders -> MMR & Pune factories",
    description:
      "Supplies industrial engineering and logistics management graduates across India's western automotive and FMCG plants.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["nirf_aishe", "siam_acma_auto"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iim_kozhikode_to_bengaluru",
    sourceId: "edu_iim_kozhikode",
    targetId: "ind_bengaluru_tech_aero",
    flowType: "talent_to_cluster",
    sector: "management_product_talent",
    weight: 81,
    volumeLabel: "IIM Kozhikode product & finance talent -> Bengaluru",
    description:
      "Feeds product management, analytics, and strategy graduates across the Western Ghats into Bengaluru tech firms.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },

  // ==========================================
  // CITY CLUSTERS & CAPITAL / HQ LINKAGES
  // ==========================================
  {
    id: "flow_mmr_capital_to_pune",
    sourceId: "city_mumbai_mmr",
    targetId: "ind_pune_chakan_auto",
    flowType: "capital_hq_link",
    sector: "corporate_capital",
    weight: 90,
    volumeLabel: "Mumbai corporate capital -> Pune manufacturing & R&D",
    description:
      "Tightest twin-city capital-to-factory linkage in India: Mumbai banking and HQs finance Pune industrial expansion.",
    provenance: {
      confidence: "derived",
      sourceIds: ["siam_acma_auto", "nasscom_gcc"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_mmr_capital_to_ahmedabad_dholera",
    sourceId: "city_mumbai_mmr",
    targetId: "city_ahmedabad_gift",
    flowType: "capital_hq_link",
    sector: "western_corridor_capital",
    weight: 86,
    volumeLabel: "Mumbai financial capital -> GIFT IFSC & Gujarat industry",
    description:
      "Cross-corridor institutional finance, industrial investment, and DMIC capex along the western coast spine.",
    viaCorridorId: "corr_golden_quad_west",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nicdc_corridors", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_blr_to_chennai_hosur",
    sourceId: "ind_bengaluru_tech_aero",
    targetId: "ind_chennai_hosur_auto",
    flowType: "capital_hq_link",
    sector: "southern_tech_manufacturing_bridge",
    weight: 89,
    volumeLabel: "Bengaluru R&D & engineering capital -> Hosur–Chennai",
    description:
      "Bengaluru automotive and electronics engineering firms design in Karnataka and scale mass assembly across the border in Hosur and Sriperumbudur.",
    viaCorridorId: "corr_cbic_southern",
    evidenceIds: ["evid_blr_hosur_rnd_bridge"],
    provenance: {
      confidence: "derived",
      sourceIds: ["siam_acma_auto", "nicdc_corridors"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_ncr_to_indore_baddi",
    sourceId: "city_delhi_ncr",
    targetId: "ind_baddi_pharma",
    flowType: "capital_hq_link",
    sector: "northern_corporate_spokes",
    weight: 72,
    volumeLabel: "NCR corporate HQ coordination -> Himachal pharma plants",
    description:
      "Headquarter finance and national distribution networks in NCR coordinate northern manufacturing satellites.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["gravity_flow_model"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_singrauli_to_ncr_power",
    sourceId: "res_singrauli_coal",
    targetId: "ind_gurugram_manesar",
    flowType: "resource_to_industry",
    sector: "coal_baseload_power",
    weight: 84,
    volumeLabel: "Singrauli pithead coal & baseload power -> Northern Grid",
    description:
      "Eastern MP–CG pithead thermal generation and coal linkages supply baseload industrial power to NCR and northern manufacturing.",
    waypoints: [[80.35, 26.45]],
    provenance: {
      confidence: "derived",
      sourceIds: ["ibm_minerals", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Pithead thermal power & coal linkage to northern industrial demand.",
    },
  },
  {
    id: "flow_pithampur_to_jnpt",
    sourceId: "ind_indore_pithampur",
    targetId: "port_jnpt",
    flowType: "goods_to_gateway",
    sector: "pharma_auto_export",
    weight: 81,
    volumeLabel: "Pithampur pharma formulations & auto parts -> JNPT Port",
    description:
      "Central India's largest auto-testing and USFDA pharma SEZ dispatches containerized exports southwest to JNPT.",
    waypoints: [[74.4, 21.1]],
    provenance: {
      confidence: "derived",
      sourceIds: ["ipa_ports", "siam_acma_auto"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iim_indore_to_ncr",
    sourceId: "edu_iim_indore",
    targetId: "city_delhi_ncr",
    flowType: "talent_to_cluster",
    sector: "management_consulting_talent",
    weight: 77,
    volumeLabel: "IIM Indore management & analytics talent -> NCR",
    description:
      "Central India's flagship management campus supplies consulting, fintech, and operations leaders to NCR and Mumbai.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_cg_bailadila_to_vizag",
    sourceId: "res_bailadila_bhilai_cg",
    targetId: "port_vizag",
    flowType: "resource_to_industry",
    sector: "iron_ore_kk_rail",
    weight: 90,
    volumeLabel: "Bailadila hematite ore via KK Rail -> Visakhapatnam Port & Steel",
    description:
      "Kothavalasa–Kirandul rail rakes carry ultra-high-grade Bastar iron ore across the Eastern Ghats straight to Vizag Steel and export berths.",
    waypoints: [[82.05, 18.85]],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ibm_minerals", "ipa_ports"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_cg_steel_to_western_auto",
    sourceId: "res_bailadila_bhilai_cg",
    targetId: "ind_pune_chakan_auto",
    flowType: "resource_to_industry",
    sector: "rail_structural_steel",
    weight: 83,
    volumeLabel: "Bhilai steel & Korba aluminium -> Western engineering belt",
    description:
      "Chhattisgarh rolled steel, rails, and primary aluminium ride the central Mumbai–Howrah trunk toward Maharashtra auto and machinery plants.",
    viaCorridorId: "corr_mumbai_howrah_rail",
    waypoints: [[78.8, 20.9]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["ibm_minerals", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_cg_to_kalinganagar",
    sourceId: "res_bailadila_bhilai_cg",
    targetId: "ind_kalinganagar_angul",
    flowType: "resource_to_industry",
    sector: "eastern_coal_metals",
    weight: 79,
    volumeLabel: "Chhattisgarh coal & semi-finished steel -> Odisha smelters",
    description:
      "East-central mineral exchange supplies Korba–Mahanadi thermal coal and ferro-alloys into Angul and Kalinganagar furnaces.",
    provenance: {
      confidence: "derived",
      sourceIds: ["ibm_minerals"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_noida_to_jewar_exports",
    sourceId: "ind_noida_electronics",
    targetId: "air_jewar_noida",
    flowType: "goods_to_gateway",
    sector: "electronics_air_export",
    weight: 88,
    volumeLabel: "Noida smartphones & electronics -> Jewar Cargo Airport",
    description:
      "High-value, lightweight smartphone exports from Noida and Greater Noida link directly to Yamuna Expressway and Jewar air-freight terminals.",
    provenance: {
      confidence: "derived",
      sourceIds: ["nicdc_corridors", "pib_infra"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_sanand_to_mundra",
    sourceId: "ind_sanand_auto_semi",
    targetId: "port_mundra",
    flowType: "goods_to_gateway",
    sector: "auto_semicon_export",
    weight: 84,
    volumeLabel: "Sanand vehicles & ATMP chip packages -> Mundra Port",
    description:
      "Central Gujarat's automotive and semiconductor packaging cluster connects west to Mundra containers and GIFT City cargo hubs.",
    viaCorridorId: "corr_wdfc",
    evidenceIds: ["evid_gj_merch_exports"],
    provenance: {
      confidence: "derived",
      sourceIds: ["siam_acma_auto", "ipa_ports"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_vizag_pharma_to_port",
    sourceId: "ind_vizag_pharma_steel",
    targetId: "port_vizag",
    flowType: "goods_to_gateway",
    sector: "api_steel_export",
    weight: 82,
    volumeLabel: "Parawada bulk APIs & coastal steel -> Vizag Port",
    description:
      "Visakhapatnam Pharma City APIs and coastal steel products move directly into adjacent deep-draft container berths.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["ipa_ports", "nicdc_corridors"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_dooars_tea_to_kolkata",
    sourceId: "res_dooars_tea",
    targetId: "city_kolkata_haldia",
    flowType: "resource_to_industry",
    sector: "orthodox_tea",
    weight: 71,
    volumeLabel: "Darjeeling & Dooars orthodox tea -> Kolkata auction houses",
    description:
      "Siliguri rail-road corridor channels GI Darjeeling and Dooars teas south to Kolkata's global blending and auction terminals.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["tea_coffee_boards"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_goa_pharma_to_pune",
    sourceId: "ind_goa_verna_pharma",
    targetId: "ind_pune_chakan_auto",
    flowType: "goods_to_gateway",
    sector: "pharma_konkan",
    weight: 70,
    volumeLabel: "Goa EU/USFDA formulations -> Pune & Mumbai distribution",
    description:
      "Verna pharmaceutical formulations and Konkan industrial cargo integrate north with Pune and Mumbai export corridors.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["gravity_flow_model", "ipa_ports"],
      asOfYear: 2024,
    },
  },
  {
    id: "flow_kashmir_horti_to_ncr",
    sourceId: "res_kashmir_horti_tourism",
    targetId: "city_delhi_ncr",
    flowType: "resource_to_industry",
    sector: "temperate_horticulture",
    weight: 71,
    volumeLabel: "Kashmiri apples, saffron & dry fruits -> NCR national mandis",
    description:
      "Temperate Valley horticulture moves south via NH-44 and the Chenab rail bridge into Delhi's Azadpur distribution hub.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["agri_des_nhb", "pib_infra"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_iim_shillong_to_kolkata",
    sourceId: "edu_iim_shillong",
    targetId: "city_kolkata_haldia",
    flowType: "talent_to_cluster",
    sector: "ne_management_talent",
    weight: 68,
    volumeLabel: "IIM Shillong & NE talent -> Kolkata & metro services",
    description:
      "Management and public-policy graduates from Shillong bridge Northeast services toward Kolkata and national metros.",
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_up_iti_to_surat_textiles",
    sourceId: "ind_kanpur_agro_leather",
    targetId: "ind_surat_textile_diamond",
    flowType: "talent_to_cluster",
    sector: "vocational_iti_workforce",
    weight: 85,
    volumeLabel: "UP ITI & technician pipeline (4.22L seats) -> Surat industrial belt",
    description:
      "Illustrates India's high-density Gangetic ITI & vocational labor supply integrating into Gujarat's textile looms, diamond workshops, and Hazira fabrication.",
    waypoints: [[75.8, 23.8]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["msde_dgt_iti", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Modeled from MSDE ITI seat surplus vs western manufacturing demand.",
    },
  },
  {
    id: "flow_east_iti_to_tiruppur",
    sourceId: "edu_nit_rourkela_patna",
    targetId: "ind_tiruppur_coimbatore",
    flowType: "talent_to_cluster",
    sector: "vocational_iti_workforce",
    weight: 81,
    volumeLabel: "Eastern ITI & shopfloor operators -> Tiruppur–Coimbatore MSMEs",
    description:
      "Links eastern skilled machine operators and ITI-trained technicians with Tamil Nadu's apparel, pump, and EMS factory floors.",
    waypoints: [[80.4, 16.5]],
    provenance: {
      confidence: "modeled",
      sourceIds: ["msde_dgt_iti", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote: "Modeled from eastern vocational output and southern industrial absorption.",
    },
  },
  {
    id: "flow_iit_gandhinagar_to_sanand",
    sourceId: "edu_iit_gandhinagar",
    targetId: "ind_sanand_auto_semi",
    flowType: "talent_to_cluster",
    sector: "auto_semicon_talent",
    weight: 76,
    volumeLabel: "IIT Gandhinagar engineering -> Sanand auto & OSAT",
    description:
      "Connects central Gujarat's premier engineering research institute ~35 km west to Sanand's automotive and semiconductor assembly plants.",
    evidenceIds: ["evid_gj_talent_modeled"],
    provenance: {
      confidence: "modeled",
      sourceIds: ["nirf_aishe", "gravity_flow_model"],
      asOfYear: 2025,
      methodNote:
        "Modeled ~35 km regional adjacency linkage; audited plant-level university hiring counts are not published.",
    },
  },
  {
    id: "flow_ballari_to_chennai_auto",
    sourceId: "ind_ballari_vijayanagar_steel",
    targetId: "ind_chennai_hosur_auto",
    flowType: "resource_to_industry",
    sector: "steel_minerals",
    weight: 86,
    volumeLabel: "Flat automotive cold-rolled steel coils",
    description:
      "Integrated Vijayanagar steelworks supply flat cold-rolled and galvanized auto sheets southeast to Hosur and Sriperumbudur vehicle assembly lines.",
    waypoints: [[77.6, 13.9]],
    viaCorridorId: "corr_golden_quad_south",
    provenance: {
      confidence: "modeled",
      sourceIds: ["ibm_minerals", "siam_acma_auto", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_ballari_to_pune_auto",
    sourceId: "ind_ballari_vijayanagar_steel",
    targetId: "ind_pune_chakan_auto",
    flowType: "resource_to_industry",
    sector: "steel_minerals",
    weight: 82,
    volumeLabel: "Deccan flat steel & engineering coils",
    description:
      "Flat steel and forging grades move northwest from Ballari–Toranagallu along the NH-48 Pune–Bengaluru corridor to Chakan–Ranjangaon OEM suppliers.",
    waypoints: [[74.5, 16.8]],
    viaCorridorId: "corr_golden_quad_west",
    provenance: {
      confidence: "modeled",
      sourceIds: ["ibm_minerals", "siam_acma_auto", "gravity_flow_model"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_malabar_to_mangalore",
    sourceId: "res_malabar_spices",
    targetId: "port_mangalore",
    flowType: "goods_to_gateway",
    sector: "agri_plantations",
    weight: 78,
    volumeLabel: "Coffee, cashew & Western Ghats spice exports",
    description:
      "Coorg–Chikmagalur coffee and coastal Karnataka spices funnel west down ghat roads and rail links to New Mangalore Port.",
    provenance: {
      confidence: "sourced",
      sourceIds: ["tea_coffee_boards", "ipa_ports"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_tiruppur_to_tuticorin",
    sourceId: "ind_tiruppur_coimbatore",
    targetId: "port_tuticorin",
    flowType: "goods_to_gateway",
    sector: "textiles",
    weight: 84,
    volumeLabel: "Knitwear, yarn & home-textile containers",
    description:
      "Tiruppur–Coimbatore apparel and Karur home-textile exporters dispatch containers south via Madurai to V.O. Chidambaranar (Thoothukudi) Port.",
    waypoints: [[77.95, 9.92]],
    provenance: {
      confidence: "sourced",
      sourceIds: ["ipa_ports"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_telangana_agro_to_hyderabad",
    sourceId: "res_telangana_rice_cotton",
    targetId: "city_hyderabad_metro",
    flowType: "resource_to_industry",
    sector: "agri_plantations",
    weight: 76,
    volumeLabel: "#2 Rice (11.6%) & #3 Cotton (19.5%) surplus",
    description:
      "Irrigated Telangana rice mills and Warangal cotton ginning hubs channel grain trade, spinning inputs, and credit demand through Hyderabad.",
    evidenceIds: ["evid_economic_survey_2025_26"],
    provenance: {
      confidence: "sourced",
      sourceIds: ["economic_survey_2025_26", "agri_des_nhb"],
      asOfYear: 2025,
    },
  },
  {
    id: "flow_malwa_agro_to_pithampur",
    sourceId: "res_malwa_pulses_soya",
    targetId: "ind_indore_pithampur",
    flowType: "resource_to_industry",
    sector: "agri_plantations",
    weight: 81,
    volumeLabel: "#1 Pulses (20.4%) & #2 Soyabean (35.3%) processing feed",
    description:
      "Malwa–Vindhya soyabean, chickpea pulses, and Durum wheat flow west into Indore–Pithampur food-processing plants and rail/road export links.",
    evidenceIds: ["evid_economic_survey_2025_26"],
    provenance: {
      confidence: "sourced",
      sourceIds: ["economic_survey_2025_26", "agri_des_nhb"],
      asOfYear: 2025,
    },
  },
];

export const ECONOMIC_FLOWS: EconomicFlow[] = [
  ...BASE_ECONOMIC_FLOWS,
  ...EXPANDED_ECONOMIC_FLOWS,
].map(normalizeFlow);
