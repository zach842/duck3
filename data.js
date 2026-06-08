const REG_DATA = {
  "Maryland": {
    status: "verified-starter",
    seasonYear: "2025-2026",
    sourceNote: "Starter data modeled from official Maryland/eRegulations 2025-2026 waterfowl summaries.",
    required: ["Maryland hunting license or valid exemption","Maryland Migratory Game Bird Stamp / HIP printed validation","Federal Duck Stamp or proof of purchase for hunters age 16+"],
    zones: {
      "Eastern Duck Zone": {
        type: "duck",
        description: "Eastern Maryland duck zone. Final app needs exact GIS polygon from Maryland DNR zone map.",
        seasons: [
          {id:"regular_duck", name:"Regular Duck Season", start:"2025-10-11", end:"2025-10-18"},
          {id:"regular_duck", name:"Regular Duck Season", start:"2025-11-15", end:"2025-11-28"},
          {id:"regular_duck", name:"Regular Duck Season", start:"2025-12-16", end:"2026-01-31"},
          {id:"black_duck", name:"Black Duck Season", start:"2025-11-15", end:"2025-11-28"},
          {id:"black_duck", name:"Black Duck Season", start:"2025-12-16", end:"2026-01-31"},
          {id:"teal", name:"September Teal", start:"2025-09-18", end:"2025-09-27"}
        ],
        limits: { total_ducks:6, mallard:4, mallard_hen:2, wood_duck:3, black_duck:2, canvasback:2, pintail:3, redhead:2, scaup:{default:1,segments:[{start:"2026-01-09",end:"2026-01-31",limit:2}]}, sea_duck_total:4, scoter:3, long_tailed_duck:3, eider:3, eider_hen:1, coot:15, teal:6 },
        shootingHours: "One-half hour before sunrise to sunset for duck/coot seasons."
      },
      "Western Duck Zone": {
        type: "duck",
        description: "Western Maryland duck zone. Final app needs exact GIS polygon from Maryland DNR zone map.",
        seasons: [
          {id:"regular_duck", name:"Regular Duck Season", start:"2025-10-04", end:"2025-10-18"},
          {id:"regular_duck", name:"Regular Duck Season", start:"2025-11-22", end:"2025-11-28"},
          {id:"regular_duck", name:"Regular Duck Season", start:"2025-12-16", end:"2026-01-31"},
          {id:"black_duck", name:"Black Duck Season", start:"2025-11-22", end:"2025-11-28"},
          {id:"black_duck", name:"Black Duck Season", start:"2025-12-16", end:"2026-01-31"}
        ],
        limits: { total_ducks:6, mallard:4, mallard_hen:2, wood_duck:3, black_duck:2, canvasback:2, pintail:3, redhead:2, scaup:{default:1,segments:[{start:"2026-01-09",end:"2026-01-31",limit:2}]}, sea_duck_total:4, scoter:3, long_tailed_duck:3, eider:3, eider_hen:1, coot:15 },
        shootingHours: "One-half hour before sunrise to sunset for duck/coot seasons."
      },
      "Atlantic Population Goose Zone": {
        type: "goose",
        description: "Maryland AP Canada goose zone starter package.",
        seasons: [
          {id:"ap_goose", name:"Migratory Canada Goose - AP Zone", start:"2025-12-19", end:"2026-01-03"},
          {id:"ap_goose", name:"Migratory Canada Goose - AP Zone", start:"2026-01-14", end:"2026-01-31"}
        ],
        limits: { canada_goose:1, dark_goose_total:1 },
        shootingHours: "One-half hour before sunrise to sunset."
      },
      "Light Goose Statewide": {
        type: "goose",
        description: "Snow, blue, and Ross's geese statewide starter package.",
        seasons: [
          {id:"light_goose", name:"Light Goose Season", start:"2025-10-01", end:"2025-11-28"},
          {id:"light_goose", name:"Light Goose Season", start:"2025-12-15", end:"2026-01-31"},
          {id:"light_goose_co", name:"Light Goose Conservation Order", start:"2026-02-09", end:"2026-04-15"}
        ],
        limits: { light_goose:25, conservation_order_light_goose:999 },
        shootingHours: "Regular: one-half hour before sunrise to sunset. Conservation Order: one-half hour before sunrise to one-half hour after sunset."
      }
    },
    specialDays: [{name:"Youth, Veteran and Military Waterfowl Hunting Day", start:"2025-11-01", end:"2025-11-01"},{name:"Youth, Veteran and Military Waterfowl Hunting Day", start:"2026-02-07", end:"2026-02-07"}],
    sources: ["https://www.eregulations.com/maryland/hunting/migratory-game-bird-seasons-limits","https://dnr.maryland.gov/wildlife/Documents/Public-Hunting-Waterfowl-Regulation-Packet.pdf"]
  },
  "Virginia": {
    status: "verified-starter",
    seasonYear: "2025-2026",
    sourceNote: "Starter data modeled from Virginia DWR/eRegulations 2025-2026 migratory game bird rules.",
    required: ["Virginia hunting license or valid exemption","HIP registration","Virginia Migratory Waterfowl Conservation Stamp","Federal Duck Stamp for hunters age 16+"],
    zones: {
      "Statewide Duck Zone": {
        type:"duck",
        description:"Virginia statewide duck season package. Local WMA restrictions must still be checked.",
        seasons:[{id:"regular_duck", name:"Regular Duck Season", start:"2025-10-10", end:"2025-10-13"},{id:"regular_duck", name:"Regular Duck Season", start:"2025-11-19", end:"2025-11-30"},{id:"regular_duck", name:"Regular Duck Season", start:"2025-12-19", end:"2026-01-31"},{id:"black_duck", name:"Black Duck Season", start:"2025-11-19", end:"2025-11-30"},{id:"black_duck", name:"Black Duck Season", start:"2025-12-19", end:"2026-01-31"}],
        limits:{ total_ducks:6, mallard:4, mallard_hen:2, wood_duck:3, black_duck:2, canvasback:2, pintail:3, redhead:2, scaup:{default:1,segments:[{start:"2026-01-12",end:"2026-01-31",limit:2}]}, sea_duck_total:4, scoter:3, eider:3, eider_hen:1, long_tailed_duck:3, coot:15 },
        shootingHours:"One-half hour before sunrise to sunset for waterfowl."
      },
      "Light Goose Statewide": {
        type:"goose",
        description:"Virginia statewide light goose starter package.",
        seasons:[{id:"light_goose", name:"Light Goose Regular Season", start:"2025-10-18", end:"2026-01-31"}],
        limits:{light_goose:25},
        shootingHours:"One-half hour before sunrise to sunset."
      }
    },
    specialDays:[{name:"Youth and Veterans Waterfowl Hunting Day", start:"2025-10-25", end:"2025-10-25"},{name:"Youth and Veterans Waterfowl Hunting Day", start:"2026-02-07", end:"2026-02-07"}],
    sources:["https://dwr.virginia.gov/hunting/regulations/migratory-gamebirds/","https://www.eregulations.com/virginia/hunting/game-bird"]
  },
  "Delaware": {
    status:"placeholder",
    seasonYear:"2025-2026",
    sourceNote:"Placeholder package only. Needs full DNREC annual guide extraction before field use.",
    required:["Delaware hunting license or LEN","HIP number","Delaware waterfowl stamp where required","Federal Duck Stamp for hunters age 16+"],
    zones:{"Statewide Starter Zone":{type:"duck",description:"Placeholder for Delaware duck/goose rules. Verify with DNREC guide.",seasons:[{id:"regular_duck", name:"Regular Duck Season Placeholder", start:"2025-11-01", end:"2026-01-31"}],limits:{total_ducks:6, mallard:4, mallard_hen:2, wood_duck:3, black_duck:2, canvasback:2, pintail:3, redhead:2, scaup:1, coot:15},shootingHours:"Check DNREC guide."}},
    specialDays:[],
    sources:["https://dnrec.delaware.gov/fish-wildlife/hunting/migratory-birds/"]
  },
  "North Carolina": {
    status:"placeholder",
    seasonYear:"2025-2026",
    sourceNote:"Placeholder package only. Needs NCWRC annual guide extraction and zone/special-area validation.",
    required:["North Carolina hunting license or exemption","HIP certification","State waterfowl privilege where required","Federal Duck Stamp for hunters age 16+"],
    zones:{"Statewide Starter Zone":{type:"duck",description:"Placeholder for North Carolina waterfowl rules. Verify with NC Wildlife guide.",seasons:[{id:"regular_duck", name:"Regular Duck Season Placeholder", start:"2025-11-01", end:"2026-01-31"}],limits:{total_ducks:6, mallard:4, mallard_hen:2, wood_duck:3, black_duck:2, canvasback:2, pintail:3, redhead:2, scaup:1, coot:15},shootingHours:"Check NCWRC guide."}},
    specialDays:[],
    sources:["https://www.ncwildlife.gov/hunting/waterfowl-north-carolina"]
  }
};

