export const SCOUT_TEMPLATES = [
  { name: "Tenderfoot Trailblazer", avatar: "🥾", str: 8, wis: 6, cha: 5 },
  { name: "Second Class Navigator", avatar: "🧭", str: 9, wis: 9, cha: 7 },
  { name: "First Class Firebuilder", avatar: "🪵", str: 10, wis: 10, cha: 9 },
  { name: "Star Service Leader", avatar: "🌟", str: 11, wis: 11, cha: 12 },
  { name: "Life Patrol Guide", avatar: "🫡", str: 13, wis: 12, cha: 14 },
  { name: "Eagle Project Lead", avatar: "🦅", str: 15, wis: 15, cha: 16 },
  { name: "Quartermaster Liaison", avatar: "⛺", str: 10, wis: 12, cha: 8 },
  { name: "Bugler Musician", avatar: "🎺", str: 7, wis: 8, cha: 11 },
  { name: "Den Chief Mentor", avatar: "🐻", str: 8, wis: 10, cha: 13 },
  { name: "SPL Fleet Champion", avatar: "🔥", str: 14, wis: 13, cha: 15 },
  { name: "Leave No Trace Guide", avatar: "♻️", str: 9, wis: 14, cha: 10 },
  { name: "First Aid Rescue Ace", avatar: "⛑️", str: 10, wis: 15, cha: 11 },
  { name: "Knot Master Weaver", avatar: "🪢", str: 9, wis: 12, cha: 8 },
  { name: "Camporee Master Cook", avatar: "👨‍🍳", str: 8, wis: 11, cha: 11 },
  { name: "Outdoor Ethics Advocate", avatar: "⛰️", str: 11, wis: 13, cha: 11 }
];

export const STANDARD_OBSTACLES = [
  { name: "Rainy Campsite Grid", avatar: "🌧️⛺", hp: 30, str: 7, wis: 6, cha: 5, description: "A waterlogged camp. Needs solid shelter knots!" },
  { name: "Tangled Climbing Harness", avatar: "🪢🪘", hp: 35, str: 8, wis: 8, cha: 6, description: "A mess of straps and lines. Test your knot safety." },
  { name: "Overgrown Trail Bush", avatar: "🌿🦟", hp: 32, str: 9, wis: 7, cha: 6, description: "Thorny briers and bugs. Requires environmental ethics." },
  { name: "Steep Summit Climb", avatar: "🧗⛰️", hp: 40, str: 11, wis: 6, cha: 7, description: "A steep, rocky incline testing physical stamina." },
  { name: "Damp Tinder Bundle", avatar: "🪵🔥", hp: 44, str: 8, wis: 11, cha: 7, description: "Uncooperative firewood. Requires knowledge of fire lays." },
  { name: "Swamped Canoe Basin", avatar: "🛶🌊", hp: 48, str: 10, wis: 10, cha: 9, description: "Waterlogged vessels. Demands safe swimming rules." },
  { name: "Orienteering Blind Maze", avatar: "🗺️🌲", hp: 50, str: 8, wis: 12, cha: 9, description: "Tricky micro-contours. Can you calculate the map declination?" },
  { name: "Splinter Wound Emergency", avatar: "🩹🩸", hp: 55, str: 9, wis: 13, cha: 10, description: "A minor emergency requires immediate wash and bandaging." }
];

export const PHILMONT_OBSTACLES = [
  { name: "Grizzly Food Bag Snatch", avatar: "🐻⛺", hp: 34, str: 8, wis: 8, cha: 5, description: "A curious black bear clawing at a bear bag suspended from a tall tree cable." },
  { name: "Lightning on Mount Baldy", avatar: "⛈️⛰️", hp: 42, str: 9, wis: 10, cha: 6, description: "Searing wind gusts and cold alpine downpour near the peak tree-line." },
  { name: "Stubborn Pack Mule Slip", avatar: "🫏🪨", hp: 36, str: 11, wis: 7, cha: 8, description: "A packed burro refusing to cross the slick rocky mud creek wash." },
  { name: "Cimarron Flash Flood", avatar: "🌊🪵", hp: 38, str: 10, wis: 9, cha: 7, description: "A sudden wall of storm water descending through the campsite draw." },
  { name: "Razor-Edge Scree Field", avatar: "🪨🥾", hp: 35, str: 9, wis: 8, cha: 5, description: "Loose volcanic shale rocks shifting underfoot, threatening ankle sprains." },
  { name: "Heat Exhaustion Pass", avatar: "☀️🌵", hp: 30, str: 8, wis: 6, cha: 6, description: "Dry mountain valley heat with zero shade. Emergency hydration is needed." }
];

