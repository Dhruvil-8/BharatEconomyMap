import type { EvidenceRecord } from "@/lib/schemas";

export const EVIDENCE_RECORDS: EvidenceRecord[] = [
  {
    id: "evid_tn_port_throughput",
    title: "Chennai & Kamarajar Port combined freight scale",
    claim:
      "Chennai Port Authority (57.90 MMT; ~1.9M TEUs) and Kamarajar Port (49.08 MMT; >0.70M TEUs at ~88% terminal utilization) handled a combined 107.0 MMT in FY 2025-26.",
    sourceIds: ["ipa_ports", "pib_infra"],
    methodology:
      "Reported annual fiscal throughput totals across Chennai Port Authority and Kamarajar Port Limited compiled from Ministry of Ports, Shipping & Waterways releases.",
    confidence: "sourced",
    status: "observed",
    geography: "Chennai–Ennore Port Gateway, Tamil Nadu",
    periodStart: "2025-04",
    periodEnd: "2026-03",
    publishedAt: "2026-04",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Total port cargo and TEUs include electronics containers, ICE/multi-powertrain auto Ro-Ro, and liquid/dry bulk volumes rather than single-sector disaggregation.",
  },
  {
    id: "evid_kamarajar_expansion",
    title: "Kamarajar Port second container terminal approval",
    claim:
      "A Rs 4,288 crore PPP terminal expansion at Kamarajar Port (Ennore) is sanctioned to add 2.0M TEUs/yr deep-draft capacity (up to 18m draft) serving Tamil Nadu, Karnataka, and Andhra Pradesh clusters.",
    sourceIds: ["pib_infra", "ipa_ports"],
    methodology:
      "Union Cabinet / Ministry of Ports, Shipping & Waterways official PPP project sanction summary.",
    confidence: "sourced",
    status: "observed",
    geography: "Ennore (Kamarajar Port), Tamil Nadu",
    periodStart: "2025",
    publishedAt: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Sanctioned expansion project; target 2.0M TEU capacity reflects planned post-completion capability rather than current throughput.",
  },
  {
    id: "evid_tn_electronics_auto_base",
    title: "Chennai–Sriperumbudur–Hosur electronics EMS & auto base",
    claim:
      "Tamil Nadu pairs global smartphone & electronics contract manufacturing (Foxconn, Pegatron) in Sriperumbudur with legacy Hyundai passenger car exports and Hosur two-wheeler/precision manufacturing (TVS, Titan), backed by ~11.5% national merchandise export share.",
    sourceIds: ["siam_acma_auto", "rbi_handbook_states", "nicdc_corridors"],
    methodology:
      "Synthesis of state export shares, SIAM automotive cluster directory, and EMS assembly corridor siting across Sriperumbudur and Hosur.",
    confidence: "derived",
    status: "estimated",
    geography: "Chennai–Sriperumbudur–Hosur, Tamil Nadu",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "While two-wheelers and contracted electronics EMS are verified growth drivers, passenger 4W pure-EV localization remains minor relative to ICE/hybrid volumes due to grid and public charging constraints.",
  },
  {
    id: "evid_tn_workforce_sfurti",
    title: "Tamil Nadu ITI capacity & SFURTI rural enterprise base",
    claim:
      "Tamil Nadu operates 415 ITIs with 71,488 training seats (MSDE/DGT) alongside 19 functional SFURTI clusters employing 19,244 artisans (dominated by Coir & Agro value chains).",
    sourceIds: ["msde_dgt_iti", "sfurti_msme", "nirf_aishe"],
    methodology:
      "Exact aggregation of Lok Sabha Unstarred Question No. 1348 state ITI seat counts and Ministry of MSME SFURTI DPR functional cluster records.",
    confidence: "sourced",
    status: "observed",
    geography: "Tamil Nadu",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "evid_blr_hosur_rnd_bridge",
    title: "Bengaluru software/R&D to Hosur–Chennai factory linkage",
    claim:
      "Embedded software, avionics, and product R&D teams in Bengaluru coordinate physical assembly just ~70 km across the border in Hosur and down the corridor toward Sriperumbudur.",
    sourceIds: ["nasscom_gcc", "siam_acma_auto", "nicdc_corridors"],
    methodology:
      "Spatial co-location analysis of Bengaluru GCC/engineering headquarters and CBIC southern manufacturing node siting.",
    confidence: "modeled",
    status: "modeled",
    geography: "Bengaluru (KA) -> Hosur–Chennai (TN)",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Inter-firm R&D-to-factory transfer volume is inferred from OEM siting; intracompany engineering headcount and component manifests are proprietary.",
  },
  {
    id: "evid_cbic_southern_pipeline",
    title: "Chennai–Bengaluru Industrial Corridor (CBIC) 2028 catalyst",
    claim:
      "NICDC's 560 km Chennai–Bengaluru Industrial Corridor and expressway upgrades target improved inter-state freight movement through ~2028.",
    sourceIds: ["nicdc_corridors", "nhai_bharatmala"],
    methodology: "NICDC corridor masterplan and NHAI construction milestone tracking.",
    confidence: "sourced",
    status: "editorial",
    geography: "Chennai–Hosur–Bengaluru, TN & KA",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Scheduled 2028 expansion horizon; must be treated as scenario capacity rather than present throughput.",
  },
  {
    id: "evid_mh_jnpt_scale",
    title: "JNPA India #1 major container gateway scale",
    claim:
      "Jawaharlal Nehru Port Authority handled 7.3M TEUs in FY 2024-25 (~13.5% YoY) and 102.01 MMT total cargo in FY 2025-26, serving Pune engineering and Mumbai-MMR industry.",
    sourceIds: ["ipa_ports", "pib_infra"],
    methodology:
      "Ministry of Ports, Shipping & Waterways / JNPA reported fiscal container TEU and total tonnage figures.",
    confidence: "sourced",
    status: "observed",
    geography: "Nhava Sheva (JNPA), Maharashtra",
    periodStart: "2024-04",
    periodEnd: "2026-03",
    publishedAt: "2026-04",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "JNPA totals cover multi-sector export-import container and bulk trade; Pune auto/engineering share is not published separately.",
  },
  {
    id: "evid_mh_macro_workforce",
    title: "Maharashtra GDP scale, ITI capacity & SFURTI clusters",
    claim:
      "Maharashtra anchors ~13.7% of India's nominal GDP and ~15.5% export share midpoint alongside 1,021 ITIs (1,86,932 seats) and 19 functional SFURTI clusters spanning 11,789 artisans.",
    sourceIds: ["rbi_handbook_states", "msde_dgt_iti", "sfurti_msme"],
    methodology:
      "RBI/MoSPI state macroeconomic shares combined with MSDE/DGT parliamentary ITI figures and MSME SFURTI functional registry counts.",
    confidence: "sourced",
    status: "observed",
    geography: "Maharashtra",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "evid_mh_steel_supply_modeled",
    title: "Jamshedpur & Bhilai automotive steel feed into Pune",
    claim:
      "Flat and structural steel from Jharkhand/Odisha (Jamshedpur–Rourkela) and Chhattisgarh (Bhilai) supply western automotive stamping, forging, and heavy machinery plants in Pune–Chakan.",
    sourceIds: ["ibm_minerals", "siam_acma_auto", "gravity_flow_model"],
    methodology:
      "Modeled metallurgical supply corridor linking eastern integrated steel output to western auto/engineering demand.",
    confidence: "modeled",
    status: "modeled",
    geography: "Jamshedpur / Bhilai -> Pune–Chakan (MH)",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Indian Railways does not publish open plant-to-plant steel rail tonnage; flow weight reflects structural gravity estimation.",
  },
  {
    id: "evid_mh_vadhavan_pipeline",
    title: "Vadhavan Deep-Draft Mega Port (2030 horizon)",
    claim:
      "Cabinet-approved Vadhavan Port north of Mumbai-MMR targets 2030 deep-water container operations linked to the Western DFC.",
    sourceIds: ["pib_infra", "dfccil_status", "ipa_ports"],
    methodology: "Government of India Cabinet / Sagarmala port development release.",
    confidence: "sourced",
    status: "editorial",
    geography: "Palghar / Vadhavan, Maharashtra",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat: "Greenfield 2030 planned capacity; excluded from current operational port throughput.",
  },
  {
    id: "evid_gj_merch_exports",
    title: "Gujarat #1 national merchandise export engine",
    claim:
      "Gujarat commands ~25–30% (~27.5% midpoint) of India's merchandise exports via Mundra, Hazira, and Kandla ports while generating ~8.3% of India's GDP.",
    sourceIds: ["rbi_handbook_states", "ipa_ports"],
    methodology:
      "RBI Handbook of Statistics on Indian States and NITI Aayog Export Preparedness Index large-state shares.",
    confidence: "derived",
    status: "estimated",
    geography: "Gujarat",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Gujarat's high merchandise export share is heavily weighted by Jamnagar refining and petrochemicals alongside engineering, chemicals, and textiles.",
  },
  {
    id: "evid_gj_sanand_workforce",
    title: "Gujarat ITI training capacity & SFURTI artisan footprint",
    claim:
      "Gujarat operates 474 ITIs with 1,13,268 training seats alongside 11 functional SFURTI clusters covering 5,581 artisans, feeding Ahmedabad–Sanand–Vadodara factory floors and rural textiles.",
    sourceIds: ["msde_dgt_iti", "sfurti_msme"],
    methodology:
      "Exact aggregation of MSDE/DGT state ITI seat counts and MSME SFURTI functional registry records.",
    confidence: "sourced",
    status: "observed",
    geography: "Gujarat",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "evid_gj_wdfc_dme_freight",
    title: "Western DFC heavy-haul rail & Delhi–Mumbai Expressway",
    claim:
      "The 1,506 km double-stack electric Western Dedicated Freight Corridor connects northern NCR/Haryana suppliers across Gujarat to Mundra and JNPT, complemented by the 1,386 km Delhi–Mumbai Expressway.",
    sourceIds: ["dfccil_status", "nhai_bharatmala"],
    methodology: "DFCCIL and NHAI published corridor alignment and commissioning updates.",
    confidence: "sourced",
    status: "observed",
    geography: "Dadri–Rewari–Ahmedabad–Mundra/JNPT",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Corridor speeds (<24h container transit vs ~60h legacy rail) rely on operational WDFC double-stack sections; feeder sidings determine factory-gate capture.",
  },
  {
    id: "evid_gj_talent_modeled",
    title: "IIT Gandhinagar & Ahmedabad R&D pipeline to Sanand",
    claim:
      "IIT Gandhinagar, IIM Ahmedabad, and state engineering institutes supply mechanical, chemical, and semiconductor-packaging talent ~35 km west to Sanand industrial parks.",
    sourceIds: ["nirf_aishe", "gravity_flow_model"],
    methodology:
      "Regional proximity gravity linkage connecting Gandhinagar–Ahmedabad institutes to Sanand–Vadodara clusters.",
    confidence: "modeled",
    status: "modeled",
    geography: "Gandhinagar–Ahmedabad -> Sanand (GJ)",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Plant-level hiring ratios from specific institutes are not audited publicly; modeled adjacency link.",
  },
  {
    id: "evid_dholera_2027_pipeline",
    title: "Dholera SIR semiconductor & clean-tech industrial node (2027+)",
    claim:
      "Under-construction Tata Electronics wafer fab and DMIC clean-tech infrastructure at Dholera SIR target post-2027 commissioning.",
    sourceIds: ["nicdc_corridors", "pib_infra"],
    methodology: "NICDC / India Semiconductor Mission public project milestone summary.",
    confidence: "sourced",
    status: "editorial",
    geography: "Dholera SIR, Gujarat",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat: "Scheduled construction horizon; not active industrial output.",
  },
  {
    id: "evid_east_minerals_scale",
    title: "Chota Nagpur, Odisha & Chhattisgarh mineral & steel dominance",
    claim:
      "Jharkhand, Odisha, and Chhattisgarh anchor 60%+ of India's iron ore and coal reserves alongside primary integrated steel (Tata Steel Jamshedpur/Kalinganagar, SAIL Bhilai/Rourkela) and aluminium smelters exporting via Paradip and Visakhapatnam.",
    sourceIds: ["ibm_minerals", "ipa_ports"],
    methodology:
      "Indian Bureau of Mines regional mineral reserve concentration paired with IPA east-coast bulk port export structure.",
    confidence: "sourced",
    status: "observed",
    geography: "Jharkhand–Odisha–Chhattisgarh",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat:
      "Mineral tonnage mixes captive steel mill feeds with export pellets/coal; open mine-by-mine monthly rail dispatches are aggregated annually.",
  },
  {
    id: "evid_east_iti_sfurti",
    title: "Odisha, Jharkhand & Chhattisgarh ITI and SFURTI density",
    claim:
      "Odisha leads India's eastern artisan cluster density (40 SFURTI functional clusters employing 24,095 artisans plus 500 ITIs), complemented by Jharkhand (12 clusters / 6,325 artisans; 347 ITIs / 55,872 seats) and Chhattisgarh (4 clusters / 2,819 artisans; 221 ITIs / 32,668 seats).",
    sourceIds: ["sfurti_msme", "msde_dgt_iti"],
    methodology:
      "Direct state summation from Ministry of MSME SFURTI DPR Functional list and MSDE Lok Sabha Q. 1348 matrix.",
    confidence: "sourced",
    status: "observed",
    geography: "Odisha, Jharkhand & Chhattisgarh",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "evid_ecic_2030_horizon",
    title: "East Coast Economic Corridor (ECIC) 2030 pipeline",
    claim:
      "Planned 1,650 km East Coast Economic Corridor connecting Kolkata, Paradip, Kalinganagar, Visakhapatnam, and Chennai targets upgraded port-led industrialization by 2030.",
    sourceIds: ["nicdc_corridors"],
    methodology: "NICDC / DPIIT corridor planning framework.",
    confidence: "sourced",
    status: "editorial",
    geography: "Kolkata–Paradip–Vizag–Chennai",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
    caveat: "Long-term 2030 masterplan; distinct from active rail trunks operating today.",
  },
  {
    id: "evid_economic_survey_2025_26",
    title: "Economic Survey 2025-26: State NSDP, Bank Credit-Deposit Ratio & Top Crop Shares",
    claim:
      "RBI March 2025 Statistical Appendix Table 3.3 shows southern and financial-industrial states absorbing bank credit above local deposit bases (AP 151.1% CDR, TN 115.4%, TG 111.6%, MH 98.1%) while eastern mineral states remain net deposit exporters (JH 39.3%, OD 48.1%). Table 1.18 documents 2024-25 crop specialization led by UP, MP, MH, GJ, KA, TG, and WB.",
    sourceIds: ["economic_survey_2025_26", "rbi_handbook_states"],
    methodology:
      "Direct extraction from Ministry of Finance Economic Survey 2025-26 Statistical Appendix (Tables 1.10A, 1.11A, 1.18, and 3.3).",
    confidence: "sourced",
    status: "observed",
    geography: "All States & UTs, India",
    periodStart: "2024",
    periodEnd: "2025",
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "evid_es2025_pc_nsdp",
    title: "Per Capita NSDP time series 2016-17 to 2024-25 (Economic Survey Table 1.11A)",
    claim:
      "Per-capita Net State Domestic Product at current prices (2011-12 series, as on 01.08.2025) by state and year, e.g. Telangana Rs 387,623 and Karnataka Rs 380,906 in 2024-25 vs Bihar Rs 69,321; NA cells are omitted, never zero-filled.",
    sourceIds: ["economic_survey_2025_26"],
    methodology:
      "Direct transcription of Economic Survey 2025-26 Statistical Appendix Table 1.11A PDF by scripts/build-nsdp-series.py (pdfplumber); see NSDP_SERIES_OBSERVATIONS for row-level values.",
    confidence: "sourced",
    status: "observed",
    geography: "All States & UTs, India",
    periodStart: "2016-17",
    periodEnd: "2024-25",
    publishedAt: "2026",
    lastVerifiedAt: "2026-12-10",
    caveat:
      "State DES estimates; latest year is an advance estimate subject to revision. 2023-24 values here supersede the older RBI Handbook round previously used for the snapshot.",
  },
  {
    id: "evid_es2025_nsdp",
    title: "NSDP time series 2016-17 to 2024-25 (Economic Survey Table 1.10A)",
    claim:
      "Net State Domestic Product at current prices (Rs crore, 2011-12 series, as on 01.08.2025) by state and year; NSDP is net of depreciation and is not comparable to GSDP snapshot figures without adjustment.",
    sourceIds: ["economic_survey_2025_26"],
    methodology:
      "Direct transcription of Economic Survey 2025-26 Statistical Appendix Table 1.10A PDF by scripts/build-nsdp-series.py (pdfplumber); see NSDP_SERIES_OBSERVATIONS for row-level values.",
    confidence: "sourced",
    status: "observed",
    geography: "All States & UTs, India",
    periodStart: "2016-17",
    periodEnd: "2024-25",
    publishedAt: "2026",
    lastVerifiedAt: "2026-12-10",
    caveat:
      "NSDP (net) must not be mixed with GSDP (gross) series; latest year is an advance estimate.",
  },
];
