import type { SourceRecord } from "@/lib/schemas";

export const DATASET_RELEASE = {
  version: "2026.11-atlas-v1",
  releasedAt: "2026-11-28",
  lastVerifiedAt: "2026-11-28",
  scopeNote:
    "Versioned static dataset combining published government and statutory reports with explicitly tagged modeled corridor links. Four flagship industrial & mineral corridors carry full row-by-row dated observation tables.",
} as const;

export const SOURCES: Record<string, SourceRecord> = {
  datameet_maps: {
    id: "datameet_maps",
    title: "India State Administrative Boundaries (Community Topology)",
    publisher: "DataMeet Community Maps",
    url: "https://github.com/datameet/maps",
    asOfYear: 2024,
    notes:
      "Open community-curated boundary geometry decoupled in boundaryConfig.ts for Survey of India / BharatMaps substitution.",
  },
  ipa_ports: {
    id: "ipa_ports",
    title: "Major Ports Traffic & Container Throughput",
    publisher: "Indian Ports Association / Ministry of Ports, Shipping & Waterways",
    url: "https://ipa.nic.in/",
    asOfYear: 2025,
    notes: "Annual cargo tonnage and container TEU throughput across India's 12 major ports.",
  },
  dfccil_status: {
    id: "dfccil_status",
    title: "Dedicated Freight Corridor Alignment & Operations",
    publisher: "Dedicated Freight Corridor Corporation of India Ltd (DFCCIL)",
    url: "https://dfccil.com/",
    asOfYear: 2025,
    notes: "Eastern and Western DFC heavy-haul rail alignments and commissioning status.",
  },
  nhai_bharatmala: {
    id: "nhai_bharatmala",
    title: "National Highways, Expressways & Golden Quadrilateral",
    publisher: "National Highways Authority of India / MoRTH",
    url: "https://nhai.gov.in/",
    asOfYear: 2025,
    notes: "Operational highway trunks and expressway corridor status.",
  },
  nicdc_corridors: {
    id: "nicdc_corridors",
    title: "National Industrial Corridor Development Programme",
    publisher: "NICDC / DPIIT, Ministry of Commerce & Industry",
    url: "https://www.nicdc.in/",
    asOfYear: 2025,
    notes: "DMIC, CBIC, ECIC, and smart industrial park node masterplans.",
  },
  pib_infra: {
    id: "pib_infra",
    title: "Cabinet Infrastructure, Port & Electronics Sanctions",
    publisher: "Press Information Bureau, Government of India",
    url: "https://www.pib.gov.in/",
    asOfYear: 2025,
    notes:
      "Official approvals for Vadhavan Port, Kamarajar terminal expansion, airports, and semiconductor OSAT plants.",
  },
  ibm_minerals: {
    id: "ibm_minerals",
    title: "Indian Minerals Yearbook & Mineral Belts",
    publisher: "Indian Bureau of Mines, Ministry of Mines",
    url: "https://ibm.gov.in/",
    asOfYear: 2024,
    notes:
      "Iron ore, coking/thermal coal, and bauxite distribution across Jharkhand, Odisha, Chhattisgarh, and MP.",
  },
  agri_des_nhb: {
    id: "agri_des_nhb",
    title: "Agricultural Statistics & Horticulture Database",
    publisher: "Ministry of Agriculture & Farmers Welfare / NHB",
    url: "https://desagri.gov.in/",
    asOfYear: 2024,
    notes: "Staple grains, cotton, sugarcane, fisheries, and export horticulture concentrations.",
  },
  tea_coffee_boards: {
    id: "tea_coffee_boards",
    title: "Tea, Coffee & Spices Board Zone Statistics",
    publisher: "Tea Board / Coffee Board / Spices Board of India",
    url: "https://www.teaboard.gov.in/",
    asOfYear: 2024,
    notes: "Assam, Dooars-Darjeeling, Nilgiris, and Malabar-Coorg plantation zones.",
  },
  nirf_aishe: {
    id: "nirf_aishe",
    title: "NIRF Rankings & All India Survey on Higher Education",
    publisher: "Ministry of Education, Government of India",
    url: "https://www.nirfindia.org/",
    asOfYear: 2025,
    notes: "Locations and institutional focus for 23 IITs, 21 IIMs, IISc, NITs, and AIIMS.",
  },
  nasscom_gcc: {
    id: "nasscom_gcc",
    title: "India GCC & Technology Cluster Reports",
    publisher: "NASSCOM",
    url: "https://nasscom.in/",
    asOfYear: 2025,
    notes:
      "Distribution of Global Capability Centers across Bengaluru, NCR, MMR, Hyderabad, Pune, and Chennai.",
  },
  siam_acma_auto: {
    id: "siam_acma_auto",
    title: "Automotive & Component Manufacturing Clusters",
    publisher: "SIAM / ACMA / State Industrial Directories",
    url: "https://www.siam.in/",
    asOfYear: 2025,
    notes: "NCR, Pune-Chakan, Chennai-Hosur, and Gujarat automotive-engineering ecosystems.",
  },
  natural_earth_rivers: {
    id: "natural_earth_rivers",
    title: "Major River Basins & Physical Cartography",
    publisher: "India-WRIS / Natural Earth Physical Vectors",
    url: "https://indiawris.gov.in/",
    asOfYear: 2024,
    notes: "Generalized river alignments for editorial cartographic reference.",
  },
  rbi_handbook_states: {
    id: "rbi_handbook_states",
    title: "Handbook of Statistics on Indian States (GSDP & Exports)",
    publisher: "Reserve Bank of India / MoSPI / NITI Aayog EPI",
    url: "https://www.rbi.org.in/scripts/PublicationsView.aspx?id=22306",
    asOfYear: 2025,
    notes: "State GSDP shares (FY25 est.) and merchandise export share rankings.",
  },
  stpi_it_exports: {
    id: "stpi_it_exports",
    title: "State-Wise STPI IT/ITeS Software Exports",
    publisher: "Software Technology Parks of India (MeitY)",
    url: "https://stpi.in/",
    asOfYear: 2025,
    notes: "Registered STP software export shares across Indian states.",
  },
  msde_dgt_iti: {
    id: "msde_dgt_iti",
    title: "State-Wise ITI Network & Seating Capacity (LS Q.1348)",
    publisher: "Ministry of Skill Development & Entrepreneurship (MSDE) / DGT",
    url: "https://dgt.gov.in/",
    asOfYear: 2025,
    notes:
      "Parliamentary state matrix covering Government and Private ITIs and craftsman training seats.",
  },
  sfurti_msme: {
    id: "sfurti_msme",
    title: "SFURTI Functional Traditional Industry Clusters Report",
    publisher: "Ministry of Micro, Small & Medium Enterprises (MSME)",
    url: "https://sfurti.msme.gov.in/SFURTI/Reports/DPR_Functional_Upto.aspx",
    asOfYear: 2025,
    notes:
      "Live statutory cluster list documenting 376 functional MSME clusters and 2,17,358 artisans nationwide.",
  },
  economic_survey_2025_26: {
    id: "economic_survey_2025_26",
    title: "Economic Survey 2025-26 Statistical Appendix & Sector Infographics",
    publisher: "Ministry of Finance / MoSPI / RBI / Ministry of Agriculture & Farmers Welfare",
    url: "https://www.indiabudget.gov.in/economicsurvey/",
    asOfYear: 2026,
    notes:
      "Table 1.10A & 1.11A (FY 2024-25 NSDP & Per Capita NSDP), Table 3.3 (March 2025 SCB Deposit, Credit & Credit-to-Deposit Ratio), Table 1.18 (2024-25 Top 3 Crop Producing States), and sector infographics.",
  },
  ministry_tourism_india: {
    id: "ministry_tourism_india",
    title: "India Tourism Data Compendium (DTV & FTV Series)",
    publisher: "Ministry of Tourism, Government of India",
    url: "https://data.tourism.gov.in/",
    asOfYear: 2024,
    notes: "State/UT Domestic Tourist Visits (DTV) and Foreign Tourist Visits (FTV).",
  },
  gravity_flow_model: {
    id: "gravity_flow_model",
    title: "Structural Flow & Talent Gravity Model (Editorial Method)",
    publisher: "Bharat Economy Map Methodology",
    url: "https://dfccil.com/",
    asOfYear: 2025,
    notes:
      "Modeled structural arcs combining regional industry capacity, NIRF/MSDE workforce pools, and highway/rail trunks; NOT live freight telemetry.",
  },
};