export const SEABASE_OBSTACLES = [
  { name: "Swarming Portuguese Man o' War", avatar: "🪼🌊", hp: 34, str: 8, wis: 7, cha: 5, description: "Venomous stinging blue tentacles floating near the sailboat anchor spot." },
  { name: "Serrated Coral Reef Scraping", avatar: "🪸⛵", hp: 44, str: 11, wis: 9, cha: 6, description: "Brain coral structure blocking the yacht keel. Needs precision depth checks." },
  { name: "Shattered Deck Compass Glass", avatar: "🧭💔", hp: 36, str: 6, wis: 12, cha: 8, description: "Broken navigation panel. Demands charting coordinates using paper maps." },
  { name: "Midnight Tropical Squall", avatar: "⛈️⛵", hp: 48, str: 12, wis: 10, cha: 8, description: "Sudden 40-knot squall winds trying to rip open the main sail lines." },
  { name: "Inquisitive Tiger Shark Loop", avatar: "🦈🤿", hp: 50, str: 13, wis: 8, cha: 9, description: "A large gray reef predator circling near the swimming platform ladder." },
  { name: "Biting Sand-Flea Infestation", avatar: "🦟🏖️", hp: 28, str: 7, wis: 6, cha: 6, description: "Thick swarms of swamp flies biting the crew at the mangrove hammock site." }
];

export const NORTHERN_TIER_OBSTACLES = [
  { name: "Slippery Mud Portage Slope", avatar: "🪵🚣", hp: 36, str: 11, wis: 8, cha: 6, description: "A slick log dam crossing while carrying a heavy 80lb Kevlar canoe." },
  { name: "Boundary Waters Storm Surge", avatar: "⛈️🚣", hp: 45, str: 10, wis: 11, cha: 7, description: "Heavy whitecap lake breakers tossing the open canoes far from camp safety." },
  { name: "Raging Voyageur Rapids", avatar: "🌊🪨", hp: 48, str: 12, wis: 10, cha: 9, description: "Foaming rapids of freezing Canadian mountain melt water." },
  { name: "Nuisance Snapping Turtle Nest", avatar: "🐢🐾", hp: 30, str: 8, wis: 7, cha: 6, description: "A dynamic territorial dinosaur snapper defending the beach canoe slide." },
  { name: "Minnesota Blackfly Swarm", avatar: "🪰🌲", hp: 26, str: 6, wis: 8, cha: 4, description: "Biting blackflies buzzing under hats and collars, draining crew patience." },
  { name: "Magnetite Iron-Rock Wobble", avatar: "🧭🪨", hp: 40, str: 7, wis: 12, cha: 7, description: "Iron-ore layers in the granite shield shifting compass readings by 15 degrees." }
];

export const BECHTEL_OBSTACLES = [
  { name: "Blown BMX Berm Tire", avatar: "🚲💥", hp: 30, str: 7, wis: 9, cha: 6, description: "A high-speed tire blowout on a steep dirt clay track triple-jump." },
  { name: "Raging New River Rapid Hole", avatar: "🌊🛶", hp: 46, str: 13, wis: 10, cha: 8, description: "A violent Class IV hydraulic white-water wave threatening to flip the raft." },
  { name: "Canopy Zipline Trolley Jam", avatar: "🚡🌲", hp: 40, str: 10, wis: 12, cha: 9, description: "A friction brake failure high above the pines. Demands emergency rope lowering." },
  { name: "Shattered Safety Goggles Spray", avatar: "🎯🕶️", hp: 32, str: 8, wis: 11, cha: 7, description: "Flying target debris cracking eye lenses. Strict safety rules are checked." },
  { name: "Knot-Packed Safety Belay Rope", avatar: "🧗🪢", hp: 35, str: 9, wis: 9, cha: 6, description: "A tangled mess of climbing harness carabiners and belaying rigs." },
  { name: "110F Scorching Skate Ramp", avatar: "🛹🔥", hp: 34, str: 9, wis: 8, cha: 7, description: "Extreme summer heat baking concrete bowls. Searing asphalt drains stamina." }
];

