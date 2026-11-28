import type { CorridorBrief } from "@/lib/schemas";

export const CORRIDOR_BRIEFS: CorridorBrief[] = [
  {
    id: "brief_chennai_hosur_corridor",
    title: "Chennai–Sriperumbudur–Hosur Electronics EMS & Auto Corridor",
    shortLabel: "Chennai–Hosur",
    subtitle:
      "India's deepest electronics contract assembly (Foxconn/Pegatron) paired with passenger/two-wheeler auto manufacturing and 107 MMT twin-port access.",
    sectorLabel: "Electronics EMS, Precision Auto & Two-Wheeler Manufacturing",
    primaryNodeIds: ["ind_chennai_hosur_auto"],
    corridorIds: ["corr_cbic_southern", "corr_golden_quad_south"],
    gatewayNodeIds: ["port_chennai_ennore", "city_chennai_metro"],
    stateCodes: ["TN", "KA"],
    camera: { lng: 78.95, lat: 12.88, zoom: 6.45, pitch: 26, bearing: -4 },
    takeaway: {
      conclusion:
        "Chennai–Hosur succeeds on durable industrial fundamentals—electronics EMS scaling alongside multi-powertrain auto plants (Hyundai, TVS, Ashok Leyland), immediate east-coast twin-port scale (107.0 MMT in FY 2025-26), and Bengaluru R&D 70 km west.",
      counterpoint:
        "Kamarajar Port is already ~88% utilized ahead of its sanctioned Rs 4,288 cr terminal expansion, while pure-EV passenger growth lagged expectations across India due to sparse highway charging and grid bottlenecks.",
      confidence: "derived",
      caveat:
        "Twin-port MMT/TEUs, TN ITI capacity (415 ITIs / 71,488 seats), and SFURTI clusters (19 / 19,244 artisans) are observed; Bengaluru->Hosur R&D spillovers are inferred from facility siting.",
      evidenceIds: [
        "evid_tn_port_throughput",
        "evid_tn_electronics_auto_base",
        "evid_tn_workforce_sfurti",
        "evid_blr_hosur_rnd_bridge",
      ],
    },
    whatChanged: {
      since2020: [
        {
          label: "Electronics EMS Smartphone & Component Scale-Up",
          detail:
            "Sriperumbudur diversified beyond ICE cars into contract smartphone and electronics manufacturing (Foxconn, Pegatron) leveraging short container hops to Chennai docks.",
          status: "completed",
          period: "2020-2025",
          evidenceId: "evid_tn_electronics_auto_base",
        },
        {
          label: "Chennai–Kamarajar Twin-Port Scale (107.0 MMT)",
          detail:
            "Combined throughput hit 107.0 MMT and ~2.6M TEUs in FY 2025-26 across auto Ro-Ro, electronics containers, and industrial cargo.",
          status: "completed",
          period: "FY 2025-26",
          evidenceId: "evid_tn_port_throughput",
        },
      ],
      through2030: [
        {
          label: "Kamarajar Second Container Terminal (PPP)",
          detail:
            "Cabinet-sanctioned Rs 4,288 crore PPP terminal targeting +2.0M TEUs/yr deep-draft capacity (18m draft) to relieve current 88% utilization.",
          status: "planned",
          period: "2026-2030 pipeline",
          evidenceId: "evid_kamarajar_expansion",
        },
        {
          label: "Chennai–Bengaluru Industrial Corridor (CBIC)",
          detail:
            "560 km industrial expressway-and-node upgrade connecting Hosur, Tumakuru, and Ponneri through ~2028.",
          status: "under_construction",
          period: "2028 horizon",
          evidenceId: "evid_cbic_southern_pipeline",
        },
      ],
    },
    risksAndUnknowns: [
      {
        title: "Charging & Grid Limits Slow Pure-EV 4W Pivot",
        detail:
          "Highway fast-charging gaps and urban grid limits pushed domestic mass-market buyers toward CNG, hybrids, and ICE models—making broad electronics EMS + multi-powertrain auto far more durable than pure-EV projections.",
        kind: "constraint",
      },
      {
        title: "Twin-Port Terminal Headroom (88% Utilization)",
        detail:
          "Until Kamarajar's sanctioned +2.0M TEU container terminal goes live, peak container turnaround competes between EMS imports and auto exports.",
        kind: "constraint",
      },
      {
        title: "Plant-Level Export Value Disaggregation",
        detail:
          "Open statutory filings track state merchandise exports (~11.5% share) and port TEUs rather than firm-by-firm Sriperumbudur value addition.",
        kind: "data_gap",
      },
    ],
    dataGaps: [
      "Audited annual factory-gate electronics EMS vs automotive value-added breakdown across Sriperumbudur–Hosur is not published in open ASI district tables.",
      "Dedicated auto Ro-Ro vs electronics container share inside Chennai/Kamarajar's 107 MMT total throughput is undisclosed.",
      "Interstate component tonnage crossing Hosur–Bengaluru highways is modeled rather than directly metered.",
    ],
    evidenceIds: [
      "evid_tn_port_throughput",
      "evid_kamarajar_expansion",
      "evid_tn_electronics_auto_base",
      "evid_tn_workforce_sfurti",
      "evid_blr_hosur_rnd_bridge",
      "evid_cbic_southern_pipeline",
    ],
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "brief_pune_chakan_jnpt",
    title: "Pune–Chakan Engineering & JNPA Container Spine",
    shortLabel: "Pune–Chakan",
    subtitle:
      "Mature tier-1 mechanical/auto forging depth, Mumbai financial capital, 1,021 MSDE ITIs, and India's #1 container port (102.01 MMT / 7.3M TEUs).",
    sectorLabel: "Precision Engineering, Multi-Powertrain Auto & Pharma-Biotech",
    primaryNodeIds: ["ind_pune_chakan_auto"],
    corridorIds: ["corr_golden_quad_south", "corr_mumbai_howrah_rail", "corr_samruddhi"],
    gatewayNodeIds: ["port_jnpt", "port_vadhavan", "city_mumbai_mmr", "air_navi_mumbai"],
    stateCodes: ["MH"],
    camera: { lng: 73.55, lat: 18.85, zoom: 6.5, pitch: 26, bearing: 6 },
    takeaway: {
      conclusion:
        "Pune–Chakan anchors India's deepest brownfield tier-1 machining, forging, commercial-vehicle, and biologics cluster inside Maharashtra (~13.7% GDP share, 1,021 ITIs, and JNPA's 7.3M TEU gateway).",
      counterpoint:
        "Unlike flat coastal parks in Gujarat or Chennai, Pune exports must descend congested Western Ghats alignments toward JNPA, and brownfield land scarcity pushes greenfield expansion east toward Samruddhi and north toward Vadhavan (2030).",
      confidence: "derived",
      caveat:
        "JNPA TEUs/MMT, state ITI seats (1,86,932), and SFURTI clusters (19 / 11,789 artisans) are observed; rail steel inflows from Jharkhand and Chhattisgarh are modeled.",
      evidenceIds: [
        "evid_mh_jnpt_scale",
        "evid_mh_macro_workforce",
        "evid_mh_steel_supply_modeled",
      ],
    },
    whatChanged: {
      since2020: [
        {
          label: "JNPA Container Scale-Up (7.3M TEUs / 102.01 MMT)",
          detail:
            "Nhava Sheva expanded to 7.3M TEUs in FY 2024-25 (+13.5% YoY) and 102.01 MMT in FY 2025-26, linking Samruddhi hinterland freight to Atlantic and Middle East routes.",
          status: "completed",
          period: "FY 2024-26",
          evidenceId: "evid_mh_jnpt_scale",
        },
        {
          label: "Samruddhi Expressway Inland Coupling",
          detail:
            "Operational 701 km corridor cut central-to-western Maharashtra trucking times, pulling Nashik horticulture and Nagpur MMLP cargo toward JNPA.",
          status: "completed",
          period: "2025",
          evidenceId: "evid_mh_macro_workforce",
        },
      ],
      through2030: [
        {
          label: "Vadhavan Deep-Draft Mega Port + WDFC Link",
          detail:
            "Planned 2030 deep-water container hub north of MMR designed to decongest JNPA western approaches and pull WDFC heavy-haul traffic.",
          status: "planned",
          period: "2030 pipeline",
          evidenceId: "evid_mh_vadhavan_pipeline",
        },
        {
          label: "Ghat Missing-Link & Navi Mumbai Air Cargo",
          detail:
            "Expressway gradient bypasses and greenfield air cargo target lower turnaround times between Pune/Chakan plants and MMR gateways.",
          status: "under_construction",
          period: "2025-2028",
          evidenceId: "evid_mh_jnpt_scale",
        },
      ],
    },
    risksAndUnknowns: [
      {
        title: "Western Ghats Freight Bottleneck",
        detail:
          "Export-bound vehicles and machined containers between Chakan and JNPA cross monsoon-sensitive ghat inclines until missing-link bypasses finish.",
        kind: "constraint",
      },
      {
        title: "Long-Haul Steel Rail Dependency (>1,400 km)",
        detail:
          "Western auto and forging plants remain tied to eastern flat-steel deliveries from Jharkhand, Odisha, and Chhattisgarh.",
        kind: "methodology",
      },
    ],
    dataGaps: [
      "Open plant-level split across Pune ICE passenger, CNG, commercial vehicle, and component export lines.",
      "Audited Indian Railways origin-destination tonnage carrying Jamshedpur/Bhilai steel specifically into Pune.",
    ],
    evidenceIds: [
      "evid_mh_jnpt_scale",
      "evid_mh_macro_workforce",
      "evid_mh_steel_supply_modeled",
      "evid_mh_vadhavan_pipeline",
    ],
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "brief_gujarat_wdfc_export",
    title: "Ahmedabad–Sanand–Mundra WDFC Export Corridor",
    shortLabel: "Gujarat–WDFC",
    subtitle:
      "India's #1 merchandise export engine (~27.5% share), chemical-pharma base, auto & OSAT assembly, and 1,506 km electric Western DFC rail.",
    sectorLabel: "Chemicals, Refining Exports, Auto & Semiconductor ATMP",
    primaryNodeIds: ["ind_sanand_auto_semi", "ind_ahmedabad_vadodara"],
    corridorIds: ["corr_wdfc", "corr_golden_quad_west", "corr_dme"],
    gatewayNodeIds: ["port_mundra", "city_ahmedabad_gift", "ind_dholera_semicon"],
    stateCodes: ["GJ"],
    camera: { lng: 72.35, lat: 22.75, zoom: 6.45, pitch: 26, bearing: 4 },
    takeaway: {
      conclusion:
        "Gujarat pairs large industrial land parcels at Sanand–Vadodara–Dholera with the 1,506 km double-stack electric Western DFC directly into Mundra and Hazira inside India's #1 merchandise exporting state (~27.5% share).",
      counterpoint:
        "Gujarat's ~27.5% merchandise export headline is heavily inflated by Jamnagar petroleum & bulk chemicals; domestic engineering/semicon OSAT ecosystems in Sanand remain younger than Pune or Chennai.",
      confidence: "derived",
      caveat:
        "Merchandise export share (~25–30% range) and ITI/SFURTI counts (474 ITIs / 11 SFURTI clusters) are documented; Mundra private port cargo isn't disaggregated in the IPA 12-Major-Port statutory series.",
      evidenceIds: [
        "evid_gj_merch_exports",
        "evid_gj_sanand_workforce",
        "evid_gj_wdfc_dme_freight",
      ],
    },
    whatChanged: {
      since2020: [
        {
          label: "Western DFC Electric Double-Stack Spine",
          detail:
            "1,506 km WDFC cut northern NCR-to-Gujarat port rail transit from ~60+ hours to under 24 hours, feeding Mundra and Kandla.",
          status: "completed",
          period: "2024-2025",
          evidenceId: "evid_gj_wdfc_dme_freight",
        },
        {
          label: "Sanand Auto Modernization & Micron ATMP Groundwork",
          detail:
            "Large industrial tracts around Sanand expanded multi-powertrain auto export assembly alongside Micron semiconductor packaging investment.",
          status: "completed",
          period: "2022-2025",
          evidenceId: "evid_gj_sanand_workforce",
        },
      ],
      through2030: [
        {
          label: "Delhi–Mumbai Expressway Full Gujarat Alignment",
          detail:
            "Eight-lane greenfield expressway tightening Vadodara–Surat–JNPT heavy truck transit through 2026.",
          status: "under_construction",
          period: "2026 horizon",
          evidenceId: "evid_gj_wdfc_dme_freight",
        },
        {
          label: "Dholera SIR Wafer Fab & Clean-Tech Node",
          detail:
            "Under-construction Tata Electronics wafer fab south of Ahmedabad targeting post-2027 industrial scale.",
          status: "planned",
          period: "2027+ pipeline",
          evidenceId: "evid_dholera_2027_pipeline",
        },
      ],
    },
    risksAndUnknowns: [
      {
        title: "Non-Major Port Statistical Comparability",
        detail:
          "Because Mundra is a private non-major port, IPA Major Port statutory PDFs do not publish identical commodity/TEU tables alongside JNPA and Chennai.",
        kind: "data_gap",
      },
      {
        title: "Refining Skew in State Export Headlines",
        detail:
          "Subtracting refined petroleum from Gujarat's exports highlights how much manufacturing growth still depends on chemicals, textiles, and emerging assembly.",
        kind: "methodology",
      },
    ],
    dataGaps: [
      "Uniform fiscal Mundra TEU/tonnage breakdown directly matching IPA Major Port FY 2025-26 tables.",
      "Share of Sanand auto assembly actually utilizing electric WDFC rail sidings vs NH-48 road trucks.",
    ],
    evidenceIds: [
      "evid_gj_merch_exports",
      "evid_gj_sanand_workforce",
      "evid_gj_wdfc_dme_freight",
      "evid_gj_talent_modeled",
      "evid_dholera_2027_pipeline",
    ],
    lastVerifiedAt: "2026-11-28",
  },
  {
    id: "brief_eastern_minerals_steel",
    title: "Chota Nagpur–Bailadila–Paradip Steel & Artisan Belt",
    shortLabel: "Eastern Steel",
    subtitle:
      "India's primary mineral-to-metals engine (60%+ iron ore & coal) feeding western auto/railways while anchoring India's densest MSME SFURTI artisan belts.",
    sectorLabel: "Integrated Steel, Aluminium Smelting, Coal & SFURTI Clusters",
    primaryNodeIds: ["res_chota_nagpur_ore", "res_bailadila_bhilai_cg", "ind_jamshedpur_rourkela"],
    corridorIds: ["corr_mumbai_howrah_rail"],
    gatewayNodeIds: ["port_paradip", "port_vizag", "ind_kalinganagar_angul"],
    stateCodes: ["JH", "OD", "CG"],
    camera: { lng: 84.5, lat: 21.8, zoom: 5.9, pitch: 24, bearing: -4 },
    takeaway: {
      conclusion:
        "Eastern & central India captures heavy primary metals conversion (Tata Steel, SAIL Bhilai/Rourkela, NALCO) directly atop 60%+ iron-ore and coal reserves, while simultaneously supporting dense MSME artisan networks (40 SFURTI clusters / 24,095 artisans in Odisha alone).",
      counterpoint:
        "High raw tonnage and primary smelting GVA contrast sharply with lower IT services exports and constrained downstream consumer-goods assembly compared with Maharashtra, Tamil Nadu, and Karnataka.",
      confidence: "sourced",
      caveat:
        "IBM mineral belt shares, Paradip/Vizag port links, and state MSDE/SFURTI totals are observed; long-haul steel freight volume westward to Pune is modeled.",
      evidenceIds: [
        "evid_east_minerals_scale",
        "evid_east_iti_sfurti",
        "evid_mh_steel_supply_modeled",
      ],
    },
    whatChanged: {
      since2020: [
        {
          label: "Coastal Steel & Aluminium Expansion at Kalinganagar–Angul",
          detail:
            "Odisha expanded flat-steel and aluminium smelting tied directly by dedicated rail to Paradip and Dhamra deep-draft berths.",
          status: "completed",
          period: "2020-2025",
          evidenceId: "evid_east_minerals_scale",
        },
        {
          label: "Dense SFURTI Rural Enterprise Rollout",
          detail:
            "Odisha (40 clusters, 24,095 artisans) and Jharkhand (12 clusters, 6,325 artisans) scaled decentralized agro, bamboo, and handloom CFCs alongside heavy industry.",
          status: "completed",
          period: "2020-2025",
          evidenceId: "evid_east_iti_sfurti",
        },
      ],
      through2030: [
        {
          label: "East Coast Economic Corridor (ECIC) 2030",
          detail:
            "Planned 1,650 km coastal industrial corridor linking Kolkata, Paradip, Kalinganagar, and Visakhapatnam southward toward Chennai.",
          status: "planned",
          period: "2030 pipeline",
          evidenceId: "evid_ecic_2030_horizon",
        },
      ],
    },
    risksAndUnknowns: [
      {
        title: "Primary Extraction vs Downstream Value Capture",
        detail:
          "How can Odisha, Jharkhand, and Chhattisgarh retain higher-margin precision machining and consumer fabrication instead of shipping semi-finished coils west?",
        kind: "constraint",
      },
      {
        title: "Single-Line KK Rail Gradient Exposure (Bailadila->Vizag)",
        detail:
          "Bailadila high-grade hematite evacuation down the Eastern Ghats to Vizag faces terrain capacity limits during peak monsoon maintenance.",
        kind: "constraint",
      },
    ],
    dataGaps: [
      "Open plant-level split separating captive domestic rail-steel tonnage from merchant coil dispatches.",
      "Annual per-cluster revenue turnover across all 40 Odisha SFURTI CFCs beyond statutory GOI outlay and artisan counts.",
    ],
    evidenceIds: [
      "evid_east_minerals_scale",
      "evid_east_iti_sfurti",
      "evid_mh_steel_supply_modeled",
      "evid_ecic_2030_horizon",
    ],
    lastVerifiedAt: "2026-11-28",
  },
];
