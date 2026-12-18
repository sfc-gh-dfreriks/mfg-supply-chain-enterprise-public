// Generated from ontology/domain.yml and profile.yml. Do not edit: change the spec and regenerate.
export const SENSE_PREVIEW = {
  "domain": "Supply Chain Enterprise",
  "contextName": "SUPPLY_CHAIN_ENTERPRISE",
  "contextFqn": "MFG_SUPPLY_CHAIN_ENT.PUBLIC.SUPPLY_CHAIN_ENTERPRISE",
  "semanticView": "SUPPLY_CHAIN_ENTERPRISE",
  "scope": [
    {
      "kind": "Ontology views",
      "pattern": "MFG_SUPPLY_CHAIN_ENT.ONTOLOGY.*",
      "why": "the entity views and scenario inputs the governed concepts are bound to"
    },
    {
      "kind": "Consumption layer",
      "pattern": "MFG_SUPPLY_CHAIN_ENT.GOLD.*",
      "why": "the marts every page and metric is built on"
    },
    {
      "kind": "Write-back",
      "pattern": "MFG_SUPPLY_CHAIN_ENT.S4_WRITEBACK.*",
      "why": "the simulated S/4HANA tables the governed actions change"
    },
    {
      "kind": "Semantic view",
      "pattern": "MFG_SUPPLY_CHAIN_ENT.SEMANTIC.SUPPLY_CHAIN_ENTERPRISE",
      "why": "governed metrics and dimensions, with verified queries"
    },
    {
      "kind": "Query history",
      "pattern": "MFG_SUPPLY_CHAIN_ENT.*",
      "why": "how people actually query and join these objects"
    }
  ],
  "questions": [
    "Which plants does a supplier failure reach, and how much monthly flow is at risk?",
    "Which plant has spare capacity to make a material category another plant loses?",
    "Which customers received a component lot, and through which system serials?"
  ],
  "ungoverned": [
    "FCT_BOM_EXPLOSION",
    "FCT_CONSENSUS_PLAN",
    "FCT_CONTROL_TOWER_ALERTS",
    "FCT_COST_VARIANCE",
    "FCT_DEMAND_SENSING",
    "FCT_EQUIPMENT_OUTAGE",
    "FCT_FORECAST_ACCURACY",
    "FCT_FREIGHT_COST",
    "FCT_MATERIAL_MASTER_QUALITY",
    "FCT_MRP_EXCEPTIONS",
    "FCT_OEE",
    "FCT_QUALITY_NOTIFICATION",
    "FCT_SAFETY_STOCK_RECO",
    "FCT_SOP_SCENARIO",
    "FCT_SUPPLIER_QUALITY",
    "FCT_WAREHOUSE_PRODUCTIVITY",
    "MART_SC_KPIS"
  ]
} as const;