export const MINI_BOSSES = [
  { 
    floor: 10, 
    name: "The Roving Ranger", 
    avatar: "🏹🌲🪤", 
    hp: 80, 
    str: 12, 
    wis: 15, 
    cha: 10, 
    description: "Appearance: An elite survivalist dressed in bark-dyed vintage scouts canvas with a pinecone green neckerchief, carrying a handcrafted birchwood bow and a sash of leaf-camouflaged trigger cords. Attacks: [Briarwood Entanglement] Snatches legs in thorned cord-hoops; [Spike-Log Deadfall] Launches swing logs from high limbs; [Camouflage Disappear] Melds into the ferns, avoiding attacks while setting up forest-bed spike traps." 
  },
  { 
    floor: 20, 
    name: "Sergeant Stumbles", 
    avatar: "🩹🥴🏕️", 
    hp: 110, 
    str: 17, 
    wis: 8, 
    cha: 11, 
    description: "Appearance: A big, jovial scout leader with knee support bandaging, a messy neckerchief, and five cartoonish band-aids on his arms. Attack Pattern & Skill: [Bedrock Blunder] He trips over tree roots, crashing into your patrol with immense physical force. Surprisingly tough, his sheer bulk grants him massive Fitness and iron resilience!" 
  },
  { 
    floor: 30, 
    name: "The Wilderness Watcher", 
    avatar: "🦉🌲🐺", 
    hp: 100, 
    str: 10, 
    wis: 17, 
    cha: 15, 
    description: "Appearance: An elder wilderness master wearing a leafy forest-green ghillie suit, with a perched snowy barn owl and a spectral grey guide wolf by his side. Attack Pattern & Skill: [Creature Command] He directs squirrels, owls, and foxes to disrupt your trail. High Knowledge check difficulty as wild birds whisper tricky puzzle configurations." 
  },
  { 
    floor: 40, 
    name: "Firem'n Chit Trial Inspector", 
    avatar: "🔥🌬️🪵", 
    hp: 125, 
    str: 12, 
    wis: 16, 
    cha: 14, 
    description: "Appearance: A seasoned camp smoke-jumper with a canvas flame-retardant shirt and soot-stained protective goggles. Attack Pattern & Skill: [Wildfire Spark Challenge] Demands building three sustainable fire lays under heavy wind conditions. Fail the Knowledge check and suffer immediate burn friction!" 
  },
  { 
    floor: 50, 
    name: "Debris Shelter Survival Veteran", 
    avatar: "🏚️🍃🏕️", 
    hp: 140, 
    str: 16, 
    wis: 14, 
    cha: 13, 
    description: "Appearance: A veteran survivalist completely covered in moss, evergreen twigs, and natural mud paint. Attack Pattern & Skill: [Thermal Insulation Test] Traps the patrol in freezing high-altitude drafts. Requires immense Fitness to bypass the hypothermia threat!" 
  },
  { 
    floor: 60, 
    name: "Emergency First Aid Triage Team", 
    avatar: "⛑️🚑🚨", 
    hp: 155, 
    str: 14, 
    wis: 18, 
    cha: 16, 
    description: "Appearance: Quick-acting paramedic instructors in bright crimson retro jackets, equipped with trauma shears, neck collars, and a fleet of simulated casualties. Attack Pattern & Skill: [Mass Triage Chaos] Floods your patrol with complex multi-victim simulations. Demands high Leadership to handle the critical triage priorities!" 
  },
  { 
    floor: 70, 
    name: "Order of the Arrow Vigil Guardian", 
    avatar: "🏹🌘✨", 
    hp: 170, 
    str: 15, 
    wis: 19, 
    cha: 17, 
    description: "Appearance: An elite scout elder draped in a traditional thick wool sash bearing the triangle arrow emblem beneath a crescent moon. Attack Pattern & Skill: [Silent Midnight Vigil] Tests your physical stamina and spiritual resilience under full-night silent observation. Must withstand extreme fatigue check." 
  },
  { 
    floor: 80, 
    name: "High Adventure Trek Leader", 
    avatar: "🧗‍♂️🏔️🎒", 
    hp: 185, 
    str: 19, 
    wis: 15, 
    cha: 16, 
    description: "Appearance: A mountaineer clad in heavy insulation, metal crampons, and a safety climbing harness carrying heavy metal carabiners. Attack Pattern & Skill: [Glacier Crevasse Traverse] Guides you over a high-altitude sheer drop. Requires extremely high Fitness and perfect balance to secure the ropes lines!" 
  },
  { 
    floor: 90, 
    name: "Scoutmaster Conference Advisor", 
    avatar: "🫡📋✍️", 
    hp: 200, 
    str: 16, 
    wis: 19, 
    cha: 18, 
    description: "Appearance: A senior Scoutmaster with a silver-beaded leader lanyard, a khaki button-down shirt covered in merit badge sashes, holding a wooden clipboard. Attack Pattern & Skill: [Eagle Scout Spirit Review] Probes your core integrity, values, and leadership history. High difficulty questions checking your deep knowledge of oath & laws!" 
  },
  { 
    floor: 100, 
    name: "National Jamboree Eagle Board", 
    avatar: "🦅🎖️👔", 
    hp: 230, 
    str: 19, 
    wis: 19, 
    cha: 20, 
    description: "Appearance: A stern yet fair panel of three distinguished Scout executives in official blue blazers, wearing scout ties and shiny Eagle Scout neck medals. Attack Pattern & Skill: [The Ultimate Summit Review] Tests your Fitness, Knowledge, and Leadership values comprehensively!" 
  }
];