const SPECIES = [
  {id:"mallard", label:"Mallard", group:"duck"},
  {id:"mallard_hen", label:"Mallard Hen", group:"duck", parent:"mallard"},
  {id:"wood_duck", label:"Wood Duck", group:"duck"},
  {id:"black_duck", label:"Black Duck", group:"duck", requiresSeason:"black_duck"},
  {id:"canvasback", label:"Canvasback", group:"duck"},
  {id:"pintail", label:"Pintail", group:"duck"},
  {id:"redhead", label:"Redhead", group:"duck"},
  {id:"scaup", label:"Scaup", group:"duck"},
  {id:"scoter", label:"Scoter", group:"duck", seaDuck:true},
  {id:"long_tailed_duck", label:"Long-tailed Duck", group:"duck", seaDuck:true},
  {id:"eider", label:"Eider", group:"duck", seaDuck:true},
  {id:"eider_hen", label:"Eider Hen", group:"duck", seaDuck:true, parent:"eider"},
  {id:"coot", label:"Coot", group:"coot"},
  {id:"canada_goose", label:"Canada Goose", group:"goose"},
  {id:"light_goose", label:"Light Goose", group:"goose"}
];

const STATE_BOUNDS = {
  "Maryland": {minLat:37.8,maxLat:39.8,minLon:-79.6,maxLon:-75.0,defaultZone:"Eastern Duck Zone"},
  "Virginia": {minLat:36.5,maxLat:39.5,minLon:-83.8,maxLon:-75.2,defaultZone:"Statewide Duck Zone"},
  "Delaware": {minLat:38.4,maxLat:39.9,minLon:-75.9,maxLon:-75.0,defaultZone:"Statewide Starter Zone"},
  "North Carolina": {minLat:33.8,maxLat:36.7,minLon:-84.4,maxLon:-75.3,defaultZone:"Statewide Starter Zone"}
};
