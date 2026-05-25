export const QUESTIONS_DATABASE = [
  // SCOUT RANK / GENERAL OATH & LAW
  {
    id: 1,
    q: "What are the three parts of the Scout Oath?",
    opts: ["Duty to God and country, duty to others, duty to self", "Trustworthy, loyal, helpful", "Scout sign, salute, handclasp", "Be prepared, do a good turn daily"],
    a: "Duty to God and country, duty to others, duty to self",
    tags: ["scout-rank", "oath-law"]
  },
  {
    id: 2,
    q: "What does the Scout Sign signify with its three raised fingers?",
    opts: ["The three parts of the Scout Oath", "The three main ranks of Scouting", "The three steps of outdoor ethics", "The three branches of government"],
    a: "The three parts of the Scout Oath",
    tags: ["scout-rank", "oath-law"]
  },
  {
    id: 3,
    q: "According to the Outdoor Code, what is the first commitment you make?",
    opts: ["As an American, I will do my best to be clean in my outdoor manners", "To always carry my pocketknife", "To never build an open campfire", "To follow the instructions of my Scoutmaster"],
    a: "As an American, I will do my best to be clean in my outdoor manners",
    tags: ["scout-rank", "outdoor-ethics"]
  },
  {
    id: 4,
    q: "Which knot is required for the Scout rank to join two ropes of equal diameter?",
    opts: ["Square Knot", "Two Half-Hitches", "Taut-Line Hitch", "Clove Hitch"],
    a: "Square Knot",
    tags: ["scout-rank", "knots"]
  },
  {
    id: 5,
    q: "To earn your Totin' Chip, you must demonstrate safety rules for which three tools?",
    opts: ["Pocketknife, ax, and saw", "Matches, flint, and steel", "Rope, compass, and map", "Stove, lantern, and fuel"],
    a: "Pocketknife, ax, and saw",
    tags: ["scout-rank", "tools"]
  },
  {
    id: 6,
    q: "To earn the Firem'n Chip, a Scout must demonstrate understanding of?",
    opts: ["The safe building and extinguishing of campfires", "How to survive a forest fire", "First aid for third-degree burns", "How to use a commercial fire extinguisher"],
    a: "The safe building and extinguishing of campfires",
    tags: ["scout-rank", "fire-safety"]
  },
  
  // TENDERFOOT
  {
    id: 7,
    q: "Under Tenderfoot requirement 4a, how should you treat a minor cut or scrape?",
    opts: ["Wash with soap and water and apply a sterile bandage", "Apply a tight tourniquet immediately", "Rub dirt on it to stop the bleeding", "Leave it open to the air to dry out"],
    a: "Wash with soap and water and apply a sterile bandage",
    tags: ["tenderfoot", "first-aid"]
  },
  {
    id: 8,
    q: "What is the proper first aid treatment for a minor thermal burn?",
    opts: ["Hold it under cold running water", "Apply butter or grease immediately", "Pop any blisters that form", "Wrap it tightly with a heavy wool cloth"],
    a: "Hold it under cold running water",
    tags: ["tenderfoot", "first-aid"]
  },
  {
    id: 9,
    q: "Which Tenderfoot knot or skill is used to prevent the ends of a rope from fraying?",
    opts: ["Fusing or whipping the rope ends", "Tying a bowline knot", "Making a square lashing", "Creating a sheepshank"],
    a: "Fusing or whipping the rope ends",
    tags: ["tenderfoot", "knots"]
  },
  {
    id: 10,
    q: "Under Tenderfoot requirements, what is the minimum duration for a campout to count as a troop campout?",
    opts: ["At least 1 night in a tent or under open sky", "At least 3 nights with cabin lodging", "At least a full weekend at a local park", "At least 5 consecutive hours of outdoor service"],
    a: "At least 1 night in a tent or under open sky",
    tags: ["tenderfoot", "camping"]
  },

  // SECOND CLASS
  {
    id: 11,
    q: "Under Second Class requirement 1b, how many troop-approved campsite nights must a Scout count?",
    opts: ["At least 5 nights", "At least 2 nights", "At least 10 nights", "At least 20 nights"],
    a: "At least 5 nights",
    tags: ["second-class", "camping"]
  },
  {
    id: 12,
    q: "Under Second Class requirement 3a, how do you find a magnetic azimuth using an orienteering compass?",
    opts: ["Point the direction arrow at the object and orient the compass housing", "Hold the compass upside down to check gravity", "Point the arrow at the sun", "Look through the magnifying lens on the baseplate"],
    a: "Point the direction arrow at the object and orient the compass housing",
    tags: ["second-class", "navigation"]
  },
  {
    id: 13,
    q: "How can you identify poison ivy by its leaves?",
    opts: ["It grows in clusters of three leaves", "It has five serrated leaves", "It has smooth, round, bright-yellow leaves", "It only grows in heavy dark swamp soil"],
    a: "It grows in clusters of three leaves",
    tags: ["second-class", "nature"]
  },
  {
    id: 14,
    q: "What is the primary sign of hypothermia in Second Class first aid?",
    opts: ["Uncontrollable shivering", "Extreme sweating and high pulse", "Deep yellow blistering on limbs", "A temporary loss of hearing"],
    a: "Uncontrollable shivering",
    tags: ["second-class", "first-aid"]
  },
  {
    id: 15,
    q: "Which Second Class knot is best used to secure a tent guyline because it can slide to adjust tension?",
    opts: ["Taut-Line Hitch", "Two Half-Hitches", "Timber Hitch", "Square Knot"],
    a: "Taut-Line Hitch",
    tags: ["second-class", "knots"]
  },

  // FIRST CLASS
  {
    id: 16,
    q: "What is the standard distance a Scout must navigate/hike to fulfill First Class requirement 4a?",
    opts: ["A 10-mile hike", "A 5-mile hike", "A 1-mile walk", "A 20-mile backpacking trip"],
    a: "A 10-mile hike",
    tags: ["first-class", "navigation"]
  },
  {
    id: 17,
    q: "Under First Class navigation requirements, what must you do to orient a map?",
    opts: ["Align map direction lines with magnetic north using a compass", "Turn the map upside down toward the wind", "Fold the map into four equal quadrants and look for a highway", "Align the map with the flow of nearest water source"],
    a: "Align map direction lines with magnetic north using a compass",
    tags: ["first-class", "navigation"]
  },
  {
    id: 18,
    q: "Which lashing is used to join two spars that cross at a 90-degree angle?",
    opts: ["Square Lashing", "Diagonal Lashing", "Shear Lashing", "Continuous Lashing"],
    a: "Square Lashing",
    tags: ["first-class", "knots"]
  },
  {
    id: 19,
    q: "What is the compression-to-breath ratio for adult CPR under First Aid requirements?",
    opts: ["30 compressions to 2 breaths", "15 compressions to 1 breath", "50 compressions to 5 breaths", "10 compressions to 2 breaths"],
    a: "30 compressions to 2 breaths",
    tags: ["first-class", "first-aid"]
  },
  {
    id: 20,
    q: "What is the first step in the BSA Safe Swim Defense policy?",
    opts: ["Qualified Supervision", "Physical Fitness", "Buddy System", "Safe Area"],
    a: "Qualified Supervision",
    tags: ["first-class", "swimming"]
  },

  // STAR & LIFE
  {
    id: 21,
    q: "How many total service hours are required for the Star rank advancement?",
    opts: ["6 hours of service", "3 hours of service", "1 hour of service", "12 hours of service"],
    a: "6 hours of service",
    tags: ["star", "service-leadership"]
  },
  {
    id: 22,
    q: "How many months must a Star Scout serve in an active leadership position before advancing to Life?",
    opts: ["6 months in a position of responsibility", "3 months with Scoutmaster approval", "4 months in a position of responsibility", "12 months in any patrol role"],
    a: "6 months in a position of responsibility",
    tags: ["life", "service-leadership"]
  },

  // EAGLE RANK
  {
    id: 23,
    q: "What must be approved by the council or district before an Eagle Scout candidate can begin physical work?",
    opts: ["The Eagle Scout Service Project Proposal", "The Eagle Scout Rank Application booklet", "The complete Scoutmaster recommendation document", "The troop financial ledger"],
    a: "The Eagle Scout Service Project Proposal",
    tags: ["eagle", "service-leadership"]
  },
  {
    id: 24,
    q: "How many total merit badges are currently required to earn the rank of Eagle Scout?",
    opts: ["21 merit badges", "15 merit badges", "18 merit badges", "25 merit badges"],
    a: "21 merit badges",
    tags: ["eagle", "merit-badges"]
  },
  {
    id: 25,
    q: "Under Eagle Scout regulations, how many of the 21 required merit badges must be from the designated Eagle list?",
    opts: ["14 merit badges", "15 merit badges", "10 merit badges", "21 merit badges"],
    a: "14 merit badges",
    tags: ["eagle", "merit-badges", "eagle-required-merit-badges"]
  },

  // COMPREHENSIVE SUBJECTS & EAGLE BADGES
  {
    id: 26,
    q: "Under Personal Management, for how long must a Scout track their complete income, expenses, and savings?",
    opts: ["13 consecutive weeks", "1 week of heavy expenses", "6 months of scout banking", "1 full school semester"],
    a: "13 consecutive weeks",
    tags: ["personal-management", "eagle-required-merit-badges"]
  },
  {
    id: 27,
    q: "According to Family Life requirements, for how long must a Scout track their household chore contributions?",
    opts: ["90 days", "7 days", "30 days", "6 months"],
    a: "90 days",
    tags: ["family-life", "eagle-required-merit-badges"]
  },
  {
    id: 28,
    q: "Under Citizenship in the Nation requirements, what are the three coordinate branches of the US Government?",
    opts: ["Legislative, Executive, Judicial", "President, Congress, Senate", "Federal, State, Municipal", "Military, Legal, Police"],
    a: "Legislative, Executive, Judicial",
    tags: ["citizenship-nation", "citizenship", "eagle-required-merit-badges"]
  },
  {
    id: 29,
    q: "Under Camping Merit Badge requirements, which of these is considered one of the Scout Outdoor Essentials?",
    opts: ["A flashlight or headlamp", "A cellular smartphone", "A portable deck chair", "An aluminum fuel cooker"],
    a: "A flashlight or headlamp",
    tags: ["camping-mb", "camping", "eagle-required-merit-badges"]
  },
  {
    id: 30,
    q: "Under Emergency Preparedness, which set of actions describes the prompt rescue triad?",
    opts: ["Reach, throw, row, go", "Stop, drop, and roll", "Find, treat, and move", "Call, text, and email"],
    a: "Reach, throw, row, go",
    tags: ["emergency-preparedness", "first-aid", "eagle-required-merit-badges"]
  },
  {
    id: 31,
    q: "What are the four steps of the EDGE training method used in Scouting?",
    opts: ["Explain, Demonstrate, Guide, Enable", "Educate, Direct, Grow, Evaluate", "Encourage, Demonstrate, Give, Energy", "Examine, Develop, Guide, Elevate"],
    a: "Explain, Demonstrate, Guide, Enable",
    tags: ["oath-law", "service-leadership"]
  },
  {
    id: 32,
    q: "What does the scroll knot at the bottom of the First Class shield badge represent?",
    opts: ["A reminder to Do a Good Turn Daily", "The tie of troop friendship", "Completion of basic map navigation", "The knot that joins the world brotherhood of Scouts"],
    a: "A reminder to Do a Good Turn Daily",
    tags: ["first-class", "oath-law"]
  },
  {
    id: 33,
    q: "Under Cooking Merit Badge, what is the 'Danger Zone' temperature range for food safety and bacteria growth?",
    opts: ["Between 40°F and 140°F", "Between 32°F and 100°F", "Between 50°F and 180°F", "Between -10°F and 32°F"],
    a: "Between 40°F and 140°F",
    tags: ["cooking-mb", "cooking", "eagle-required-merit-badges"]
  },
  {
    id: 34,
    q: "What is the proper first aid treatment for a snakebite from a venomous snake?",
    opts: ["Keep the victim calm, immobilize the limb, and get emergency medical help", "Cut the wound open and suck out venom", "Apply a high-tension tourniquet above the joint", "Apply a bag of heavy ice directly to the center of the wound"],
    a: "Keep the victim calm, immobilize the limb, and get emergency medical help",
    tags: ["first-aid", "eagle-required-merit-badges"]
  },
  {
    id: 35,
    q: "Which knot is used to form a secure, fixed loop at the end of a line that won't slip under tension?",
    opts: ["Bowline", "Clove Hitch", "Square Knot", "Slipknot"],
    a: "Bowline",
    tags: ["knots"]
  },
  {
    id: 36,
    q: "Which lashing is used to bound three spars together to form a steady tripod for a camp gadget?",
    opts: ["Tripod Lashing", "Square Lashing", "Diagonal Lashing", "Shear Lashing"],
    a: "Tripod Lashing",
    tags: ["knots"]
  },
  {
    id: 37,
    q: "Under Citizenship in the Community, what is the document outlining the fundamental structure of local city laws?",
    opts: ["The municipal charter", "The United States Constitution", "The State Highway Code", "The Articles of Confederation"],
    a: "The municipal charter",
    tags: ["citizenship-community", "citizenship", "eagle-required-merit-badges"]
  },
  {
    id: 38,
    q: "In Environmental Science, what is the primary purpose of studying a 4-square-yard test area biweekly?",
    opts: ["To observe physical changes, animal tracks, and plant life growth over time", "To measure atmospheric wind speeds and humidity", "To calculate exact ground water density", "To log soil pH changes using digital probes"],
    a: "To observe physical changes, animal tracks, and plant life growth over time",
    tags: ["environmental-science", "nature", "eagle-required-merit-badges"]
  },
  {
    id: 39,
    q: "What is a core Leave No Trace (LNT) commitment in regards to local wildlife?",
    opts: ["Respect wildlife and observe from a distance without touching or feeding them", "Give wild animals treats or camp crumbs to support them in winter", "Get as close as possible for high-resolution wildlife photography", "Capture small lizards or rodents for overnight cabin study"],
    a: "Respect wildlife and observe from a distance without touching or feeding them",
    tags: ["outdoor-ethics"]
  },
  {
    id: 40,
    q: "What is the minimum age to qualify to serve as a Junior Assistant Scoutmaster?",
    opts: ["Must be at least 16 years old", "Must be at least 14 years old", "Must be an Eagle Scout at age 15", "Must be a senior in high school"],
    a: "Must be at least 16 years old",
    tags: ["service-leadership"]
  },
  {
    id: 41,
    q: "Which rank is earned immediately before Tenderfoot?",
    opts: ["Scout rank", "Bobcat rank", "Webelos", "First Class"],
    a: "Scout rank",
    tags: ["tenderfoot", "scout-rank"]
  },
  {
    id: 42,
    q: "What is the Scout Motto?",
    opts: ["Be Prepared", "Do a Good Turn Daily", "Be Clean in My Outdoor Manners", "On My Honor"],
    a: "Be Prepared",
    tags: ["scout-rank", "oath-law"]
  },
  {
    id: 43,
    q: "What is the Scout Slogan?",
    opts: ["Do a Good Turn Daily", "Be Prepared", "Leave No Trace", "Be Prepared to Save Lives"],
    a: "Do a Good Turn Daily",
    tags: ["scout-rank", "oath-law"]
  },
  {
    id: 44,
    q: "Which rank comes immediately after Tenderfoot?",
    opts: ["Second Class", "First Class", "Star", "Life"],
    a: "Second Class",
    tags: ["tenderfoot", "second-class"]
  },
  {
    id: 45,
    q: "How many physical fitness tests must you record for Tenderfoot requirement 6a?",
    opts: ["Two, with a 30-day interval", "Three, with a 10-day interval", "One single exhaustive test", "Four, once per week for a month"],
    a: "Two, with a 30-day interval",
    tags: ["tenderfoot", "fitness"]
  },
  {
    id: 46,
    q: "Which of the following is NOT one of the 10 outdoor essentials?",
    opts: ["A cellular smartphone", "First-aid kit", "Water hydration supplier", "Map and compass"],
    a: "A cellular smartphone",
    tags: ["tenderfoot", "camping"]
  },
  {
    id: 47,
    q: "Which rank comes immediately after Second Class?",
    opts: ["First Class", "Tenderfoot", "Star", "Eagle"],
    a: "First Class",
    tags: ["second-class", "first-class"]
  },
  {
    id: 48,
    q: "What is the proper action if you become lost in the wilderness?",
    opts: ["STOP (Stay, Think, Observe, Plan)", "Run in the direction of gravity", "Scream loudly and keep walking", "Build a big wildfire immediately"],
    a: "STOP (Stay, Think, Observe, Plan)",
    tags: ["second-class", "personal-safety"]
  },
  {
    id: 49,
    q: "In Second Class nature identification, what flag pattern do animal tracks often display?",
    opts: ["Walking, waddling, bounding, or galloping", "Perfect straight line with no claw marks", "Circular concentric outer patterns", "Alternating left-handed and right-handed skips"],
    a: "Walking, waddling, bounding, or galloping",
    tags: ["second-class", "nature"]
  },
  {
    id: 50,
    q: "Which rank is earned immediately after First Class?",
    opts: ["Star", "Life", "Second Class", "Eagle"],
    a: "Star",
    tags: ["first-class", "star"]
  },
  {
    id: 51,
    q: "How do you identify the North Star (Polaris) using the Big Dipper?",
    opts: ["Draw a straight line through the two pointer stars at the edge of the Big Dipper's bowl", "Trace a curve from the tip of the handle backwards", "Look for the brightest glowing red light directly overhead", "Find the yellow star closest to the setting sun"],
    a: "Draw a straight line through the two pointer stars at the edge of the Big Dipper's bowl",
    tags: ["first-class", "navigation"]
  },
  {
    id: 52,
    q: "Under First Class requirements, who must buy resources and plan your patrol campout menu?",
    opts: ["Yourself, as the patrol cook/leader", "The Scoutmaster", "The senior patrol leader", "The charter organization representative"],
    a: "Yourself, as the patrol cook/leader",
    tags: ["first-class", "cooking"]
  },
  {
    id: 53,
    q: "How many total merit badges must be earned to advance to the rank of Star?",
    opts: ["6 merit badges", "11 merit badges", "4 merit badges", "21 merit badges"],
    a: "6 merit badges",
    tags: ["star", "merit-badges"]
  },
  {
    id: 54,
    q: "How many months must you be active in your troop as a First Class Scout to earn Star?",
    opts: ["4 months", "6 months", "3 months", "12 months"],
    a: "4 months",
    tags: ["star"]
  },
  {
    id: 55,
    q: "How many total merit badges must be earned to advance to the rank of Life?",
    opts: ["11 merit badges", "6 merit badges", "21 merit badges", "14 merit badges"],
    a: "11 merit badges",
    tags: ["life", "merit-badges"]
  },
  {
    id: 56,
    q: "How many of the 11 merit badges required for the Life rank must be from the Eagle-required list?",
    opts: ["At least 7", "At least 14", "At least 4", "Exactly 11"],
    a: "At least 7",
    tags: ["life", "merit-badges", "eagle-required-merit-badges"]
  },
  {
    id: 57,
    q: "An Eagle Scout Board of Review candidate must submit an ambition statement and a list of...?",
    opts: ["Leadership positions, honors, and awards received", "Financial donations made to the troop", "Complete school report card histories", "Merit badge pamphlet purchase receipts"],
    a: "Leadership positions, honors, and awards received",
    tags: ["eagle", "service-leadership"]
  },
  {
    id: 58,
    q: "Under Citizenship in the Community, what is the best way to voice a concern about public municipal services?",
    opts: ["Attend a local public town hall or city council meeting", "Write an anonymous message on social media", "Organize a wild blockade of a local highway", "Email the federal United States Supreme Court"],
    a: "Attend a local public town hall or city council meeting",
    tags: ["citizenship-community", "citizenship", "eagle-required-merit-badges"]
  },
  {
    id: 59,
    q: "Citizenship in Society is designed to encourage Scouts to explore what values?",
    opts: ["Diversity, equity, inclusion, and ethical leadership", "Financial accounting and corporate banking", "Wilderness survival and emergency triage", "Military combat formations and ranks"],
    a: "Diversity, equity, inclusion, and ethical leadership",
    tags: ["citizenship-society", "citizenship", "eagle-required-merit-badges"]
  },
  {
    id: 60,
    q: "Under Citizenship in the World, what international organization focuses on maintaining global peace and cooperation?",
    opts: ["The United Nations", "The World Scout Bureau", "The International Red Cross", "The Federal Trade Commission"],
    a: "The United Nations",
    tags: ["citizenship-world", "citizenship", "eagle-required-merit-badges"]
  },
  {
    id: 61,
    q: "In the Communication Merit Badge, how long of a public speech must you plan and deliver?",
    opts: ["Five minutes", "One hour", "Thirty seconds", "Twelve minutes"],
    a: "Five minutes",
    tags: ["communication", "eagle-required-merit-badges"]
  },
  {
    id: 62,
    q: "Under Personal Fitness, what three fitness components are tested in the physical assessment?",
    opts: ["Aerobic endurance, muscular strength, and flexibility", "Sight, hearing, and physical reaction time", "Body temperature, blood pressure, and lung capacity", "Swimming speed, running sprint, and high jump altitude"],
    a: "Aerobic endurance, muscular strength, and flexibility",
    tags: ["personal-fitness", "fitness", "eagle-required-merit-badges"]
  },
  {
    id: 63,
    q: "Under Lifesaving Merit Badge, what is the primary reach-and-throw rescue equipment stored at Scout waterfronts?",
    opts: ["A ring buoy with throw line", "A long wooden kayak paddle", "An air-filled plastic sleeping mattress", "A heavy steel climbing rope"],
    a: "A ring buoy with throw line",
    tags: ["lifesaving", "swimming", "eagle-required-merit-badges"]
  },
  {
    id: 64,
    q: "In Sustainability Merit Badge, which 'three Rs' help conserve raw materials?",
    opts: ["Reduce, Reuse, Recycle", "Read, Reckon, Remember", "Reach, Row, Rescue", "Risk, Response, Recovery"],
    a: "Reduce, Reuse, Recycle",
    tags: ["sustainability", "outdoor-ethics", "eagle-required-merit-badges"]
  },
  {
    id: 65,
    q: "Under Swimming Merit Badge, what is the key safety rule requiring a partner at all times?",
    opts: ["The Buddy System", "Watchful Sentinel Patrols", "The Dual Tracker Policy", "Shared Anchor Ropes"],
    a: "The Buddy System",
    tags: ["swimming-mb", "swimming", "eagle-required-merit-badges"]
  },
  {
    id: 66,
    q: "How many miles is the ultimate consecutive trail hike requirement in the Hiking Merit Badge?",
    opts: ["20 miles", "50 miles", "105 miles", "5 miles"],
    a: "20 miles",
    tags: ["hiking", "camping", "eagle-required-merit-badges"]
  },
  {
    id: 67,
    q: "How many miles is the ultimate long-distance road cycling ride requirement in the Cycling Merit Badge?",
    opts: ["50 miles", "100 miles", "25 miles", "10 miles"],
    a: "50 miles",
    tags: ["cycling", "fitness", "eagle-required-merit-badges"]
  },
  {
    id: 68,
    q: "Which Scouting High Adventure base is famous for coral reef sailing, snorkeling, and pristine ocean adventures in the Florida Keys?",
    opts: ["Florida Sea Base", "Philmont Scout Ranch", "Northern Tier", "Summit Bechtel Reserve"],
    a: "Florida Sea Base",
    tags: ["high-adventure", "florida-sea-base", "scout-rank"]
  },
  {
    id: 69,
    q: "In which state is the legendary 140,000-acre Philmont Scout Ranch high adventure backpacking base located?",
    opts: ["New Mexico", "Colorado", "Wyoming", "Texas"],
    a: "New Mexico",
    tags: ["high-adventure", "philmont", "first-class"]
  },
  {
    id: 70,
    q: "Which High Adventure base is known for epic wilderness canoe portages and rugged winter dog-sledding adventures along the Canadian border?",
    opts: ["Northern Tier", "Florida Sea Base", "Summit Bechtel Reserve", "Philmont Scout Ranch"],
    a: "Northern Tier",
    tags: ["high-adventure", "northern-tier", "life"]
  },
  {
    id: 71,
    q: "The Summit Bechtel Reserve, which hosts the National Scout Jamboree and world-class action sports, is located in which mountainous state?",
    opts: ["West Virginia", "North Carolina", "Tennessee", "Kentucky"],
    a: "West Virginia",
    tags: ["high-adventure", "summit-bechtel", "star"]
  },
  {
    id: 72,
    q: "At Philmont, what is the elevation of the famous Baldy Mountain peak that scouts frequently bag on trek?",
    opts: ["12,441 feet", "8,200 feet", "14,115 feet", "10,000 feet"],
    a: "12,441 feet",
    tags: ["high-adventure", "philmont", "eagle"]
  },
  {
    id: 73,
    q: "At Florida Sea Base, what key safety certification must scouts complete to participate in advanced SCUBA programs?",
    opts: ["PADI Open Water Diver (or equivalent)", "BSA Swimmer Test classification only", "Lifesaving Merit Badge", "PADI Rescue Diver standard"],
    a: "PADI Open Water Diver (or equivalent)",
    tags: ["high-adventure", "florida-sea-base", "eagle"]
  },
  {
    id: 74,
    q: "What is Northern Tier's Ely base famous for in regards to travel gear?",
    opts: ["Classic Kevlar canoes and Duluth portaging packs", "Inflatable white waters, life vests, and neoprene boots", "Trekking boots, leather horse saddles, and heavy lasso cords", "Monolithic fiberglass hulls, SCUBA gas cylinders, and harpoon anchors"],
    a: "Classic Kevlar canoes and Duluth portaging packs",
    tags: ["high-adventure", "northern-tier", "backpacking"]
  },
  {
    id: 75,
    q: "The New River Gorge National Park and Preserve is adjacent to which action-focused High Adventure base?",
    opts: ["Summit Bechtel Reserve", "Northern Tier", "Philmont", "Sea Base"],
    a: "Summit Bechtel Reserve",
    tags: ["high-adventure", "summit-bechtel", "backcountry"]
  },
  {
    id: 76,
    q: "What is the primary difference between equality and equity in Citizenship in Society?",
    opts: [
      "Equality gives everyone the exact same resource; equity gives resources tailored to individual needs so everyone can reach a fair outcome.",
      "Equality is for physical fitness; equity is for finance.",
      "Equality is only used inside the troop; equity is only used in national parks.",
      "Equality means everyone stands at the back; equity means everyone is the patrol leader."
    ],
    a: "Equality gives everyone the exact same resource; equity gives resources tailored to individual needs so everyone can reach a fair outcome.",
    tags: ["citizenship-in-society", "equity", "eagle-required-merit-badges"]
  },
  {
    id: 77,
    q: "Under Citizenship in Society requirement 1, what does the term 'Inclusion' mean?",
    opts: [
      "Ensuring all individuals feel welcomed, respected, valued, and safe to fully participate.",
      "Only inviting scouts who have already achieved First Class rank.",
      "Excluding scouts who do not have identical camping gear.",
      "Forcing everyone to agree with the same point of view without discussion."
    ],
    a: "Ensuring all individuals feel welcomed, respected, valued, and safe to fully participate.",
    tags: ["citizenship-in-society", "inclusion", "eagle-required-merit-badges"]
  },
  {
    id: 78,
    q: "How does an 'Upstander' differ from a 'Bystander' according to Requirement 7?",
    opts: [
      "An upstander actively speaks out or intervenes to help someone in need, while a bystander watches without taking action.",
      "An upstander stands up during the Scout Oath, while a bystander sits.",
      "An upstander is always the Scoutmaster; a bystander is any visitor.",
      "An upstander is a scout who has been elected Senior Patrol Leader."
    ],
    a: "An upstander actively speaks out or intervenes to help someone in need, while a bystander watches without taking action.",
    tags: ["citizenship-in-society", "upstander", "eagle-required-merit-badges"]
  },
  {
    id: 79,
    q: "Which definition best describes a 'Microaggression' in social communication?",
    opts: [
      "A subtle, often unintentional comment or action that expresses a prejudiced attitude toward a marginalized group.",
      "An extremely small argument between two scouts during a basketball minigame.",
      "A physical push or shove on the campsite trail segment.",
      "A low-frequency sound wave produced by a campfire crackle."
    ],
    a: "A subtle, often unintentional comment or action that expresses a prejudiced attitude toward a marginalized group.",
    tags: ["citizenship-in-society", "inclusion", "eagle-required-merit-badges"]
  },
  {
    id: 80,
    q: "Under requirement 3, who was an underrepresented historical figure known for ethical leadership and advocacy for equitable civil rights?",
    opts: [
      "Dr. Martin Luther King Jr., Rosa Parks, and César Chávez",
      "Davy Crockett and Daniel Boone",
      "King Arthur of Camelot",
      "General George Patton"
    ],
    a: "Dr. Martin Luther King Jr., Rosa Parks, and César Chávez",
    tags: ["citizenship-in-society", "ethical-leadership", "eagle-required-merit-badges"]
  },
  {
    id: 81,
    q: "Which Scout Law point is most directly demonstrated when listening with empathy to people with different backgrounds and lived experiences?",
    opts: [
      "A Scout is Friendly, Courteous, and Kind",
      "A Scout is Thrifty and Brave",
      "A Scout is Clean and Reverent",
      "A Scout is Obedient and Loyal"
    ],
    a: "A Scout is Friendly, Courteous, and Kind",
    tags: ["citizenship-in-society", "oath-law", "eagle-required-merit-badges"]
  },
  {
    id: 82,
    q: "Under requirement 8, which of the following represents a modern career where diversity, equity, and inclusion (DEI) are core professional responsibilities?",
    opts: [
      "Human Resources Director, Ombudsperson, or Chief Diversity Officer",
      "Petroleum Geologist, Aircraft Mechanic, or Deep Sea Diver",
      "Nuclear Physicist, Quantum Cryptographer, or Database Admin",
      "Lumberjack, Offshore Welder, or High-Altitude Chimney Sweep"
    ],
    a: "Human Resources Director, Ombudsperson, or Chief Diversity Officer",
    tags: ["citizenship-in-society", "careers", "eagle-required-merit-badges"]
  },
  {
    id: 83,
    q: "What is an effective way for a Scout to foster a welcoming environment in their troop for a brand new member under Requirement 5?",
    opts: [
      "Introduce them to others, invite them to sit together, and ensure they have a buddy and feel included in troop activities.",
      "Ignore them until they complete their Tenderfoot rank requirements.",
      "Assign them all the camp cleanup chores on their very first day.",
      "Require them to memorize the entire handbook before joining a campfire."
    ],
    a: "Introduce them to others, invite them to sit together, and ensure they have a buddy and feel included in troop activities.",
    tags: ["citizenship-in-society", "inclusion", "eagle-required-merit-badges"]
  },
  {
    id: 84,
    q: "What is 'Ethical Leadership' as defined in Citizenship in Society requirement 1?",
    opts: [
      "Leading by positive example with integrity, respecting other perspectives, and acting fairly and inclusively.",
      "Taking all authority and making decisions without explaining them to the group.",
      "Winning every high-adventure athletic minigame regardless of the rules.",
      "Having the highest number of merit badges in the entire district."
    ],
    a: "Leading by positive example with integrity, respecting other perspectives, and acting fairly and inclusively.",
    tags: ["citizenship-in-society", "ethical-leadership", "eagle-required-merit-badges"]
  },
  {
    id: 85,
    q: "Under requirement 2, why is it valuable to explore other identities and backgrounds besides our own?",
    opts: [
      "It fosters empathy, bridges community divides, and prepares scouts to be ethical leaders in a diverse world.",
      "It helps you win arguments against other patrols in debates.",
      "It is required so you can skip camping trips in the winter.",
      "It is used to rank scouts from best to worst in the troop log."
    ],
    a: "It fosters empathy, bridges community divides, and prepares scouts to be ethical leaders in a diverse world.",
    tags: ["citizenship-in-society", "diversity", "eagle-required-merit-badges"]
  },
  {
    id: 86,
    q: "Which illustration represents the standard barrier analogy of equity vs. equality?",
    opts: [
      "Equality gives everyone the same size box to stand on, but some still cannot see over the fence; Equity gives taller or multiple boxes based on height so all can watch.",
      "Equality is a large square tent, whereas equity is a circular teepee tent.",
      "Equality means everyone eats hotdogs; Equity means we drink the same amount of water.",
      "Equality is a map with magnetic north, while equity is an astronomical solar chart."
    ],
    a: "Equality gives everyone the same size box to stand on, but some still cannot see over the fence; Equity gives taller or multiple boxes based on height so all can watch.",
    tags: ["citizenship-in-society", "equity", "eagle-required-merit-badges"]
  },
  {
    id: 87,
    q: "Under Citizenship in Society, what is a bystander’s responsibility when witnessing discrimination or bullying?",
    opts: [
      "To safely act as an upstander by defending the target, reporting the incident, or offering comfort and support afterwards.",
      "To record a video and walk away without telling any merit badge counselor.",
      "To join in with the group or laugh to avoid becoming a target themselves.",
      "To challenge the bully to a physical test or a fist fight on the spot."
    ],
    a: "To safely act as an upstander by defending the target, reporting the incident, or offering comfort and support afterwards.",
    tags: ["citizenship-in-society", "upstander", "eagle-required-merit-badges"]
  }
];