export const ACTION_EFFECTS_TEMPLATES = [
  {
    id: "knot_wisdom",
    title: "Double Knot Tightening",
    emoji: "🪢",
    description: "Permanently grants your active Scout +3 KNOWLEDGE.",
    type: "stat_boost_active",
    value: 3
  },
  {
    id: "trail_mix",
    title: "Nut Cracker Trail Mix",
    emoji: "🥜",
    description: "Morale boost! Heals the Patrol Morale (HP) by 25.",
    type: "instant_heal",
    value: 25
  },
  {
    id: "foil_cooking",
    title: "Foiled Campfire Stew",
    emoji: "🍲",
    description: "Upgrades meal size. Increases your Max Morale by +15 and heals 25 HP.",
    type: "max_morale_boost",
    value: 15
  },
  {
    id: "badge_jamboree",
    title: "Jamboree Token Trade",
    emoji: "🪙",
    description: "Instantly awards your Patrol +40 Merit Badges (Coins) from the trading post.",
    type: "gold_boost",
    value: 40
  },
  {
    id: "map_reading",
    title: "Eagle Eye Map Reading",
    emoji: "🗺️",
    description: "Excellent navigation skills. Boosts KNOWLEDGE (+2) and LEADERSHIP (+2) of ALL patrol members.",
    type: "stat_boost_all",
    value: 2
  },
  {
    id: "splendid_spl",
    title: "SPL Pep Talk Drill",
    emoji: "🗣️",
    description: "High morale! Grants your active Scout +4 LEADERSHIP.",
    type: "stat_boost_active",
    value: 4
  },
  {
    id: "pack_run",
    title: "Morning Calisthenics Routine",
    emoji: "🤸",
    description: "Body and mind alert. Grants active leader +4 FITNESS stat.",
    type: "stat_boost_active",
    value: 4
  },
  {
    id: "scoutmaster_praise",
    title: "Scoutmaster's Silver Beaded Praise",
    emoji: "🫡",
    description: "A prestigious commendation! Permanently improves ALL stats of your active leader by +2.",
    type: "stat_boost_active",
    value: 6
  },
  {
    id: "rain_coat",
    title: "Waterproof Rain Poncho",
    emoji: "🌧️",
    description: "Shields your patrol! Absorbs the next 15 points of damage.",
    type: "shield",
    value: 15
  },
  {
    id: "scout_ahead",
    title: "Scout Ahead",
    emoji: "🗺️",
    description: "Reveals the next 3 map tiles on the trail beforehand so you can prepare.",
    type: "stat_boost_all",
    value: 3
  },
  {
    id: "trailblazer",
    title: "Trailblazer",
    emoji: "🥾",
    description: "Move 2 extra spaces forward on the hiking trail map instantly.",
    type: "stat_boost_all",
    value: 2
  },
  {
    id: "camouflage",
    title: "Camouflage",
    emoji: "🌿",
    description: "Hide in deep woodland shrubs. Skips the next standard battle encounter.",
    type: "nerf_enemy",
    value: 99
  },
  {
    id: "ghost_scare",
    title: "Campfire Horror Legend",
    emoji: "👻",
    description: "Weakens next trial. Lowers the upcoming trail obstacle's stats or HP slightly.",
    type: "nerf_enemy",
    value: 20
  }
];

