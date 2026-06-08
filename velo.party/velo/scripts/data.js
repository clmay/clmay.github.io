/* Velo.party — mock ride feed (mirrors the Google-Sheet content model).
   Dates are upcoming from "today" = June 7 2026. Distances in km, climb in m.

   TWO ORTHOGONAL RIDE METRICS (1–5), kept distinct from each other and
   from surface type:
     • spiciness  = SPEED / how hard the pace is   (1 soft-pedal → 5 full gas)
     • rowdiness  = ROUGHNESS / technicality & grit (1 smooth → 5 properly gnarly)
   Surface type lives in `routeSurfaces` (what's under your tyres).
   `tags` are the fun, hip vibe labels — never a stand-in for surface. */
window.VELO_RIDES = [
  {
    id: "0",
    rideName: "Dawn Patrol Coffee Outback",
    hostedBy: "Mira & the Early Birds",
    rideDate: "2026-06-13",
    startTime: "07:00",
    endTime: "10:00",
    startLocation: "Sentinel Roasters, Alder St",
    distance: 34,
    elevationGain: 220,
    routeSurfaces: "Road, Shared path",
    spiciness: 2,   // speed: easy spin
    rowdiness: 1,   // roughness: smooth & tame
    pace: "Conversational",
    tags: ["Coffee outside", "Dawn patrol", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "1",
    rideName: "Fern Gully Night Cruise",
    hostedBy: "Lumen Bike Club",
    rideDate: "2026-06-20",
    startTime: "20:30",
    endTime: "23:00",
    startLocation: "Old Cannery Clock Tower",
    distance: 22,
    elevationGain: 90,
    routeSurfaces: "Road, Shared path",
    spiciness: 1,   // speed: soft-pedal
    rowdiness: 1,   // roughness: smooth tunnels & paths
    pace: "Party pace",
    tags: ["Night ride", "Lights", "Soft-serve stop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit.",
  },
  {
    id: "2",
    rideName: "Salmonberry Trail Social",
    hostedBy: "The Understory Crew",
    rideDate: "2026-06-13",
    startTime: "09:30",
    endTime: "14:00",
    startLocation: "Trailhead Lot, Forest Park Gate 4",
    distance: 41,
    elevationGain: 740,
    routeSurfaces: "Gravel, Trail, Dirt",
    spiciness: 2,   // speed: never a race, we wait at every top
    rowdiness: 5,   // roughness: technical singletrack, mud, hike-a-bike
    pace: "Adventure",
    tags: ["Adventure", "Hike-a-bike", "Snack-heavy"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "3",
    rideName: "Mossback Gravel Meander",
    hostedBy: "Cedar & Tonic",
    rideDate: "2026-06-16",
    startTime: "08:30",
    endTime: "13:30",
    startLocation: "Ferry Dock, North Slip",
    distance: 62,
    elevationGain: 540,
    routeSurfaces: "Gravel, Road",
    spiciness: 3,   // speed: steady all day
    rowdiness: 3,   // roughness: chunky logging roads, 40mm+ tyres
    pace: "Steady",
    tags: ["Bakery stop", "All-day", "Quiet roads"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "4",
    rideName: "Beginners' Big Loop",
    hostedBy: "Velo.party Welcome Wagon",
    rideDate: "2026-06-13",
    startTime: "10:00",
    endTime: "12:30",
    startLocation: "Greenway Pavilion, East Lawn",
    distance: 18,
    elevationGain: 70,
    routeSurfaces: "Shared path",
    spiciness: 1,   // speed: no-drop, gentle
    rowdiness: 1,   // roughness: flat, traffic-free path
    pace: "No-drop",
    tags: ["Beginner-friendly", "No-drop", "Borrow-a-bike"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit.",
  },
  {
    id: "5",
    rideName: "Foxglove Friday Disco Roll",
    hostedBy: "Disco Sandra",
    rideDate: "2026-06-19",
    startTime: "19:00",
    endTime: "22:30",
    startLocation: "The Foxglove, back patio",
    distance: 26,
    elevationGain: 130,
    routeSurfaces: "Road",
    spiciness: 1,   // speed: tiny watts, we dance not sprint
    rowdiness: 1,   // roughness: smooth streets, hills avoided
    pace: "Party pace",
    tags: ["Disco", "Costumes", "Night ride"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "6",
    rideName: "Rainshadow Ridge Run",
    hostedBy: "The Goat Track Society",
    rideDate: "2026-06-19",
    startTime: "07:30",
    endTime: "15:00",
    startLocation: "Quarry Lot, Mile 9",
    distance: 88,
    elevationGain: 1860,
    routeSurfaces: "Road, Gravel, Dirt",
    spiciness: 5,   // speed: the big one, you'll earn the regroup
    rowdiness: 4,   // roughness: loose gravel descent, dirt, big terrain
    pace: "Spicy",
    tags: ["Big day", "Epic climb", "Bring snacks"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "7",
    rideName: "Chanterelle Forage & Pedal",
    hostedBy: "Bram from the Co-op",
    rideDate: "2026-07-04",
    startTime: "09:00",
    endTime: "14:30",
    startLocation: "Co-op Grocery, bike racks",
    distance: 30,
    elevationGain: 410,
    routeSurfaces: "Gravel, Dirt",
    spiciness: 1,   // speed: a slow weird meander
    rowdiness: 3,   // roughness: damp dirt, loose gravel
    pace: "Meander",
    tags: ["Forage", "Slow & weird", "Panniers welcome"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit.",
  },
  {
    id: "8",
    rideName: "Tideflat Taco Tempo",
    hostedBy: "South Shore Spinners",
    rideDate: "2026-06-20",
    startTime: "18:15",
    endTime: "21:00",
    startLocation: "Boatyard Gates, Pier 2",
    distance: 38,
    elevationGain: 160,
    routeSurfaces: "Road, Shared path",
    spiciness: 4,   // speed: fast-ish, we push the straights
    rowdiness: 1,   // roughness: flat, smooth waterfront
    pace: "Brisk-ish",
    tags: ["Taco stop", "Tempo", "Night ride"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "9",
    rideName: "Slug & Cedar Coffeeneuring",
    hostedBy: "Mira & the Early Birds",
    rideDate: "2026-07-18",
    startTime: "08:00",
    endTime: "12:00",
    startLocation: "Sentinel Roasters, Alder St",
    distance: 45,
    elevationGain: 360,
    routeSurfaces: "Road, Gravel",
    spiciness: 2,   // speed: relaxed ramble
    rowdiness: 2,   // roughness: mostly smooth, one mossy forest road
    pace: "Conversational",
    tags: ["Coffeeneuring", "Coffee outside", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    id: "10",
    rideName: "Sunrise Sprint Social",
    hostedBy: "South Shore Spinners",
    rideDate: "2026-06-20",
    startTime: "06:30",
    endTime: "08:30",
    startLocation: "Tideflats Boat Ramp",
    distance: 30,
    elevationGain: 180,
    routeSurfaces: "Road, Shared path",
    spiciness: 4,
    rowdiness: 1,
    pace: "Tempo",
    tags: ["Dawn patrol", "Tempo", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "11",
    rideName: "Bakery Bonus Loop",
    hostedBy: "Cedar & Tonic",
    rideDate: "2026-06-20",
    startTime: "09:00",
    endTime: "12:30",
    startLocation: "Cedarwood Bakehouse",
    distance: 44,
    elevationGain: 410,
    routeSurfaces: "Road, Gravel",
    spiciness: 2,
    rowdiness: 2,
    pace: "Conversational",
    tags: ["Bakery stop", "Coffee outside", "No-drop"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "12",
    rideName: "Greenway Family Roll",
    hostedBy: "Velo.party Welcome Wagon",
    rideDate: "2026-06-20",
    startTime: "11:00",
    endTime: "13:00",
    startLocation: "Greenway Pavilion, East Lawn",
    distance: 16,
    elevationGain: 60,
    routeSurfaces: "Shared path",
    spiciness: 1,
    rowdiness: 1,
    pace: "Party pace",
    tags: ["Beginner-friendly", "No-drop", "Borrow-a-bike"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "13",
    rideName: "Quarry Gravel Grinder",
    hostedBy: "The Goat Track Society",
    rideDate: "2026-06-20",
    startTime: "14:00",
    endTime: "18:30",
    startLocation: "Old Quarry Gate, Ridge Rd",
    distance: 82,
    elevationGain: 1540,
    routeSurfaces: "Gravel, Dirt, Trail",
    spiciness: 4,
    rowdiness: 5,
    pace: "Adventure",
    tags: ["Big day", "Epic climb", "Hike-a-bike"],
    routeUrl: "#",
    rideDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];