export const HIGH_ADVENTURE_PRESETS = {
  philmont: {
    name: "Philmont Scout Ranch Trek",
    logo: "🏔️",
    totalFloors: 15,
    description: "Rugged high Rockies mountain backpacking. Summit Mount Baldy!",
    nodes: [
      { id: 1, type: "battle", label: "Cimarron Welcome Center", emoji: "🎒", presetEnemy: { name: "Overpacked Backpack Strain", avatar: "🎒🎒", hp: 28, str: 6, wis: 5, cha: 4, description: "A sudden test of backpacking organization and shoulder fatigue." } },
      { id: 2, type: "battle", label: "Lovers Leap Trail", emoji: "🧗", presetEnemy: { name: "Rattlesnake on Log", avatar: "🐍🪵", hp: 32, str: 7, wis: 6, cha: 5, description: "A venomous western rattlesnake coiled directly across the trail." } },
      { id: 3, type: "rest", label: "Base Camp Gear Review", emoji: "🏕️" },
      { id: 4, type: "battle", label: "Tooth of Time Ridge", emoji: "🏔️", presetEnemy: { name: "High Altitude Gale", avatar: "💨⛰️", hp: 42, str: 8, wis: 8, cha: 6, description: "Sudden high mountain storms that threaten hypothermia and wet boots." } },
      { id: 5, type: "chance", label: "Urraca Trail Cache", emoji: "🍀" },
      { id: 6, type: "shop", label: "Cimarron Canyon Outpost", emoji: "🛍️" },
      { id: 7, type: "battle", label: "Mountain Pony Coral", emoji: "🐴", presetEnemy: { name: "Stubborn Philmont Burro", avatar: "🐴🥾", hp: 48, str: 10, wis: 6, cha: 7, description: "A stubborn pack burro refusing to cross the creek bed." } },
      { id: 8, type: "rest", label: "Beaubien Campfire Circle", emoji: "🛏️" },
      { id: 9, type: "battle", label: "Pueblo Colorado Mine", emoji: "⛏️", presetEnemy: { name: "Abandoned Shaft Trap", avatar: "🧱🪘", hp: 56, str: 8, wis: 12, cha: 8, description: "A crumbly, dark mountain pass calling for expert safety orientation." } },
      { id: 10, type: "miniboss", label: "Baldy Mountain Foothills", emoji: "⚡", presetEnemy: { name: "The Philmont Black Bear", avatar: "🐻🏕️", hp: 95, str: 14, wis: 11, cha: 11, description: "A massive, hungry black bear attracted to poorly stored food bags!" } },
      { id: 11, type: "shop", label: "Clear Creek Outpost", emoji: "🛍️" },
      { id: 12, type: "chance", label: "Cyphers Mine Forge", emoji: "🍀" },
      { id: 13, type: "rest", label: "Eagle Nest Campfire", emoji: "🛏️" },
      { id: 14, type: "battle", label: "Mount Baldy Precipice", emoji: "🧗", presetEnemy: { name: "Rocky Scree Avalanche", avatar: "🪨❄️", hp: 65, str: 12, wis: 12, cha: 10, description: "Slippery alpine scree slide demanding absolute balance and gear support." } },
      { id: 15, type: "boss", label: "Mount Baldy Peak (12,441 ft)", emoji: "👑", presetEnemy: { name: "Philmont Ranger Team Leader", avatar: "🤠📋", hp: 145, str: 16, wis: 19, cha: 16, description: "The ultimate wilderness expert testing your complete outdoor stewardship." } }
    ]
  },
  seabase: {
    name: "Florida Sea Base Cruise",
    logo: "⛵",
    totalFloors: 15,
    description: "Coral reefs, blue-water sailing, and keys sea snorkeling charters.",
    nodes: [
      { id: 1, type: "battle", label: "Islamorada Marina", emoji: "⛵", presetEnemy: { name: "Blistering Marine Sunburn", avatar: "☀️🥵", hp: 26, str: 5, wis: 6, cha: 5, description: "Unforgiving equatorial sunshine that dehydrates and drains crew energy." } },
      { id: 2, type: "battle", label: "Alligator Reef Light", emoji: "🌊", presetEnemy: { name: "Swarming Portuguese Man o' War", avatar: "🪼🌊", hp: 34, str: 8, wis: 7, cha: 5, description: "Floaty stinging blue tentacles threatening swimmers on a reef." } },
      { id: 3, type: "rest", label: "Gale Warning Watch", emoji: "🏕️" },
      { id: 4, type: "battle", label: "Bahia Honda Narrows", emoji: "🐠", presetEnemy: { name: "Stony Coral Scraping", avatar: "🪸⛵", hp: 44, str: 9, wis: 9, cha: 6, description: "Sharp reef structures block the sailboat keel. Needs precision draft reading." } },
      { id: 5, type: "chance", label: "Shipwreck Cove Cache", emoji: "🍀" },
      { id: 6, type: "shop", label: "Sea Base Ship Store", emoji: "🛍️" },
      { id: 7, type: "battle", label: "Key West Seafaring Channel", emoji: "🐟", presetEnemy: { name: "Leaping Silver Tarpon", avatar: "🐟🌊", hp: 46, str: 10, wis: 6, cha: 8, description: "A heavy 80lb jumping fish destabilizing the sailboat cockpit." } },
      { id: 8, type: "rest", label: "Mangrove Sanctuary Hammock", emoji: "🛏️" },
      { id: 9, type: "battle", label: "Munson Island Lagoon", emoji: "🏖️", presetEnemy: { name: "Sneaky Sandbar Crab Nest", avatar: "🦀🏖️", hp: 52, str: 7, wis: 13, cha: 7, description: "Nipping crabs and mud holes blocking the low tide island channel." } },
      { id: 10, type: "miniboss", label: "Florida Straits Sandbar", emoji: "⚡", presetEnemy: { name: "The Great Barracuda", avatar: "🐟🦷", hp: 90, str: 13, wis: 12, cha: 11, description: "A sleek, curious, silver predator with razor-sharp teeth looking to grab shiny objects!" } },
      { id: 11, type: "shop", label: "Sailing Crew Galley", emoji: "🛍️" },
      { id: 12, type: "chance", label: "Shell Key Beachcombing", emoji: "🍀" },
      { id: 13, type: "rest", label: "Quiet Atoll Moorings", emoji: "🛏️" },
      { id: 14, type: "battle", label: "Coffins Patch Reef", emoji: "🦈", presetEnemy: { name: "Sleek Reef Tiger Shark", avatar: "🦈🌊", hp: 68, str: 14, wis: 11, cha: 10, description: "An inquisitive deep-water predator inspecting our vessel's scuba ladders." } },
      { id: 15, type: "boss", label: "Coral Reef Summit", emoji: "👑", presetEnemy: { name: "Sea Base Captain", avatar: "👨‍✈️📋", hp: 140, str: 15, wis: 19, cha: 17, description: "Master of oceanography and sailing yacht safety, inspecting your knot rigs." } }
    ]
  },
  northern_tier: {
    name: "Northern Tier Canoe Portage",
    logo: "🚣",
    totalFloors: 15,
    description: "Canoe portaging trips across pristine lakes of Canada and Ely, MN.",
    nodes: [
      { id: 1, type: "battle", label: "Somers Lake Launch", emoji: "🚣", presetEnemy: { name: "Minnesota Mosquito Swarm", avatar: "🦟🦟", hp: 24, str: 5, wis: 7, cha: 4, description: "Millions of biting bugs that test the team's mental focus and insect repellent." } },
      { id: 2, type: "battle", label: "Boundary Waters Trail", emoji: "🪵", presetEnemy: { name: "Slippery Beaver Mud Slide", avatar: "🦫🪵", hp: 36, str: 9, wis: 7, cha: 5, description: "A muddy, wet hillside trail carrying a heavy 80-pound Kevlar canoe." } },
      { id: 3, type: "rest", label: "Moose Lake Campfire", emoji: "🏕️" },
      { id: 4, type: "battle", label: "Windigo Narrows", emoji: "🌊", presetEnemy: { name: "Whitecap Squall Surge", avatar: "🌧️🚣", hp: 44, str: 10, wis: 8, cha: 6, description: "Violent head-winds generating 2-foot waves that crash over the canoe bow." } },
      { id: 5, type: "chance", label: "Trapper Supply Box", emoji: "🍀" },
      { id: 6, type: "shop", label: "Ely Outfitters Depot", emoji: "🛍️" },
      { id: 7, type: "battle", label: "Knife Lake Channel", emoji: "🐟", presetEnemy: { name: "Fierce Northern Pike", avatar: "🐟🦷", hp: 48, str: 11, wis: 7, cha: 7, description: "A fierce freshwater jaws snapping at your paddling fingers!" } },
      { id: 8, type: "rest", label: "Pristine Pine Hammock", emoji: "🛏️" },
      { id: 9, type: "battle", label: "Saganaga Border Lake", emoji: "🇨🇦", presetEnemy: { name: "Granite Shield Compass Wobble", avatar: "🧭🪨", hp: 54, str: 7, wis: 13, cha: 8, description: "Granite shield rocks affecting compass readings in thick morning lake fogs." } },
      { id: 10, type: "miniboss", label: "Cache Bay Wilderness Gap", emoji: "⚡", presetEnemy: { name: "Grizzly Snag Blockage", avatar: "🪵🌲", hp: 92, str: 15, wis: 12, cha: 10, description: "A major forest wind-throw block across the single-track portage path." } },
      { id: 11, type: "shop", label: "Border Station Commissary", emoji: "🛍️" },
      { id: 12, type: "chance", label: "Old Voyageur Cairn", emoji: "🍀" },
      { id: 13, type: "rest", label: "Northern Lights Meadow", emoji: "🛏️" },
      { id: 14, type: "battle", label: "Brule Lake Rocky Rapids", emoji: "🪨", presetEnemy: { name: "Submerged Granite Tooth", avatar: "🪨🌊", hp: 66, str: 13, wis: 11, cha: 9, description: "A hidden under-water rock trying to split the canoe hulls." } },
      { id: 15, type: "boss", label: "Kawnipi Lake Portage End", emoji: "👑", presetEnemy: { name: "Legendary Voyageur Guide", avatar: "🤠🚣", hp: 140, str: 17, wis: 17, cha: 18, description: "An elite canoeing guide checking your stroke techniques, portage holds, and LNT discipline." } }
    ]
  },
  bechtel: {
    name: "Summit Bechtel Reserve Action",
    logo: "⚡",
    totalFloors: 15,
    description: "Action sports, Canopy canopy ziplines, white-water and bkey speed tracks.",
    nodes: [
      { id: 1, type: "battle", label: "Craig Fields Arena", emoji: "⚡", presetEnemy: { name: "Runaway Skateboard Deck", avatar: "🛹💨", hp: 25, str: 6, wis: 6, cha: 5, description: "An out-of-control board sweeping through active parking lanes." } },
      { id: 2, type: "battle", label: "BMX Dirt Track", emoji: "🚲", presetEnemy: { name: "High Speed Mud Slip", avatar: "🚴🚵", hp: 35, str: 8, wis: 8, cha: 6, description: "Slick clay turns that threaten major bone splinters and protective gear crashes." } },
      { id: 3, type: "rest", label: "Bechtel Lakes Lodge", emoji: "🏕️" },
      { id: 4, type: "battle", label: "New River Gorge Ascent", emoji: "🏔️", presetEnemy: { name: "Carabiner Gate Jam", avatar: "🧗🪢", hp: 42, str: 7, wis: 10, cha: 7, description: "A grit-jammed climbing lock testing your knot-tying and rope safety check." } },
      { id: 5, type: "chance", label: "Action Arena Cache", emoji: "🍀" },
      { id: 6, type: "shop", label: "Summit Trading Post", emoji: "🛍️" },
      { id: 7, type: "battle", label: "Water Sports Lagoon", emoji: "🛶", presetEnemy: { name: "Kayak Paddle Crack", avatar: "🛶💔", hp: 45, str: 10, wis: 7, cha: 8, description: "A snapped composite paddle during high-intensity rapid paddling trials." } },
      { id: 8, type: "rest", label: "Leadership Circle Fire", emoji: "🛏️" },
      { id: 9, type: "battle", label: "SBR Shooting Complex", emoji: "🎯", presetEnemy: { name: "Shattered Safety Goggles", avatar: "👓💥", hp: 50, str: 6, wis: 12, cha: 9, description: "Emergency lens cracked. Demands clear personal safety and range etiquette rules." } },
      { id: 10, type: "miniboss", label: "Zipline Canopy Tower", emoji: "⚡", presetEnemy: { name: "High Fly Canopy Snag", avatar: "🚡🌲", hp: 90, str: 12, wis: 14, cha: 13, description: "A jammed zip trolley high above the forest floor calling for tactical extraction!" } },
      { id: 11, type: "shop", label: "West Virginia Outpost", emoji: "🛍️" },
      { id: 12, type: "chance", label: "Jamboree Ridge Cairn", emoji: "🍀" },
      { id: 13, type: "rest", label: "Evergreen Campsite", emoji: "🛏️" },
      { id: 14, type: "battle", label: "New River White-Water Rapid", emoji: "🌊", presetEnemy: { name: "Undertow Wave Wash", avatar: "🛶🌊", hp: 62, str: 13, wis: 11, cha: 11, description: "Violent Class IV rapid currents testing your paddle coordination." } },
      { id: 15, type: "boss", label: "Summit Jamboree Crest", emoji: "👑", presetEnemy: { name: "Bechtel Base Director", avatar: "🤠📋", hp: 140, str: 16, wis: 18, cha: 17, description: "The chief safety inspector checking your knowledge of first-aid, ropes, and climb rigs." } }
    ]
  }
};

export const CHANCE_EVENTS = [
  {
    title: "The Overlooked Supply Cache",
    emoji: "📦",
    description: "While cutting through an overgrown trail, your patrol stumbles upon an old, forgotten equipment cache.",
    options: [
      { text: "Rummage for gear (+25 Merit Badges)", effect: { type: 'coins', value: 25, text: "You found some pristine vintage scout items to trade!" } },
      { text: "Check for first aid (+20 Patrol Morale)", effect: { type: 'heal', value: 20, text: "You discovered clean bandages and antiseptic ointment!" } }
    ]
  },
  {
    title: "Meeting the Scoutmaster",
    emoji: "⛺",
    description: "Your Scoutmaster appears on the trail, asking your patrol to demonstrate the Scout Motto.",
    options: [
      { text: "Recite 'Be Prepared' perfectly (+3 stats to active)", effect: { type: 'active_boost', value: 3, text: "The Scoutmaster nods in approval and shows you a better trail technique!" } },
      { text: "Pitch a tent in record time (+15 Morale, +10 Coins)", effect: { type: 'double_boost', value: 10, text: "A tight tent fly keeps you completely dry and earns camp praise!" } }
    ]
  },
  {
    title: "Poison Ivy Enclave",
    emoji: "🌿",
    description: "Oh no! A patrol member accidentally logs directly into a cluster of three-leaved bushes.",
    options: [
      { text: "Use calamine lotion (-10 Merit Badges)", effect: { type: 'coins_lost', value: -10, text: "You spent badges at the commissary for immediate itch relief." } },
      { text: "Tough it out (-15 Morale, +2 WIS)", effect: { type: 'itchy', value: -15, text: "Your patrol suffers and shivers, but learns to recognize the shiny leaves!" } }
    ]
  },
  {
    title: "Trading Post Bargain",
    emoji: "🏪",
    description: "The commissary store manager offers a special mystery swap box.",
    options: [
      { text: "Give 15 Merit Badges for a Random Action Card", effect: { type: 'action_card_buy', value: -15, text: "You purchase the mystery package." } },
      { text: "Walk away in scouting virtue (+10 Morale)", effect: { type: 'heal', value: 10, text: "Sticking to your checklist makes the team feel proud and disciplined!" } }
    ]
  }
];
