/**
 * AlphaWoodworkingPlan - Main JavaScript Engine
 * Live Instant Search, Blueprint Modal Viewer, Pinterest Pin Sharing, and Category Navigation
 */

const ALPHA_PROJECTS_DATA = [
  // ==========================================
  // 1. BACKYARD PROJECTS
  // ==========================================
  {
    id: '16000-woodworking-plans',
    title: '16,000+ Woodworking Plans (Master DIY Collection)',
    category: 'Backyard Projects',
    categorySlug: '16000-woodworking-plans.html',
    difficulty: 'All Skill Levels (Beginner to Advanced)',
    time: 'Flexible Weekend Projects',
    budget: 'Plans & Blueprints Collection',
    dimensions: '16,000+ Dimensioned Plans Library',
    image: 'images/16000-woodworking-plans.jpg',
    pinImage: 'images/16000-woodworking-plans.jpg',
    excerpt: 'Stop searching for woodworking ideas. Explore an extensive collection advertised as 16,000+ woodworking plans with ideas for furniture, backyard builds, and workshop projects.',
    keywords: '16000 woodworking plans, woodworking plans collection, DIY furniture plans, backyard woodworking projects, workshop plans',
    materials: [
      'Dimensional lumber (2x4, 2x6, 1x4, 1x6) and sheet goods',
      'Solid hardwoods (Oak, Maple, Walnut, Cherry) for furniture',
      'Exterior weather-resistant cedar, redwood, and cypress',
      'Comprehensive cut lists and hardware schedules included per plan'
    ],
    tools: [
      'Basic hand tools: tape measure, speed square, level',
      'Essential cutting tools: circular saw, miter saw, or table saw',
      'Joinery: cordless drill/driver, pocket hole jig, clamps',
      'Finishing: random orbital sander and finishing supplies'
    ],
    steps: [
      'Explore Collection: Browse 16,000+ categorized plans across furniture, outdoor, and shop categories.',
      'Select Your Project: Choose a build tailored precisely to your skill level, available tools, and budget.',
      'Review Cut List: Follow the dimensioned schematics and lumber shopping checklist before purchasing materials.',
      'Cut & Join: Follow step-by-step 3D exploded diagrams and joinery instructions.',
      'Sand & Finish: Apply your choice of natural oil, protective spar urethane, or custom stain.'
    ]
  },
  {
    id: 'convertible-porch-swing-daybed',
    title: 'DIY Convertible Porch Swing Daybed (2-in-1 Outdoor Swing)',
    category: 'Backyard Projects',
    categorySlug: 'diy-convertible-porch-swing-daybed.html',
    difficulty: 'Intermediate–Advanced',
    time: '10–12 Hours',
    budget: '$140 – $220',
    dimensions: '78" W × 48" D × 80" H (198 cm × 122 cm × 203 cm)',
    image: 'images/diy-convertible-porch-swing-daybed.jpg',
    pinImage: 'images/diy-convertible-porch-swing-daybed.jpg',
    excerpt: 'Transform your backyard with a wooden porch swing that converts into a relaxing daybed. Features slatted wooden backrest, adjustable side arms, and outdoor cushions.',
    keywords: 'porch swing daybed, convertible swing bed, backyard daybed, outdoor swing, 2-in-1 swing daybed, wooden porch swing',
    materials: [
      'Outdoor-suitable lumber for the main frame (Cedar, Cypress, or Treated Timber)',
      'Lumber for the seat, backrest, and adjustable side arms',
      'Structural fasteners and lag screws suitable for exterior use',
      'Appropriate hinges or conversion hardware rated for loads',
      'Properly engineered suspension system (heavy-duty welded chains & eye bolts)',
      'Suitable connection hardware for the overhead beam',
      'Exterior-rated protective wood finish or stain',
      'Outdoor cushions and removable weather-resistant covers',
      'Anchoring hardware for installation surface'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or miter saw',
      'Cordless drill and driver set',
      'Wood clamps (assorted sizes)',
      'Random orbital sander (80 to 220 grit)',
      'Spirit level (4-foot and torpedo)',
      'Safety glasses and hearing protection',
      'Socket set or wrenches for suspension bolts'
    ],
    steps: [
      'Choose Location: Select porch, patio, or freestanding A-frame arbor with ample clearance.',
      'Draw Main Frame: Draft vertical posts, overhead beam, seat frame, and conversion arm geometry.',
      'Cut & Assemble Frame: Measure, cut, and join main structural members with square corners and exterior fasteners.',
      'Build Seat & Backrest: Assemble rigid slatted seat and ergonomic backrest designed for load-bearing strength.',
      'Create Convertible Side Arms: Mount pivot hinges, movement tracks, and secure locking pins for daybed mode.',
      'Install Suspension System: Install rated eye bolts, heavy-duty chains, and overhead beam mounting hardware.',
      'Finish the Wood: Sand smooth to 180 grit and apply multiple coats of exterior UV-resistant finish.',
      'Add Outdoor Cushions: Install weather-resistant cushions sized to fit without obstructing conversion latches.',
      'Inspect & Safety Test: Inspect all connections and test conversion mechanism thoroughly before regular use.'
    ]
  },
  {
    id: 'convertible-picnic-table',
    title: 'DIY Convertible Picnic Table (Dining & Game Table)',
    category: 'Backyard Projects',
    categorySlug: 'diy-convertible-picnic-table.html',
    difficulty: 'Intermediateâ€“Advanced',
    time: '8â€“10 Hours',
    budget: '$120 â€“ $190',
    dimensions: '72" L Ã— 30" H (60" Benches)',
    image: 'images/diy-convertible-picnic-table.jpg',
    pinImage: 'images/diy-convertible-picnic-table.jpg',
    excerpt: 'Multifunctional outdoor dining table that converts into a hidden game table with storage for board games, cards, and dice.',
    keywords: 'convertible picnic table, game table, outdoor dining, lift top table, hidden storage picnic table',
    materials: [
      'Outdoor-rated lumber (Cedar, Redwood, or Treated Hem-Fir)',
      'Exterior-rated structural screws and fasteners',
      'Heavy-duty hinges or engineered lift mechanism',
      'Corner brackets and structural connectors',
      'Exterior waterproof wood glue (Titebond III)',
      'Weather-resistant game surface (felt or composite insert)',
      'Storage compartment dividers & locking hardware'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or miter saw',
      'Drill and driver with countersink bits',
      'Clamps & random orbital sander',
      'Safety glasses and hearing protection'
    ],
    steps: [
      'Create Detailed Design: Sketch table in dining and game modes with 72" length, 30" height, and 60" bench clearance.',
      'Select Lumber: Pick straight, properly kiln-dried outdoor cedar or rot-resistant timber free of splits.',
      'Build Supporting Frame: Assemble base and angled legs using structural exterior fasteners, keeping it perfectly square.',
      'Assemble Benches: Build 60" bench frames and attach seating boards clear of the tabletop range of motion.',
      'Build Convertible Tabletop: Mount heavy-duty lift mechanism rated for lid weight with positive safety locks.',
      'Add Storage Compartment & Game Surface: Frame compartment beneath tabletop with divider bins and install weather-resistant felt game surface.',
      'Sand, Finish & Test: Sand to 180 grit, coat with exterior stain, and test both dining and game configurations thoroughly.'
    ]
  },
  {
    id: 'murphy-backyard-workbench',
    title: 'DIY Murphy-Style Backyard Workbench (Fold-Down Workshop)',
    category: 'Backyard Projects',
    categorySlug: 'diy-murphy-backyard-workbench.html',
    difficulty: 'Intermediate',
    time: '6–8 Hours',
    budget: '$95 – $160',
    dimensions: '72" W × 48" H × 24" D (10" Closed Depth)',
    image: 'images/diy-murphy-backyard-workbench.jpg',
    pinImage: 'images/diy-murphy-backyard-workbench.jpg',
    excerpt: 'Space-saving fold-down woodworking workshop featuring a wall-mounted wooden cabinet, organized tool storage panel, interior shelving, and a 72" folding work surface.',
    keywords: 'murphy workbench, fold down workbench, backyard workbench, small workshop, wall mounted workbench',
    materials: [
      'Lumber suitable for the cabinet frame (2x4, 1x6, or 1x4 select stock)',
      '3/4" Plywood for heavy-duty fold-down work surface and carcass',
      'Exterior-rated structural screws and corrosion-resistant fasteners',
      'Heavy-duty piano hinges or rated strap hinges',
      'Properly rated folding workbench triangle support brackets (300+ lb)',
      'Wall-mounting hardware suitable for wall studs or solid masonry',
      'Interior shelving material, pegboard or slotted tool panel',
      'Exterior protective spar urethane or penetrating wood oil finish'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or track saw',
      'Cordless drill and impact driver set',
      'Bar clamps & pocket hole jig',
      '4-foot level & stud finder',
      'Random orbital sander (80 to 220 grit)',
      'Safety glasses and hearing protection'
    ],
    steps: [
      'Choose Location & Measure: Select sturdy wall space allowing 72" width and 24" open projection with ample walking clearance.',
      'Design Cabinet Frame: Sketch front, side, and open profiles with internal shelf positions and tool panel layout.',
      'Cut & Assemble Box: Cut 1x10 or 2x8 perimeter boards and assemble rigid rectangular cabinet with square corners.',
      'Install Tool Panel & Shelves: Mount back panel with tool holders, pegboard hooks, and shelf dividers for jars and bins.',
      'Build Fold-Down Work Surface: Cut 3/4" plywood top with edge banding and mount heavy-duty continuous hinge along bottom rail.',
      'Secure Cabinet to Wall: Anchor cabinet directly into solid wall studs using heavy structural timber screws and check level.',
      'Install Folding Support Brackets: Mount rated folding triangular brackets beneath worktop and verify positive locking engagement.',
      'Sand & Apply Protective Finish: Sand smooth to 180 grit and apply weather-resistant spar urethane or protective finish.',
      'Organize & Safety Test: Mount tools, test folding clearance, and apply gradual test weights before routine woodworking use.'
    ]
  },
  {
    id: 'adirondack-chair-with-side-table',
    title: 'DIY Adirondack Chair with Built-In Side Table',
    category: 'Backyard Projects',
    categorySlug: 'diy-adirondack-chair-with-built-in-side-table.html',
    difficulty: 'Intermediate',
    time: '6–8 Hours',
    budget: '$65 – $110',
    dimensions: '30" W × 36" D × 40" H (Table: 12" × 10")',
    image: 'images/diy-adirondack-chair-with-built-in-side-table.jpg',
    pinImage: 'images/diy-adirondack-chair-with-built-in-side-table.jpg',
    excerpt: 'Comfortable wooden outdoor lounge chair with an integrated 12" × 10" drink table, wide armrests, ergonomic slatted backrest, and optional cup holder.',
    keywords: 'adirondack chair with side table, outdoor lounge chair, diy patio chair, lawn chair with cup holder, wooden adirondack plans',
    materials: [
      'Outdoor-suitable lumber for the frame and legs (1" × 6" / 1" × 4" boards)',
      'Boards for the seat and backrest slats',
      'Lumber for the armrests and side table (12" × 10" surface)',
      'Exterior-rated screws and bolts (outdoor grade)',
      'Suitable waterproof wood glue for compatible joints',
      'Optional structural brackets for extra rigidity',
      'Sandpaper (80, 120, and 180–220 grit)',
      'Exterior-rated stain, paint, or weather-resistant finish',
      'Optional cup holder designed for outdoor use'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or miter saw',
      'Drill and driver with countersink bits',
      'Clamps & random orbital sander',
      'Torpedo level & safety glasses',
      'Jigsaw for curved backrest slats and armrests'
    ],
    steps: [
      'Create Detailed Design: Draw chair front, side, and back profiles with seat angle, armrest height, and 12" × 10" side table dimensions.',
      'Prepare the Lumber: Measure, mark, and cut frame pieces, seat slats, fan-back slats, armrests, and side table components.',
      'Build the Base Frame: Assemble legs and lower support runners with outdoor joinery and check that base sits square and level.',
      'Install the Seat Slats: Fasten curved seat slats with consistent drainage spacing and soften edges to eliminate splinters.',
      'Assemble the Backrest: Fit backrest supports and mount tapered fan-back slats at comfortable ergonomic angle.',
      'Attach the Armrests: Install broad armrests at uniform height on both sides using structural screws.',
      'Build Integrated Side Table: Construct 12" × 10" tabletop and securely mount to side frame with rigid under-cleat support.',
      'Add Optional Cup Holder: Cut recessed opening or mount outdoor drink holder preserving tabletop integrity.',
      'Sand & Apply Finish: Sand all surfaces smooth to 180 grit and apply 3 coats of exterior-rated weather-resistant finish.',
      'Final Safety Inspection: Verify structural connections, test stability on flat surface, and confirm weight capacity up to 300+ lbs.'
    ]
  },
  {
    id: 'wooden-treasure-chest',
    title: 'DIY Wooden Treasure Chest',
    category: 'Backyard Projects',
    categorySlug: 'diy-wooden-treasure-chest.html',
    difficulty: 'Intermediate',
    time: '6–10 Hours',
    budget: '$50 – $120',
    dimensions: '32" L × 18" W × 18" H (Open: 28" H)',
    image: 'images/diy-wooden-treasure-chest.jpg',
    pinImage: 'images/diy-wooden-treasure-chest.jpg',
    excerpt: 'Rustic wooden storage chest with curved lid, decorative metal straps, side ring handles, antique latch, and spacious interior for blankets or keepsakes.',
    keywords: 'treasure chest plans, diy wooden trunk, pirate chest woodworking, rustic storage box, blanket chest, curved lid box',
    materials: [
      '1x6 Lumber for panels (Cedar, Pine, or Redwood)',
      '1x4 Lumber for lid slats and rails',
      '1x2 Lumber for trims, cleats, and supports',
      'Heavy-duty hinges (2 pcs)',
      'Wood screws 3" & 2" (outdoor rated)',
      'Decorative latch with lock option',
      'Metal ring handles (2 pcs)',
      'Decorative metal straps (5–6 pcs)',
      'Decorative bolts or wood screws',
      'Exterior wood glue',
      'Wood stain or paint & clear sealer',
      'Sandpaper (120, 180, and 220 grit)'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or miter saw',
      'Jigsaw or bandsaw for curved R6" lid profile',
      'Drill and driver with countersink bits',
      'Bar clamps & strap clamps',
      'Random orbital sander',
      'Compass or string trammel for arch layout',
      'Safety glasses and hearing protection'
    ],
    steps: [
      'Plan Chest Dimensions: Sketch 32" L × 18" W × 18" H box with 6" arched lid and verify interior clearances.',
      'Cut Bottom and Side Panels: Accurately cut 1x6 panels for front, back, bottom, and side walls.',
      'Assemble Main Box: Join front, back, and side panels to bottom with glue and countersunk screws, checking diagonal squareness.',
      'Add Corner Supports: Install interior 1x2 corner cleats and exterior decorative vertical corner trim.',
      'Design Curved Lid: Draft R6" (150 mm) arch template on 1x6 stock and test profile with scrap wood before cutting ribs.',
      'Assemble the Lid: Secure 1x4 slats across curved end ribs, ensuring uniform arch without twisting.',
      'Install Hinges: Mount heavy-duty hinges and internal safety lid support mechanism to prevent accidental slamming.',
      'Add Decorative Metal Straps: Mount antique metal straps, corner accents, and through-bolted metal ring side handles.',
      'Install Front Latch: Center and screw vintage latch and optional padlock hasp.',
      'Sand and Finish: Sand all surfaces to 220 grit, apply rich rustic stain, and protect with 2–3 coats of clear finish.',
      'Final Inspection: Cycle lid, inspect safety supports, verify load rating on handles, and allow full 72-hour cure.'
    ]
  },
  {
    id: 'backyard-mini-bar-shed',
    title: 'Backyard Mini Bar Shed (Outdoor Bar & Serving Counter)',
    category: 'Backyard Projects',
    categorySlug: 'backyard-mini-bar-shed.html',
    difficulty: 'Beginner – Intermediate',
    time: '2–3 Weekends',
    budget: '$320 – $750',
    dimensions: '10\' W × 6\' D × 8\' H (Standard) | 8\' Compact | 12\' Large',
    image: 'images/backyard-mini-bar-shed.jpg',
    pinImage: 'images/backyard-mini-bar-shed.jpg',
    excerpt: 'Transform your backyard into the ultimate outdoor entertainment lounge with a stylish wooden mini bar shed featuring a fold-up window awning with gas struts, wide drink counter, and back-bar shelves.',
    keywords: 'backyard mini bar shed, outdoor bar plans, garden bar shed, diy bar shed blueprints, outdoor drink counter, backyard makeover woodworking',
    materials: [
      'Foundation & Corner Posts: 4x4 pressure-treated ground-contact posts (x4)',
      'Wall Framing & Plates: 2x4 kiln-dried SPF framing lumber (x8)',
      'Roof Rafters & Headers: 2x6 framing lumber for sloped single-pitch roof (x6)',
      'Exterior Siding: 1x6 shiplap or tongue-and-groove siding boards (x18)',
      'Bar Serving Counter: 2x10 solid cedar or pine counter boards (x2)',
      'Subfloor & Roof Sheathing: 3/4" exterior-grade plywood sheets',
      'Trim & Fascia: 1x4 exterior casing boards (x8)',
      'Hardware: Heavy-duty T-hinges, gas strut lift supports, pad-lockable barrel latch, 3" exterior star-drive decking screws'
    ],
    tools: [
      'Cordless drill & impact driver set with magnetic bit extensions',
      'Circular saw and compound miter saw',
      'Random orbital sander with 80, 120, and 180 grit sanding discs',
      'Measuring tape, carpenter pencil & 12" speed square',
      '4-Foot carpenter spirit level',
      'Safety glasses, dust mask, and hearing protection'
    ],
    steps: [
      'Build Base Frame: Measure and assemble 10\' × 6\' pressure-treated floor joists spaced 16" O.C., check diagonal squareness, and secure 3/4" plywood subfloor.',
      'Construct Wall Framing: Frame front, back, and side stud walls on the deck, leaving rough openings for the 6-foot serving window and side entry door, then raise and anchor plumb.',
      'Install Sloped Roof Rafters: Seat six 2x6 rafters spanning front-to-back with a single-pitch shed slope, overhangs, and secure with hurricane ties and plywood sheathing.',
      'Attach Exterior Siding & Side Door: Install 1x6 protective siding boards horizontally, build the braced side door with heavy-duty T-hinges, and seal corners with 1x4 trim.',
      'Mount Bar Counter, Awning & Shelves: Fasten dual 2x10 bar counter, hang fold-up awning window supported by gas lift struts, install interior multi-tier back-bar shelving, and hang bistro string lights!'
    ]
  },
  {
    id: 'wooden-christmas-tree-shelf',
    title: 'DIY Wooden Christmas Tree Shelf',
    category: 'Beginner Projects',
    categorySlug: 'diy-wooden-christmas-tree-shelf.html',
    difficulty: 'Beginner – Intermediate',
    time: '4–6 Hours',
    budget: '$40 – $80',
    dimensions: '72" H × 44" W × 16" D',
    image: 'images/diy-wooden-christmas-tree-shelf.jpg',
    pinImage: 'images/diy-wooden-christmas-tree-shelf.jpg',
    excerpt: 'Rustic Christmas tree display shelf with 4 tiered shelves, a decorative top star, 24" cross-base, and fairy lights for holiday decor and miniature villages.',
    keywords: 'wooden christmas tree shelf, holiday village display, rustic christmas tree, diy tree shelf plans, beginner christmas woodworking',
    materials: [
      '1x6 Lumber for angled side panels, star, and base (Cedar/Pine/Redwood)',
      '1x8 Lumber for horizontal display shelves (40", 30", 22", 14")',
      '1x4 Lumber for vertical center support and triangular shelf gussets',
      'Wood screws 3" & 2" (countersunk exterior/interior rated)',
      'Exterior/interior PVA wood glue',
      'Wood stain, paint, or clear sealer',
      'Sandpaper (120, 180, and 220 grit)',
      'Optional warm-white LED string fairy lights'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or miter saw',
      'Jigsaw for shaped branch steps and top star',
      'Drill and driver with countersink bits',
      'Bar clamps & torpedo level',
      'Random orbital sander',
      'Safety glasses and hearing protection'
    ],
    steps: [
      'Draw Tree Shape: Sketch 72" H × 44" W tree silhouette with 4 shelf levels and verify vertical clearances for holiday houses.',
      'Cut Side Panels: Trace cardboard template onto 1x6 stock and cut matching stepped side panels with a jigsaw.',
      'Prepare Center Support: Mill 60" 1x4 vertical support spine to tie shelves and side panels together.',
      'Cut Graduated Shelves: Crosscut 1x8 boards to 40", 30", 22", and 14" lengths and dry-fit between uprights.',
      'Assemble Main Structure: Connect side panels and vertical spine with wood glue and countersunk 3" wood screws.',
      'Install Shelves & Gussets: Mount tiered shelves with rigid triangular wood supports underneath, verifying level in both directions.',
      'Build and Attach Base: Assemble 24" wide cross-lap base feet and anchor securely to tree trunk for anti-tip stability.',
      'Craft Wooden Star: Cut 10" five-point star from scrap 1x6 and fasten to tree crown.',
      'Sand and Finish: Sand all surfaces to 220 grit and apply stain, white wash, or protective clear coat.',
      'Add Optional LED Lights: Route warm LED fairy lights along shelf undersides and behind vertical spine.',
      'Decorate & Display: Style with miniature porcelain villages, snowmen, ornaments, and gifts.'
    ]
  },
  {
    id: 'wooden-christmas-reindeer',
    title: 'DIY Wooden Christmas Reindeer',
    category: 'Beginner Projects',
    categorySlug: 'diy-wooden-christmas-reindeer.html',
    difficulty: 'Beginner – Intermediate',
    time: '4–8 Hours',
    budget: '$25 – $60',
    dimensions: '36" H × 28" L × 14" W',
    image: 'images/diy-wooden-christmas-reindeer.jpg',
    pinImage: 'images/diy-wooden-christmas-reindeer.jpg',
    excerpt: 'Charming rustic wooden reindeer lawn decoration with branching antlers, red dowel nose, festive bell collar, and angled 2x4 standing legs.',
    keywords: 'wooden christmas reindeer, holiday yard decor, rustic reindeer lawn ornament, diy rudolph decoration, beginner holiday woodworking',
    materials: [
      '1x6 Lumber for body side panels and head (Pine or Cedar)',
      '2x4 Lumber for legs and hoof blocks',
      '1x4 Lumber for branching antlers, ears, tail, and neck cleat',
      '1"–2" Wooden dowel for round nose',
      'Wooden eyes or craft buttons (2 pcs)',
      'Bright red paint for the nose',
      'Wood screws 3" (outdoor rated)',
      'Exterior wood glue',
      'Wood stain or paint & clear weather sealer',
      'Festive ribbon, brass bells, and evergreen sprigs'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or miter saw',
      'Jigsaw for shaped antlers, head, and tail',
      'Drill and driver with countersink pilot bits',
      'Bar clamps & random orbital sander',
      'Torpedo level & safety glasses'
    ],
    steps: [
      'Draw Reindeer Design: Sketch 36" H × 28" L silhouette, checking antler proportions and leg stance angles.',
      'Cut Body Panels: Trace template onto 1x6 boards and cut 2 matching body side panels simultaneously with a jigsaw.',
      'Prepare the Legs: Cut 2x4 front legs (14") and rear legs (16"), beveling foot ends to sit flush on the ground.',
      'Assemble Body and Legs: Fasten legs to body with exterior wood glue and 3" countersunk wood screws.',
      'Attach Neck and Head: Secure neck support cleat and mount shaped head pieces firmly to the front body frame.',
      'Make Branching Antlers: Cut 12" × 10" antler shapes from 1x4 stock and anchor into pre-drilled head recesses.',
      'Add Ears, Tail, and Nose: Mount shaped ears, tail, and attach the 2" red-painted wooden dowel nose.',
      'Sand the Entire Figure: Smooth all prongs, corners, and flat faces with 120, 180, and 220 grit sandpaper.',
      'Apply Outdoor Finish: Coat with warm wood stain or paint and seal with 2–3 layers of exterior clear urethane.',
      'Add Holiday Decor: Tie a festive red bow around the neck with jingle bells and evergreen pine needles.',
      'Stability Inspection: Verify four-point balance on level floor and anchor with stakes if displaying on outdoor turf.'
    ]
  },
  {
    id: 'wooden-christmas-star',
    title: 'DIY Wooden Christmas Star',
    category: 'Beginner Projects',
    categorySlug: 'diy-wooden-christmas-star.html',
    difficulty: 'Beginner – Intermediate',
    time: '2–4 Hours',
    budget: '$20 – $50',
    dimensions: '24" H × 24" W × 6" D',
    image: 'images/diy-wooden-christmas-star.jpg',
    pinImage: 'images/diy-wooden-christmas-star.jpg',
    excerpt: 'Rustic lighted 5-point Christmas star with layered inner star frame, warm LED fairy lights, freestanding base cradle, and holiday ribbon.',
    keywords: 'wooden christmas star, lighted star plans, rustic star decoration, diy holiday star, beginner christmas woodworking',
    materials: [
      '1x4 Lumber for outer star frame and base (Pine or Cedar)',
      '1x3 Lumber for inner star frame and base cleat',
      '1x2 Lumber for center spacers and light support cleats',
      'Wood screws 2.5" – 3" (outdoor rated)',
      'Exterior wood glue',
      'Warm white LED string fairy lights',
      'Wood stain, paint, or clear sealer',
      'Sandpaper (120, 180, and 220 grit)',
      'Holiday ribbon, artificial greenery, pinecones, and berries'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Miter saw with stop block for accurate 36° / 72° angles',
      'Drill and driver with countersink pilot bits',
      'Band clamps or corner clamps',
      'Random orbital sander',
      'Safety glasses and hearing protection'
    ],
    steps: [
      'Draw Star Template: Sketch symmetrical five-point star on cardboard with 36° point and 72° valley angles.',
      'Cut Outer Star Pieces: Miter cut 10 identical 1x4 pieces (18" long) using a stop block on the miter saw.',
      'Assemble Outer Frame: Glue and screw outer 10 pieces together from the back side, checking alignment on template.',
      'Build Inner Star: Cut 10 1x3 pieces (13" long) and assemble nested inner star frame.',
      'Add Connecting Spacers: Fasten 1x2 center spacers between outer and inner frames, creating a lighting wire channel.',
      'Build Base Cradle: Construct 12" freestanding beveled base from 1x4 and 1x3 stock and anchor star bottom points.',
      'Sand Wooden Surface: Smooth all facets, tips, and valley joints with 120, 180, and 220 grit sandpaper.',
      'Apply Wood Finish: Stain with warm golden oak or paint white, sealing with 2 coats of exterior varnish.',
      'Install LED Lights: Wrap warm white LED fairy lights around inner perimeter and secure wiring neatly.',
      'Add Festive Greenery: Attach buffalo plaid bow, faux cedar sprigs, pinecones, and berries to bottom valley.',
      'Final Illumination Test: Switch on lights, verify freestanding balance, and enjoy evening holiday glow.'
    ]
  },
  {
    id: 'pet-woodworking-projects',
    title: '10 DIY Pet Woodworking Projects',
    category: 'Beginner Projects',
    categorySlug: '10-diy-pet-woodworking-projects.html',
    difficulty: 'Beginner – Intermediate',
    time: '2–12 Hours (Varies by Project)',
    budget: '$15 – $180',
    dimensions: '10 Projects (Dog House, Cat Tree, Pet Bed & More)',
    image: 'images/10-diy-pet-woodworking-projects.jpg',
    pinImage: 'images/10-diy-pet-woodworking-projects.jpg',
    excerpt: 'Comprehensive collection of 10 DIY pet woodworking projects including dog houses, elevated feeders, cat trees, rabbit hutches, chicken coops, and cozy pet beds with dimensioned plans.',
    keywords: 'pet woodworking projects, diy dog house, wooden cat tree, diy pet bed, elevated pet feeder, rabbit hutch, chicken coop, pet stairs',
    materials: [
      'Dimensional lumber: 2x4, 2x2, 1x4, 1x6 pine and cedar boards',
      'Plywood: 1/2" and 3/4" exterior ACX or Baltic birch sheet goods',
      'Fasteners: 1-1/4", 2", and 2-1/2" exterior-rated deck/pocket screws',
      'Hardware: Heavy-duty hinges, barrel bolt latches, 1/2" galvanized wire mesh',
      'Pet-Safe Finishes: Pure mineral oil, beeswax, or non-toxic zero-VOC waterborne sealer',
      'Accessories: Stainless steel pet bowls, sisal rope, washable pet cushions'
    ],
    tools: [
      'Miter saw or circular saw with fine-finish crosscut blade',
      'Cordless drill/driver set with countersink and pilot bits',
      'Pocket hole jig (Kreg or equivalent)',
      'Jigsaw for curved bowl cutouts and door arches',
      'Random orbital sander (80, 120, and 220 grit)',
      'Heavy-duty staple gun (for wire mesh and sisal wrap)',
      'Tape measure, speed square, bar clamps, and safety goggles'
    ],
    steps: [
      'Choose the Right Build: Select from the 10 featured pet projects matching your pet species, size, and room/yard layout.',
      'Check Pet Measurements: Size entryways, bowl heights, and interior sleeping cavities before cutting any lumber.',
      'Break Down Lumber & Plywood: Follow dimensioned cut lists with square miter and rip cuts.',
      'Rout & Ease Edges: Pre-sand all pieces and round over sharp corners with a 1/4" roundover bit to prevent pet splinter injuries.',
      'Assemble Sub-Frames: Join base frames using exterior wood glue and pocket hole or countersunk screw joinery.',
      'Add Pet Enclosure Features: Install wire mesh, carpet treads, sisal rope scratch posts, or stainless bowl cutouts.',
      'Apply Pet-Safe Finish: Coat with certified food-safe mineral oil or zero-VOC non-toxic water-based clear finish.',
      'Final Pet Introduction: Inspect for proud screw heads or sharp splinters, add washable bedding, and introduce your furry friend!'
    ]
  },
  {
    id: 'farmhouse-wood-decor-projects',
    title: '10 DIY Farmhouse Wood Decor Projects',
    category: 'Beginner Projects',
    categorySlug: '10-diy-farmhouse-wood-decor-projects.html',
    difficulty: 'Beginner – Intermediate',
    time: '1–6 Hours per Project',
    budget: '$10 – $45 per build',
    dimensions: '10 Builds (Signs, Wall Art, Trays, Lanterns & More)',
    image: 'images/10-diy-farmhouse-wood-decor-projects.jpg',
    pinImage: 'images/10-diy-farmhouse-wood-decor-projects.jpg',
    excerpt: 'Transform simple pine lumber into rustic farmhouse decor: wooden welcome signs, mountain wall art, candle holders, decorative trays, oversized wall clocks, lanterns, centerpiece boxes, blanket ladders, and entryway coat racks.',
    keywords: 'farmhouse wood decor, rustic wood decor, diy welcome sign, rustic wall art, wooden candle holders, diy decorative tray, rustic wall clock, blanket ladder, centerpiece box, entryway coat rack',
    materials: [
      'Dimensional lumber: 1x6, 1x4, 1x3, 1x2 pine boards and 4x4 timber post',
      'Plywood: 1/4" and 1/2" sanded backing boards for geometric wall art',
      'Fasteners: 1-1/4" pocket screws, 1-1/2" 18-gauge brad nails, wood glue',
      'Hardware: Vintage black double-prong coat hooks, D-rings, sawtooth hangers, clock movement',
      'Finishes: Early American walnut stain, weathered gray stain, white chalk paint, satin polyurethane',
      'Decor accents: Faux eucalyptus garland, burlap/jute twine ribbon, LED pillar candles'
    ],
    tools: [
      'Miter saw or circular saw with fine-finish blade',
      'Cordless drill/driver set with countersink bits',
      'Pocket hole jig (Kreg or equivalent)',
      'Jigsaw for cutting clock circles and tray handholds',
      'Random orbital sander (80, 120, and 220 grit)',
      'Bar clamps, strap clamp, and combination square',
      'Safety glasses, hearing protection, and dust mask'
    ],
    steps: [
      'Choose Your Build: Select from the 10 featured farmhouse decor plans matching your living room, kitchen, or entryway space.',
      'Cut Lumber to Dimensions: Follow the exact cut list for your chosen project with clean 90° and 45° miter cuts.',
      'Sand Pre-Assembly: Sand all individual board faces and soften sharp edges with 180 and 220 grit sandpaper.',
      'Assemble with Glue & Screws: Join components using wood glue paired with pocket holes, brad nails, or rear cleat battens.',
      'Add Custom Details: Route rabbets for picture frames, drill clock arbor holes, or stencil custom farmhouse lettering.',
      'Apply Rustic Finish: Stain with rich walnut/weathered gray or layer distressed white chalk paint over bare wood.',
      'Mount Hardware & Accents: Attach black wrought-iron hooks, clock hands, jute bows, or hanging D-rings.',
      'Display with Pride: Hang into solid wall studs or style your tabletop with flickering battery-operated LED candles!'
    ]
  },
  {
    id: 'outdoor-woodworking-projects',
    title: '10 DIY Outdoor Woodworking Projects',
    category: 'Beginner Projects',
    categorySlug: '10-diy-outdoor-woodworking-projects.html',
    difficulty: 'Beginner – Advanced',
    time: '4–24 Hours per Build',
    budget: '$60 – $850',
    dimensions: '10 Outdoor Structures (Sheds, Pergolas, Beds & Bars)',
    image: 'images/10-diy-outdoor-woodworking-projects.jpg',
    pinImage: 'images/10-diy-outdoor-woodworking-projects.jpg',
    excerpt: 'Comprehensive blueprints for 10 backyard and garden structures: 12x8 storage sheds, garden sheds, pergolas, garden arbors, raised garden beds, potting sheds, firewood racks, picnic pavilions, outdoor bars, and garden tool sheds.',
    keywords: 'outdoor woodworking projects, backyard structures, diy storage shed, pergola plans, raised garden beds, garden arbor, potting shed, firewood rack, picnic shelter, outdoor bar, tool shed',
    materials: [
      'Framing lumber: 2x4, 2x6, 4x4, and 6x6 pressure-treated and cedar timbers',
      'Sheet goods: 1/2" and 3/4" exterior CDX / ACX plywood and T1-11 siding panels',
      'Roofing materials: 3-tab architectural shingles, corrugated polycarbonate, and drip edge',
      'Structural hardware: Simpson Strong-Tie post anchors, hurricane ties, 1/2" carriage bolts',
      'Fasteners: Hot-dipped galvanized and ceramic-coated exterior screws and heavy strap hinges',
      'Protective finishes: Copper naphthenate end-cut preservative and UV-blocking exterior stain'
    ],
    tools: [
      'Circular saw with framing blade and 12" sliding compound miter saw',
      'Cordless impact driver, drill set, and socket ratchet set for lag screws',
      '25-ft tape measure, combination square, torpedo level, and 4-ft spirit level',
      'Framing hammer, speed square, chalk line, and heavy-duty bar clamps',
      'Post-hole digger, shovel, and wheelbarrow for foundation concrete work',
      'Safety glasses, heavy work gloves, hearing protection, and dust mask'
    ],
    steps: [
      'Check Zoning & Permits: Verify municipal property setbacks, utility line easements, and building permits before breaking ground.',
      'Prepare Level Site: Excavate grass, lay weed barrier, and construct a compacted gravel skid pad or concrete pier footings.',
      'Frame Floor Platform: Build pressure-treated 2x6 joists spaced at 16" on center, square diagonals, and fasten 3/4" exterior plywood.',
      'Erect Wall Framing: Assemble 2x4 wall studs, corner posts, and double top plates flat on the deck before tipping upright.',
      'Install Roof Rafters: Cut matching gable or lean-to rafters with birdsmouth notches, install ridge board, and secure with hurricane ties.',
      'Sheathe & Weatherproof: Apply exterior wall siding, install roof sheathing, lay drip edge, felt underlayment, and shingles.',
      'Hang Doors & Windows: Mount heavy-duty strap hinges, outward-swinging doors, window units, and lockable barrel bolt latches.',
      'Seal & Personalize: Treat all cut ends with wood preservative, apply exterior stain, and add internal shelving or lighting!'
    ]
  },
  {
    id: 'woodworking-storage-projects',
    title: '10 DIY Woodworking Storage Projects',
    category: 'Beginner Projects',
    categorySlug: '10-diy-woodworking-storage-projects.html',
    difficulty: 'Beginner – Intermediate',
    time: '2–10 Hours per Project',
    budget: '$20 – $140',
    dimensions: '10 Storage Builds (Shoe Racks, Benches, Chests & Cabinets)',
    image: 'images/10-diy-woodworking-storage-projects.jpg',
    pinImage: 'images/10-diy-woodworking-storage-projects.jpg',
    excerpt: 'Organize your home with dimensioned blueprints for 10 smart storage projects: slatted shoe racks, entryway storage benches, hope chests, hidden bracket floating shelves, closet towers, blanket boxes, pantry shelves, under-bed drawers, and laundry cabinets.',
    keywords: 'woodworking storage projects, diy shoe rack, storage bench plans, floating shelves, closet organizer diy, wooden storage chest, blanket box, pantry shelves, under bed storage, laundry cabinet',
    materials: [
      'Solid lumber: 1x6, 1x4, and 2x4 select pine, poplar, or Douglas fir',
      'Plywood: 1/2" and 3/4" Baltic birch or cabinet-grade pre-finished plywood',
      'Specialty hardware: Soft-close lid torsion hinges, European concealed cup hinges, full-extension drawer slides',
      'Mounting fasteners: 3" GRK structural cabinet screws, French cleat brackets, 1-1/4" and 2-1/2" pocket screws',
      'Accessories: Heavy-duty 360° swivel casters, black wrought-iron coat hooks, flush drawer pulls',
      'Protective finishes: Penetrating wood stain, non-toxic wood glue, and satin waterborne clear coat'
    ],
    tools: [
      'Circular saw with rip guide or table saw, and compound miter saw',
      'Pocket hole jig (Kreg or equivalent) with clamp',
      'Cordless drill/driver set with pilot countersink bits',
      'Random orbital sander (80, 120, and 220 grit)',
      'Parallel bar clamps, strap clamps, and precision combination square',
      '2-foot spirit level, magnetic stud finder, and safety glasses'
    ],
    steps: [
      'Select Your Storage Build: Pick from the 10 featured projects tailored to your entryway, bedroom, closet, or pantry needs.',
      'Prepare Material Cut List: Review dimensional schedules and cut 2x4 framing, 1x6 slats, and plywood panels with square 90° joints.',
      'Pre-Sand Components: Sand all individual panels and shelf faces up to 220 grit before assembly to eliminate difficult inside corner sanding.',
      'Assemble Sub-Frames: Join perimeter frames and dividers using wood glue and pocket-hole or countersunk screw joinery.',
      'Install Moving Hardware: Mount piano or soft-close hinges on chests, attach ball-bearing casters to under-bed boxes, or hang cabinet doors.',
      'Apply Finish: Stain in your preferred tone (warm walnut or golden oak) and protect with two coats of durable satin polyurethane.',
      'Secure & Anchor: Mount floating shelves or tall pantry/closet towers securely into solid wall framing studs to eliminate tipping hazards!'
    ]
  },
  {
    id: 'wooden-toy-projects',
    title: '10 DIY Wooden Toy Projects',
    category: 'Beginner Projects',
    categorySlug: '10-diy-wooden-toy-projects.html',
    difficulty: 'Beginner – Intermediate',
    time: '1–8 Hours per Toy',
    budget: '$5 – $45',
    dimensions: '10 Wooden Toys & Keepsakes (Cars, Trucks, Dollhouse & Rocking Horse)',
    image: 'images/10-diy-wooden-toy-projects.jpg',
    pinImage: 'images/10-diy-wooden-toy-projects.jpg',
    excerpt: 'Create handcrafted gifts for kids with 10 creative wooden toy plans: vintage pickup cars, dump trucks with tilting beds, curved rocking horses, dollhouses, safety toy chests, animal puzzles, building blocks, toy trains, and keepsake boxes.',
    keywords: 'wooden toy projects, diy wooden toys, handmade wooden gifts, wooden toy car, wooden dump truck, rocking horse plans, dollhouse woodworking, toy chest diy, wooden animal puzzles, building blocks',
    materials: [
      'Hardwood lumber: Hard maple, beech, poplar, and basswood 1x2, 1x3, 1x4, and 1x6 boards',
      'Plywood: 1/4", 1/2", and 3/4" Baltic birch plywood sheets for dollhouses and puzzles',
      'Hardware & fittings: Pre-turned wooden wheels, hardwood axle dowels, magnets, piano hinges',
      'Safety hardware: Soft-close lid stays for toy boxes and counterbored magnetic train couplers',
      'Certified finishes: Food-grade mineral oil, pure beeswax polish, ASTM-D4236 non-toxic milk paints',
      'Abrasives: Silicon carbide sandpaper assortment (120, 180, 220, and 320 grit)'
    ],
    tools: [
      'Scroll saw or bandsaw for curved animal puzzle and rocking horse cuts',
      'Compound miter saw with stop block for cutting identical building blocks',
      'Drill press with Forstner and brad-point bits for accurate wheel axle alignment',
      'Router table with 1/8" roundover bit for softening all edges and corners',
      'Random orbital sander and detail hand-sanding blocks',
      'Safety glasses, dust mask, and hearing protection'
    ],
    steps: [
      'Choose Your Toy Build: Pick from the 10 featured projects matched to your child’s age group and your available tools.',
      'Prepare Templates & Lumber: Trace full-scale paper patterns onto hard maple or Baltic birch plywood blanks.',
      'Cut Profiles & Shapes: Cut silhouettes with a scroll saw or bandsaw, maintaining square perpendicular edges.',
      'Drill Axles & Joinery: Drill free-spinning axle holes and pocket holes before rounding over edges.',
      'Ease All Corners: Round over every edge with a 1/8" bit and sand meticulously to 220–320 grit to eliminate all splinters.',
      'Apply Child-Safe Finish: Coat with pure food-grade mineral oil and beeswax buffing or non-toxic zero-VOC toy paints.',
      'Safety Inspection: Check that wheels spin freely without detaching, confirm choke-tube compliance, and enjoy gifting!'
    ]
  },
  {
    id: 'walk-in-chicken-coop',
    title: 'DIY Walk-In Chicken Coop',
    category: 'Beginner Projects',
    categorySlug: 'diy-walk-in-chicken-coop.html',
    difficulty: 'Beginner – Intermediate',
    time: '2–3 Weekends',
    budget: '$280 – $650',
    dimensions: '10\' L × 8\' W × 8\' H (Enclosed Walk-In Run + Coop)',
    image: 'images/diy-walk-in-chicken-coop.jpg',
    pinImage: 'images/diy-walk-in-chicken-coop.jpg',
    excerpt: 'Spacious backyard walk-in chicken coop with predator-resistant 1/2" hardware cloth wire run, external egg-access nesting box, roosting ladder, and full-height access door for 6–12 hens.',
    keywords: 'walk in chicken coop, diy chicken coop, poultry coop plans, chicken nesting boxes, predator proof coop, backyard hen house, roosting bar, hardware cloth run',
    materials: [
      'Framing lumber: 2x4 and 2x6 pressure-treated base runners and kiln-dried SPF framing studs',
      'Support posts: 4x4 pressure-treated corner foundation posts',
      'Exterior sheathing: 1/2" exterior-grade plywood or T1-11 siding boards',
      'Predator shielding: 1/2" 19-gauge galvanized hardware cloth wire mesh (buried 12" predator apron)',
      'Roofing: Corrugated polycarbonate or galvanized metal roof panels with ridge cap and foam closures',
      'Hardware: Heavy-duty galvanized T-hinges, double-locking barrel slide latches, 3" exterior star-drive decking screws'
    ],
    tools: [
      'Compound miter saw or circular saw with framing blade',
      'Cordless drill and impact driver with magnetic bit holder',
      'Heavy-duty pneumatic crown stapler or galvanized 1" screws with fender washers',
      'Tin snips or angle grinder for trimming 1/2" hardware cloth',
      '4-Foot carpenter level and speed square',
      'Trenching shovel, post hole digger, and safety glasses'
    ],
    steps: [
      'Square the Foundation: Level four 4x4 ground runners on gravel or concrete pier blocks, squaring diagonally.',
      'Frame Wall Panels: Assemble 2x4 side and end wall stud frames at 16" on-center spacing and secure to base runners.',
      'Erect Gable Roof Trusses: Build 4/12 pitch 2x4 roof rafters with collar ties and birdsmouth cuts, spaced every 24".',
      'Install Corrugated Metal Roof: Secure polycarbonate or metal panels with neoprene washer roofing screws and gable overhangs.',
      'Wrap Predator-Proof Wire: Fasten 1/2" galvanized hardware cloth across all run walls and bury a 12" skirt underground.',
      'Construct Roosting Coop & Nesting Boxes: Build elevated interior sleeping quarters with exterior hinged-lid egg box and ramp.',
      'Hang Walk-In Access Door: Assemble braced 2x4 entry door with heavy-duty T-hinges and twin raccoon-proof locking latches.',
      'Ventilation & Interior Setup: Install upper soffit vents, fill bedding with pine shavings, hang feeders, and introduce your flock!'
    ]
  },
  {
    id: 'modern-chicken-coop-diy',
    title: 'Modern Chicken Coop DIY (Walk-In Coop with Nesting Boxes & Run)',
    category: 'Beginner Projects',
    categorySlug: 'modern-chicken-coop-diy.html',
    difficulty: 'Beginner – Intermediate',
    time: '2–3 Weekends',
    budget: '$350 – $800',
    dimensions: '144" W × 72" D × 96" H (12\' W × 6\' D × 8\' H)',
    image: 'images/modern-chicken-coop-diy.jpg',
    pinImage: 'images/modern-chicken-coop-diy.jpg',
    excerpt: 'Modern walk-in chicken coop with built-in nesting boxes, comfortable roosting perches, and an attached predator-resistant run for 6–10 hens.',
    keywords: 'modern chicken coop diy, walk in chicken coop plans, chicken coop nesting boxes, chicken run blueprints, poultry house, backyard chickens, egg nesting box',
    materials: [
      'Base Frame: 4 pcs – 2" × 4" × 72" (Pressure-Treated)',
      'Wall Studs: 14 pcs – 2" × 4" × 72" (SPF / Cedar)',
      'Floor Panel: 1 pc – ¾" Plywood (72" × 72")',
      'Roof Rafters: 7 pcs – 2" × 4" × 72"',
      'Run Frame: 10 pcs – 2" × 4" × 96"',
      'Nesting Box Parts: 1 set – ¾" Exterior Plywood',
      '1/2" Galvanized hardware cloth wire mesh',
      'Corrugated polycarbonate or asphalt roofing sheets',
      'Exterior decking screws (2-1/2" & 3") and heavy-duty hinges/latches'
    ],
    tools: [
      'Cordless drill and driver bit set',
      'Circular saw or compound miter saw',
      'Jigsaw for notches and chicken pop-door',
      'Random orbital sander (80 and 120 grit)',
      'Measuring tape, speed square, and 4-ft level',
      'Heavy-duty wire snips or angle grinder for mesh'
    ],
    steps: [
      'Build the Base Frame: Construct square 72" × 72" ground base with treated 2x4s and install 3/4" plywood floor.',
      'Add the Wall Frames: Build side, front, and back wall panels with 14 wall studs (2x4x72"), roughing in doors and nest boxes.',
      'Install the Roof Frame: Secure 7 roof rafters (2x4x72") at an angle and attach weather-tight roofing panels.',
      'Attach Nesting Boxes and Outdoor Run: Mount 3-bay nesting box unit with exterior lid, install roosts, frame 96" run, and wrap with hardware cloth.',
      'Finish, Paint, and Add Accessories: Sand smooth, paint with animal-safe exterior finish, mount predator-proof latches, and install feeders.'
    ]
  },
  {
    id: 'handmade-wooden-christmas-miniature-house',
    title: 'DIY Handmade Wooden Christmas Miniature House',
    category: 'Beginner Projects',
    categorySlug: 'diy-handmade-wooden-christmas-miniature-house.html',
    difficulty: 'Beginner Friendly',
    time: '1 Weekend',
    budget: '$25 – $55',
    dimensions: '50 × 35 cm Base | 45 cm Total Height',
    image: 'images/diy-handmade-wooden-christmas-miniature-house.jpg',
    pinImage: 'images/diy-handmade-wooden-christmas-miniature-house.jpg',
    excerpt: 'Rustic handmade wooden Christmas miniature house with balsa wall panels, 100 roof shingles, chimney, side porch, mini lantern, and Christmas wreath for village displays.',
    keywords: 'wooden christmas miniature house, christmas village house, holiday woodworking gift, miniature house diy, balsa wood christmas cabin, beginner woodworking',
    materials: [
      '2×4 lumber for framing – 4 pcs & Balsa wood sheets – 6 pcs',
      'Miniature roof shingles – 100 pcs & Miniature doors with hinges – 4',
      'Mini lantern – 1, Christmas wreath – 1, Brass screws – 40',
      'Decorative moss – 1 pack, Wood glue – 1 bottle',
      'Acrylic paint / wood stain & Clear protective finish'
    ],
    tools: [
      'Scroll saw or craft/utility saw for balsa panels',
      'Small hand drill & driver for brass screws',
      'Craft knife, measuring tape & square',
      'Paintbrushes & clamps'
    ],
    steps: [
      'Prepare the display base (50 × 35 cm) and build internal 2×4 frame.',
      'Attach front, back, and side walls and cut openings for windows and door.',
      'Join the two 30 × 22 cm roof panels and glue 100 miniature shingles in an overlapping pattern.',
      'Assemble the chimney (5 × 5 × 12 cm) and side porch (15 × 12 cm platform).',
      'Install door, windows, mini lantern, wreath, decorative moss, mini trees, lights, and clear protective finish.'
    ]
  },
  {
    id: 'wooden-christmas-personalized-name-plaque-set',
    title: 'DIY Wooden Christmas Personalized Name Plaque Set',
    category: 'Beginner Projects',
    categorySlug: 'diy-wooden-christmas-personalized-name-plaque-set.html',
    difficulty: 'Beginner Friendly',
    time: '1 Weekend',
    budget: '$25 – $55',
    dimensions: '85 × 48 × 20 cm Display Stand | 1.5 cm Thick Hardwood Plaques',
    image: 'images/diy-wooden-christmas-personalized-name-plaque-set.jpg',
    pinImage: 'images/diy-wooden-christmas-personalized-name-plaque-set.jpg',
    excerpt: 'Personalized wooden Christmas name plaques with reindeer, snowflake, tree, and Santa designs displayed on an 85 cm rustic wooden stand.',
    keywords: 'wooden christmas personalized name plaque set, family christmas sign, custom wooden name plaques, holiday woodworking gift, beginner woodworking',
    materials: [
      '1.5 cm thick hardwood boards / Small wood blocks – 6',
      'Jute rope – 1 roll & Hanging hardware – 12',
      'Holly, berries & pinecones – 1 bag',
      'Transfer paper – 2 sheets, Sandpaper – 2 sheets, Wood glue – 1 bottle',
      'Wood stain – 1 can & Clear coat – 1 can'
    ],
    tools: [
      'Bandsaw or scroll saw for plaque shapes',
      'Woodburner, CNC/laser, or transfer paper for lettering',
      'Drill, driver, clamps & paintbrushes'
    ],
    steps: [
      'Select 1.5 cm thick hardwood boards and mark the reindeer, snowflake, tree, Santa, and family plaque shapes.',
      'Cut plaque shapes with a bandsaw or scroll saw and sand smooth.',
      'Engrave family names and decorate festive accents.',
      'Apply wood stain, attach jute rope with hanging hardware, assemble the 85 × 48 cm stand, and finish with a clear coat.'
    ]
  },
  {
    id: 'wooden-christmas-treat-stand',
    title: 'DIY Wooden Christmas Treat Stand',
    category: 'Beginner Projects',
    categorySlug: 'diy-wooden-christmas-treat-stand.html',
    difficulty: 'Beginner – Intermediate',
    time: '1 Weekend',
    budget: '$65 – $120',
    dimensions: '120 W × 80 D × 210 cm H (4 Shelf Levels)',
    image: 'images/diy-wooden-christmas-treat-stand.jpg',
    pinImage: 'images/diy-wooden-christmas-treat-stand.jpg',
    excerpt: 'Rustic A-frame 4-tier wooden Christmas market display stand perfect for showcasing cookies, cupcakes, baked goods, and handmade holiday treats.',
    keywords: 'wooden christmas treat stand, holiday market display stand, a frame bakery display, craft fair stand diy, beginner woodworking',
    materials: [
      '2×4 lumber (legs & supports) – 6, 1×6 lumber (shelves) – 8, 1×8 lumber – 2',
      'Wood screws – 60 & Wood glue – 1 bottle',
      'LED fairy lights – 1 set, Decorative garland & Wood stain – 1 can'
    ],
    tools: [
      'Miter saw or circular saw',
      'Cordless drill & driver bits',
      'Measuring tape, speed square & clamps'
    ],
    steps: [
      'Cut four 2×4 boards to 210 cm and build two A-frame side assemblies (80 cm base depth).',
      'Install bottom base frame, 45 cm side braces, and 90 cm rear cross supports.',
      'Mount four shelf levels (100×45, 90×40, 90×30, and 60×20 cm) plus diagonal X-bracing.',
      'Install LED fairy lights, garland, wood stain, and food-safe clear finish.'
    ]
  },
  {
    id: 'rustic-wooden-christmas-door-hangers',
    title: 'DIY Rustic Wooden Christmas Door Hangers',
    category: 'Beginner Projects',
    categorySlug: 'diy-rustic-wooden-christmas-door-hangers.html',
    difficulty: 'Beginner Friendly',
    time: '1 Weekend',
    budget: '$30 – $65',
    dimensions: '80 × 50 cm Display Area | Ø 30 cm Hangers | 40 × 35 cm Welcome Sign',
    image: 'images/diy-rustic-wooden-christmas-door-hangers.jpg',
    pinImage: 'images/diy-rustic-wooden-christmas-door-hangers.jpg',
    excerpt: '3-piece rustic farmhouse wooden Christmas door hanger collection featuring a Christmas tree, snowman & reindeer round hangers, and a Welcome porch sign.',
    keywords: 'rustic wooden christmas door hangers, christmas welcome porch sign, farmhouse holiday decor, scroll saw hangers, beginner woodworking',
    materials: [
      '½" Plywood sheets – 4, Thin natural branches – 6, Small wood screws – 18',
      'Acrylic paints & brushes – 1 set, Craft wire – 2 m, Festive ribbon – 1 roll',
      'Pinecones, berries, hanging rope & Clear protective finish'
    ],
    tools: [
      'Scroll saw or jigsaw for tree and round blanks',
      'Sander, cordless drill & paintbrushes'
    ],
    steps: [
      'Select ½-inch plywood sheets, mark, and cut the Christmas tree (30×35 cm), circular hangers (Ø 30 cm), and Welcome sign (40×25 cm).',
      'Sand all edges smooth, paint festive details, and add Welcome lettering.',
      'Attach pinecones, berries, ribbons, jute hanging rope, Welcome sign side supports, and apply a clear protective finish.'
    ]
  },
  {
    id: 'wooden-christmas-market-stall',
    title: 'DIY Wooden Christmas Market Stall',
    category: 'Beginner Projects',
    categorySlug: 'diy-wooden-christmas-market-stall.html',
    difficulty: 'Beginner – Intermediate',
    time: '1–2 Weekends',
    budget: '$140 – $280',
    dimensions: '180 W × 100 D × 210 cm H | 90 cm Counter Height',
    image: 'images/diy-wooden-christmas-market-stall.jpg',
    pinImage: 'images/diy-wooden-christmas-market-stall.jpg',
    excerpt: 'Rustic farmhouse-style wooden Christmas market booth with gable roof, 90 cm serving counter, interior shelves, tiered display stand, and lanterns.',
    keywords: 'wooden christmas market stall, holiday market booth, craft fair booth diy, seasonal pop-up booth, beginner woodworking',
    materials: [
      '2×4 lumber – 12, 1×6 lumber – 20, Plywood sheets – 2',
      'Steel shelf brackets – 10, Wood screws – 150, Wood glue – 2 bottles',
      'Decorative boughs – 2, Miniature lanterns – 2, Outdoor wood stain & Weatherproof sealant'
    ],
    tools: [
      'Miter saw or circular saw',
      'Cordless drill & driver bits',
      'Measuring tape, speed square, level & clamps'
    ],
    steps: [
      'Build the bottom frame (180 × 100 cm), install four 210 cm vertical posts, top frame, and roof gable with 6 rafters and plywood roof panels.',
      'Construct the 90 cm front counter with folding supports, interior shelving unit (80×25×60 cm), and tiered display stand (50×25×60 cm).',
      'Add side wall panels, trim, lanterns, Christmas boughs, and finish with outdoor stain and weatherproof sealant.'
    ]
  },
  {
    id: 'space-saving-tailgate-workbench',
    title: 'DIY Foldable Tailgate Workbench',
    category: 'Space-Saving Projects',
    categorySlug: 'diy-foldable-tailgate-workbench.html',
    difficulty: 'Intermediate',
    time: '6–8 Hours',
    budget: '$85 – $140',
    dimensions: '48" W × 24" D (Surface) | 24" H Legs',
    image: 'images/diy-foldable-tailgate-workbench.jpg',
    pinImage: 'images/diy-foldable-tailgate-workbench.jpg',
    excerpt: 'Portable truck bed woodworking station with 48" × 24" fold-down work surface, folding support legs, and tool storage panel.',
    keywords: 'tailgate workbench, portable truck workshop, folding workbench diy, space saving workbench, truck bed table',
    materials: [
      '1 sheet – 3/4" Exterior ACX Plywood (cut to 48" × 24" tabletop)',
      '3 boards – 2x4 × 8 ft Kiln-Dried Lumber or Hardwood (frame)',
      '1 panel – 1/2" Plywood or Pegboard (tool storage backboard)',
      '1 pair – Heavy-duty locking folding leg brackets (rated 300+ lbs)',
      '1 pair – Stainless steel piano hinges or heavy tailgate pivots',
      'Box of 2-1/2" exterior wood screws and locking mounting bolts',
      'Exterior marine spar varnish or durable urethane finish'
    ],
    tools: ['Circular saw or track saw', 'Drill and driver set', 'Combination square & level', 'Orbital sander with 120/180 grit', 'Safety glasses'],
    steps: [
      'Inspect Truck & Tailgate: Check tailgate construction, attachment points, and clearance.',
      'Cut Tabletop & Frame: Cut 3/4" plywood top to 48" × 24" and assemble rigid perimeter frame.',
      'Mount Hinges & Folding Mechanism: Install heavy-duty pivots allowing tabletop to drop down flush.',
      'Install Folding Support Legs: Mount dual 24" support legs with positive locking brace pins.',
      'Build Tool Storage Panel: Fasten upright rear backboard with custom tool slots and parts containers.',
      'Apply Weather-Resistant Finish: Sand smooth and seal with 3 coats of exterior spar varnish.',
      'Safety Inspection & Test: Verify latch engagement and test under gradual load.'
    ]
  },
  {
    id: 'sliding-hardware-organizer-cabinet',
    title: 'Sliding Hardware Organizer Cabinet',
    category: 'Space-Saving Projects',
    categorySlug: 'sliding-hardware-organizer-cabinet.html',
    difficulty: 'Beginner – Intermediate',
    time: '1–2 Weekends',
    budget: '$120 – $220',
    dimensions: '36" W × 12" D × 48" H (6 Sliding Trays)',
    image: 'images/sliding-hardware-organizer-cabinet.jpg',
    pinImage: 'images/sliding-hardware-organizer-cabinet.jpg',
    excerpt: 'Compact 36" W × 12" D × 48" H workshop cabinet featuring 6 full-extension sliding trays, clear organizer bins, and labeled compartments for screws, bolts, and nails.',
    keywords: 'sliding hardware organizer cabinet, workshop storage cabinet, sliding trays, organizer bins, hardware storage, space saving workshop',
    materials: [
      '¾" Plywood (Sides: 2 pcs 48"×12", Top & Bottom: 2 pcs 34½"×12", Back: 1 pc 34½"×46½", Sliding Trays: 6 pcs 32"×9", Doors: 35"×47" set)',
      'Drawer Slides (Full-Extension, 6 Pairs)',
      'Clear Organizer Boxes (Multiple Sizes) & Printed Labels',
      'Cabinet Hinges (2–3 Pairs) & Cabinet Handles (2)',
      'Wood Screws & Wood Glue'
    ],
    tools: [
      'Table saw or circular saw with rip guide',
      'Cordless drill & driver bits',
      'Measuring tape, carpenter square & clamps',
      'Sander and drawer-slide mounting spacer'
    ],
    steps: [
      'Build the cabinet carcass (sides, top, bottom, back).',
      'Install full-extension drawer slides (6 pairs).',
      'Build sliding trays (32" × 9") with dividers.',
      'Add clear organizer bins and label each section.',
      'Attach the front doors with hinges and handles.',
      'Final assembly (test slides, alignment, and smooth operation).'
    ]
  },
  {
    id: 'mobile-power-tool-display-wall',
    title: 'Mobile Power Tool Display Wall',
    category: 'Space-Saving Projects',
    categorySlug: 'mobile-power-tool-display-wall.html',
    difficulty: 'Beginner – Intermediate',
    time: '1 Weekend',
    budget: '$140 – $260',
    dimensions: '48" W × 20" D × 60" H (3 Shelves + Pegboard)',
    image: 'images/mobile-power-tool-display-wall.jpg',
    pinImage: 'images/mobile-power-tool-display-wall.jpg',
    excerpt: 'Portable 48" W × 20" D × 60" H rolling power tool organizer with pegboard back panel, custom drill and saw holders, 3 lower storage shelves, and 4 locking casters.',
    keywords: 'mobile power tool display wall, rolling tool cart, pegboard organizer, tool storage wall, workshop organizer, space saving workshop',
    materials: [
      'Back Panel (Pegboard): 1 pc – 48" × 60"',
      'Base (¾" Plywood): 1 pc – 48" × 20"',
      'Side Supports (2×4): 2 pcs – 57"',
      'Shelves (¾" Plywood): 3 pcs – 46½" × 10"',
      'Custom Wooden Tool Holders (As Needed)',
      'Locking Casters (4), Wood & Framing Screws, Wood Glue & Brackets'
    ],
    tools: [
      'Circular saw or miter saw',
      'Cordless drill & driver bits',
      'Measuring tape, carpenter square & clamps',
      'Sander and pegboard hooks'
    ],
    steps: [
      'Build a sturdy base frame (48" × 20") and add locking casters.',
      'Install the side supports (2×4 × 57") and reinforce the joints.',
      'Attach the pegboard back panel (48" × 60") securely to the frame.',
      'Add the storage shelves (3 pcs – 46½" × 10") with strong screws.',
      'Install tool holders (drills, saws, sanders, etc.) and accessory racks.',
      'Final assembly! Organize your power tools, cases, and accessories.'
    ]
  },
  {
    id: 'fold-away-clamp-and-assembly-table',
    title: 'Fold-Away Clamp and Assembly Table',
    category: 'Space-Saving Projects',
    categorySlug: 'fold-away-clamp-and-assembly-table.html',
    difficulty: 'Beginner – Intermediate',
    time: '1 Weekend',
    budget: '$150 – $280',
    dimensions: '60" W × 30" D × 36" H (Open) | 60" × 18" Wall Panel',
    image: 'images/fold-away-clamp-and-assembly-table.jpg',
    pinImage: 'images/fold-away-clamp-and-assembly-table.jpg',
    excerpt: 'Space-saving 60" × 30" clamping and assembly table with folding leg panels, locking braces, dog-hole tabletop, and wall-mounted clamp storage panel.',
    keywords: 'fold away clamp and assembly table, folding workbench, clamping station, dog hole tabletop, wall clamp rack, space saving woodworking',
    materials: [
      'Top (Worktop, ¾" Plywood): 1 pc – 60" × 30"',
      'Folding Leg Panels (¾" Plywood): 2 pcs – 34" × 27"',
      'Support Rails (2×4): 2 pcs – 57"',
      'Locking Braces (2×4): 4 pcs – Cut to Fit',
      'Wall Storage Panel (¾" Plywood): 1 pc – 60" × 18"',
      'Folding Hinges, Locking Braces / Pivot Brackets, Hardwood Edging, Screws & Wood Glue'
    ],
    tools: [
      'Circular saw or track saw',
      'Cordless drill & ¾" Forstner bit for dog holes',
      'Jigsaw for leg carry handles',
      'Measuring tape, square, clamps & sander'
    ],
    steps: [
      'Prepare the tabletop (60" × 30") and drill dog holes (optional).',
      'Build two folding leg panels (34" × 27").',
      'Attach the support rails (2×4, 57") under the tabletop.',
      'Install folding hinges and locking braces (4 total).',
      'Build and mount the wall storage panel (60" × 18").',
      'Test the table for stability (open & folded) and finalize the finish.'
    ]
  },

  // ==========================================
  // 2. DIY FURNITURE
  // ==========================================
  {
    id: 'giant-connect-4-game',
    title: 'DIY Giant Connect 4 Game (Oversized Backyard Game)',
    category: 'DIY Furniture',
    categorySlug: 'diy-giant-connect-4-game.html',
    difficulty: 'Intermediate',
    time: '6–8 Hours',
    budget: '$75 – $130',
    dimensions: '56" W × 48" H × 24" D (6.5" Holes | 6" Discs)',
    image: 'images/diy-giant-connect-4-game.jpg',
    pinImage: 'images/diy-giant-connect-4-game.jpg',
    excerpt: 'Oversized wooden Connect Four game for backyard parties, family game nights, and outdoor fun featuring 42 circular openings and playing discs.',
    keywords: 'giant connect 4, connect four game, backyard game, yard game woodworking, oversized connect 4, outdoor wooden games',
    materials: [
      'Suitable plywood or solid wood panels for the game grid (7 cols × 6 rows)',
      'Lumber for side frames and wide stability base (2x4 / 2x6 framing)',
      'Appropriate screws, carriage bolts, and structural fasteners',
      'Wooden or composite playing discs in 2 contrasting colors (42 discs total)',
      'Exterior or interior protective finish (spar urethane, paint, or wood stain)',
      'Sandpaper (80, 120, and 220 grits)',
      'Optional hardware for removable release bar or collection tray'
    ],
    tools: [
      'Tape measure, pencil & combination square',
      'Circular saw or table saw',
      'Cordless drill and driver set',
      'Hole saw (6.5" diameter) or jigsaw for circular openings',
      'Bar clamps & quick-grip clamps',
      'Random orbital sander',
      'Spirit level',
      'Safety glasses and hearing protection'
    ],
    steps: [
      'Design the Grid: Layout 7 columns and 6 rows with consistent spacing and structural margins.',
      'Cut the Game Panel: Cut panels to 56" × 48" and drill 42 smooth 6.5" circular openings.',
      'Make Playing Discs: Fabricate 42 contrasting 6" discs (21 red, 21 yellow) with chamfered edges.',
      'Build Side Frames: Assemble vertical upright timber posts with internal guide channels.',
      'Build Wide Base: Construct 24" wide angled support feet for maximum tipping resistance.',
      'Assemble the Board: Secure game panels into side uprights and mount firmly to base.',
      'Sand & Apply Finish: Sand all holes and surfaces smooth, sealing with outdoor UV protective finish.',
      'Test Disc Movement: Drop test sample discs through every column to verify unobstructed drop.',
      'Play & Enjoy: Set up on level ground, invite friends, and enjoy classic 4-in-a-row outdoor fun!'
    ]
  },
  {
    id: 'floating-staircase-shelf',
    title: 'DIY Floating Staircase Shelf (5-Step Wall Display)',
    category: 'DIY Furniture',
    categorySlug: 'diy-floating-staircase-shelf.html',
    difficulty: 'Beginner–Intermediate',
    time: '4–6 Hours',
    budget: '$45 – $80',
    dimensions: '48" W × 48" H × 8" D (12" Step Width)',
    image: 'images/diy-floating-staircase-shelf.jpg',
    pinImage: 'images/diy-floating-staircase-shelf.jpg',
    excerpt: 'Modern wall-mounted floating staircase display shelf with 5 ascending wooden steps, hidden mounting rail, and warm LED accent lighting.',
    keywords: 'floating staircase shelf, DIY staircase shelf, modern wall shelf, wooden display shelf, floating shelves',
    materials: [
      '10 pieces – 12" × 8" (1" thick) Solid Wood boards (Shelf Tops/Bottoms)',
      '10 pieces – 12" × 8" (1" thick) Solid Wood boards (Vertical Sides)',
      '1 piece – 48" × 3" Back Mounting Rail / Ledger',
      'Heavy-duty steel L-brackets or concealed floating brackets',
      'Structural wall mounting screws (into studs) & 1-1/4" wood screws',
      'Wood glue (Titebond II) & wood filler',
      'Sandpaper (120, 180, and 220 grit)',
      'Wood stain or clear satin polyurethane',
      'Optional warm white LED strip lighting kit'
    ],
    tools: [
      'Miter saw or circular saw',
      'Cordless drill & driver bits',
      'Combination square & tape measure',
      '2-foot level & stud finder',
      'Bar clamps or 90° corner clamps',
      'Random orbital sander',
      'Safety glasses and hearing protection'
    ],
    steps: [
      'Sketch Layout & Plan Wall: Measure wall area for 48" × 48" footprint and mark stud locations with a stud finder.',
      'Cut Components to Spec: Cut 10 shelf tops/bottoms (12" × 8"), 10 vertical sides (12" × 8"), and 1 back rail (48" × 3").',
      'Sand & Prep Boards: Sand all board faces and edges smooth to 220 grit, wiping away sawdust.',
      'Assemble Individual Step Boxes: Glue and screw shelf tops to vertical stiles using 90° clamps and square corners.',
      'Mount Back Ledger Rail: Anchor the 48" mounting rail level directly into wall studs with 3" structural screws.',
      'Attach First Base Shelf: Secure bottom-most step to mounting rail, checking level in both directions.',
      'Install Ascending Steps: Progressively interlock and screw each step onto the previous riser up to the 5th tier.',
      'Apply Protective Finish: Stain in desired tone (walnut, oak, or natural) and seal with 2 coats of satin clear finish.',
      'Install LED Lighting & Decorate: Adhere warm LED strip underneath shelf steps and curate plants, books, and decor.'
    ]
  },
  {
    id: 'giant-christmas-rocking-horse',
    title: 'DIY Giant Christmas Rocking Horse',
    category: 'DIY Furniture',
    categorySlug: 'diy-giant-christmas-rocking-horse.html',
    difficulty: 'Intermediate',
    time: '8–12 Hours',
    budget: '$85 – $190',
    dimensions: '72" H × 96" L × 32" W (Standard) | 48" Small | 96" Giant',
    image: 'images/diy-giant-christmas-rocking-horse.jpg',
    pinImage: 'images/diy-giant-christmas-rocking-horse.jpg',
    excerpt: 'Stunning oversized wooden Christmas rocking horse featuring curved rocking runners, decorative snowflake saddle, red bow, golden bells, and evergreen greenery.',
    keywords: 'giant christmas rocking horse, wooden rocking horse diy, oversized christmas decor, holiday woodworking, rocking horse plans, wooden christmas horse, festive wooden decor',
    materials: [
      'Solid structural lumber: 2x4 and 2x6 kiln-dried SPF framing studs for leg assemblies',
      'Plywood panels: 3/4" Baltic birch or exterior-grade plywood for horse torso silhouette',
      'Solid lumber for runners: Clear laminated pine or hardwood 2x8 boards for 96" curved runners',
      'Fasteners & hardware: 3" exterior star-drive decking screws, pocket screws, 3/8" carriage bolts',
      'Decorative accents: Pre-cut wooden snowflakes, artificial pine branches, wired red velvet bow, brass bells',
      'Paints & finishes: Exterior ruby red enamel, emerald green trim paint, satin polyurethane topcoat'
    ],
    tools: [
      'Measuring tape, carpenter pencil, and 12" combination square',
      'Jigsaw or bandsaw for smooth curved runner and body cuts',
      'Circular saw or compound miter saw for straight framing cross cuts',
      'Cordless drill, impact driver, and Forstner drill bit set',
      'Random orbital sander with 80, 120, 180, and 220 grit discs',
      'Bar clamps, pipe clamps, and speed clamps'
    ],
    steps: [
      'Trace & Cut Silhouette: Sketch full-scale templates onto 3/4" plywood panels and cut out torso and head contours.',
      'Assemble 4-Leg Frame: Cut splayed 2x6 legs with 7° compound angles and connect with horizontal cross stretchers.',
      'Mount Torso to Framework: Secure the layered wooden horse torso over the central leg chassis using carriage bolts.',
      'Fabricate Curved Runners: Cut matching 96" curved rocker profiles, round over outer edges, and attach beneath feet.',
      'Carve Mane, Tail & Saddle: Layer sculpted wooden locks, contoured tail section, and beveled holiday saddle blank.',
      'Sand & Paint Details: Sand to 220 grit, paint runners candy-apple red, and stencil white snowflake patterns.',
      'Holiday Embellishment: Drape evergreen garland, tie the red velvet bow with brass bells, and display with pride!'
    ]
  },
  {
    id: 'table-saw-outfeed-and-assembly-table',
    title: 'DIY Table Saw Outfeed & Assembly Table',
    category: 'DIY Furniture',
    categorySlug: 'diy-table-saw-outfeed-and-assembly-table.html',
    difficulty: 'Intermediate',
    time: '1–2 Weekends',
    budget: '$180 – $340',
    dimensions: '60" W × 48" D × 36" H (Outfeed & Assembly Workbench)',
    image: 'images/diy-table-saw-outfeed-and-assembly-table.jpg',
    pinImage: 'images/diy-table-saw-outfeed-and-assembly-table.jpg',
    excerpt: 'Spacious 60" × 48" × 36" table saw outfeed and assembly workbench with built-in storage dividers, sheet-goods rack, hardwood edging, and leveling feet.',
    keywords: 'table saw outfeed table, assembly workbench, diy workbench plans, workshop storage cabinet, diy furniture',
    materials: [
      '¾" Plywood (Top: 60"×48", Sides: 2 pcs 34½"×46½", Bottom Shelf: 57"×43½", Dividers: 2 pcs 34½"×43½")',
      '2×4 Lumber (Reinforced Base & Cut-to-Fit Rear Support)',
      'Hardwood Edging, Adjustable Leveling Feet & Cabinet Screws (1¼"–2½")'
    ],
    tools: [
      'Table saw or circular saw with guide',
      'Cordless drill & driver bits',
      'Measuring tape, carpenter square & clamps'
    ],
    steps: [
      'Build the reinforced base using 2×4 lumber and install the bottom shelf (57" × 43½").',
      'Add vertical dividers (34½" × 43½") and rear 2×4 support for compartments and sheet-goods storage.',
      'Attach the 60" × 48" plywood top with hardwood edging, set outfeed height, and mount leveling feet.'
    ]
  },
  {
    id: 'downdraft-sanding-table',
    title: 'DIY Downdraft Sanding Table',
    category: 'DIY Furniture',
    categorySlug: 'diy-downdraft-sanding-table.html',
    difficulty: 'Intermediate',
    time: '1 Weekend',
    budget: '$140 – $240',
    dimensions: '36" W × 24" D × 36" H (4" Dust Port)',
    image: 'images/diy-downdraft-sanding-table.jpg',
    pinImage: 'images/diy-downdraft-sanding-table.jpg',
    excerpt: 'Mobile 36" × 24" × 36" downdraft sanding workstation with perforated ¾" plywood worktop, 3 internal airflow baffles, 4" dust port, and locking casters.',
    keywords: 'downdraft sanding table, sanding dust collection, perforated workbench, workshop dust control, diy furniture',
    materials: [
      '¾" Plywood (Top: 36"×24", Sides: 2 pcs 34½"×22½", Bottom: 33"×22½", Back: 33"×34½", Internal Baffles: 3 pcs)',
      '4" Dust Port with Flange & 4 Locking Casters',
      'Wood Screws (1¼"–2"), Wood Glue & Dust Collector Hose (4")'
    ],
    tools: [
      'Circular saw or table saw',
      'Cordless drill & 3/8"–1/2" drill bits for perforated top',
      'Jigsaw for 4" dust port cutout, measuring tape & clamps'
    ],
    steps: [
      'Build the base (33" × 22½"), attach side panels (34½" × 22½"), and install back panel (33" × 34½").',
      'Add three angled internal baffles and prepare the perforated top (36" × 24", 2" hole spacing).',
      'Install the 4" dust port flange, attach locking casters, and test dust extraction airflow.'
    ]
  },
  {
    id: 'drill-press-precision-storage-cabinet',
    title: 'DIY Drill Press Precision Storage Cabinet',
    category: 'DIY Furniture',
    categorySlug: 'diy-drill-press-precision-storage-cabinet.html',
    difficulty: 'Beginner – Intermediate',
    time: '1 Weekend',
    budget: '$150 – $260',
    dimensions: '30" W × 20" D × 48" H (4 Drawers)',
    image: 'images/diy-drill-press-precision-storage-cabinet.jpg',
    pinImage: 'images/diy-drill-press-precision-storage-cabinet.jpg',
    excerpt: 'Compact 30" × 20" × 48" workshop storage cabinet with four full-extension divided drawers, two drill bit-holder panels, and organized chuck compartments.',
    keywords: 'drill press storage cabinet, drill bit organizer, precision tool cabinet, workshop drawers, diy furniture',
    materials: [
      '¾" Plywood (Sides: 2 pcs 48"×20", Top & Bottom: 2 pcs 28½"×20", Back: 28½"×46½", Drawers: 4 pcs 26"×15", Bit Panels: 2 pcs 26"×10")',
      'Drawer Slides (4 Pairs Full-Extension), 4 Drawer Pulls & Cabinet Hinges (2–4)',
      'Wood Screws (1¼"–2"), Wood Glue & Sandpaper / Wood Finish'
    ],
    tools: [
      'Circular saw or table saw',
      'Drill press & cordless drill/driver',
      'Clamps, measuring tape, square & level'
    ],
    steps: [
      'Build the cabinet carcass (48"×20" sides, 28½"×20" top & bottom, 28½"×46½" back) and verify square.',
      'Build four drawer boxes (26"×15"), make two bit-holder panels (26"×10"), and drill bit holes.',
      'Install four pairs of drawer slides, fit drawers with custom dividers, and mount bit panels and pulls.'
    ]
  },
  {
    id: 'stylish-home-decor-finds',
    title: '6 Stylish Home Decor Finds for a Cozy, Modern Home',
    category: 'Home Decor',
    categorySlug: '6-stylish-home-decor-finds.html',
    difficulty: 'Decor Guide',
    time: '5 Min Read',
    budget: '$15 – $80',
    dimensions: 'Multi-Room Picks',
    image: 'images/home-decor/product-5.jpg',
    pinImage: 'images/home-decor/product-5.jpg',
    excerpt: 'Explore six home decor finds, from minimalist shelf accents and floating wall shelves to entryway storage, shelf floor lighting, a wooden plant terrarium, and ceramic vases.',
    keywords: 'home decor, bookshelf thinker statue, floating shelves, entryway key holder, floor lamp shelves, plant terrarium wooden stand, ceramic vase set',
    materials: [
      'Bookshelf Decor Thinker Statue & Zormon Heart-Shaped Ceramic Vase Set',
      'RICHER HOUSE 5-Set Floating Shelves & WIPHANY Entryway Key Holder',
      'Gupuzm Floor Lamp with Shelves & XXXFLOWER Wooden Stand Plant Terrarium'
    ],
    tools: [
      'Stud finder & level for wall shelves and key holder',
      'Screwdriver or drill for mounting hardware'
    ],
    steps: [
      'Style bookshelves and tabletops with sculptural pieces and botanical glass stands.',
      'Mount floating picture ledges and entryway racks cleanly at eye level.',
      'Layer warm ambient corner lighting using the three-shelf floor lamp.'
    ]
  },
  {
    id: 'cozy-home-finds-warm-lighting',
    title: '5 Cozy Home Finds for Warm Lighting and Comfort',
    category: 'Home Decor',
    categorySlug: '5-cozy-home-finds-warm-lighting.html',
    difficulty: 'Decor Guide',
    time: '4 Min Read',
    budget: '$10 – $45',
    dimensions: 'Cozy Room Accents',
    image: 'images/cozy-lighting/product-4.jpg',
    pinImage: 'images/cozy-lighting/product-4.jpg',
    excerpt: 'Explore five cozy home finds: a sunset projector lamp, warm copper-wire fairy lights, a plush faux-fur throw, an adjustable candle warmer lamp, and a rechargeable shower light.',
    keywords: 'cozy home finds, warm lighting, sunset lamp projector, fairy lights, faux fur throw blanket, candle warmer lamp, waterproof shower lamp',
    materials: [
      'LEKEONE Sunset Lamp Projector & Ariceleo Warm White Fairy Lights',
      'Serenhom Faux Fur Throw Blanket (50 × 60 in)',
      'MRSZIRUI Candle Warmer Lamp & Govexila Waterproof Shower Lamp'
    ],
    tools: [
      'Standard outlets or rechargeable USB/battery setup',
      'Warm-glow dimmer & timer controls'
    ],
    steps: [
      'Layer ambient glow with the candle warmer lamp and 16-color sunset projector.',
      'Drape copper-wire fairy lights around shelves and floral centerpieces.',
      'Add soft plush comfort with the 50×60 faux-fur throw blanket.'
    ]
  },
  {
    id: 'stylish-candle-warmer-lamps',
    title: '5 Stylish Candle Warmer Lamps for a Cozy Home',
    category: 'Home Decor',
    categorySlug: '5-stylish-candle-warmer-lamps.html',
    difficulty: 'Decor Guide',
    time: '4 Min Read',
    budget: '$20 – $50',
    dimensions: 'Height Adjustable',
    image: 'images/candle-warmer-lamps/product-1.jpg',
    pinImage: 'images/candle-warmer-lamps/product-1.jpg',
    excerpt: 'Explore five candle warmer lamps with timers, dimmers, adjustable heights, and decorative designs for cozy home decor and gifts.',
    keywords: 'candle warmer lamp, seenlast, mrszirui, candeldo, epima, bingyouth, timer dimmer jar candle lamp, home decor',
    materials: [
      'seenlast & MRSZIRUI Adjustable Candle Warmer Lamps',
      'Candeldo Black Ribbed Shade Candle Warmer Lamp',
      'EPIMA Five-Brightness & Bingyouth Gift-Box Candle Warmers'
    ],
    tools: [
      'Compatible jar candles',
      'Built-in timer, auto-off & dimmer settings'
    ],
    steps: [
      'Position your jar candle directly under the adjustable warmer shade.',
      'Select your preferred brightness level and 2/4/8-hour timer setting.',
      'Follow manufacturer instructions and avoid leaving warmers unattended.'
    ]
  },
  {
    id: 'smart-home-finds-everyday-organization',
    title: '7 Smart Home Finds to Make Everyday Organization Easier',
    category: 'Home Decor',
    categorySlug: '7-smart-home-finds-everyday-organization.html',
    difficulty: 'Organization Guide',
    time: '5 Min Read',
    budget: '$15 – $45',
    dimensions: 'Multi-Room Organization',
    image: 'images/home-organization/product-3.jpg',
    pinImage: 'images/home-organization/product-3.jpg',
    excerpt: 'Explore seven practical home finds for bathroom comfort, shower storage, kitchen prep, garage organization and tidy drawers.',
    keywords: 'home organization, bathroom rug, adhesive shower caddy, bamboo cutting boards, garage hooks, stackable drawers, drawer organizers, mixing bowls',
    materials: [
      'OLANLY Chenille Bathroom Rug & EUDELE Adhesive Shower Caddy (5-Pack)',
      'Astercook Bamboo Cutting Boards & Umite Chef Mixing Bowls (26-Piece)',
      'KOFANI Garage Hooks (16-Pack) & Vtopmart Clear Drawers / Organizers'
    ],
    tools: [
      'Measure shelf & drawer interior dimensions before arranging',
      'Wall fasteners suitable for garage studs or drywall'
    ],
    steps: [
      'Group pantry, vanity, and bathroom items inside clear stackable drawers and bins.',
      'Mount no-drill shower caddies and wall garage hooks on clean, compatible surfaces.',
      'Organize kitchen prep with standing bamboo cutting boards and nested mixing bowls.'
    ]
  },
  {
    id: 'clever-garage-home-organization-finds',
    title: '5 Clever Garage & Home Organization Finds Worth Checking Out',
    category: 'Home Decor',
    categorySlug: '5-clever-garage-home-organization-finds.html',
    difficulty: 'Storage Guide',
    time: '4 Min Read',
    budget: '$15 – $70',
    dimensions: 'Garage & Home Storage',
    image: 'images/garage-organization/product-1.jpg',
    pinImage: 'images/garage-organization/product-1.jpg',
    excerpt: 'Explore five practical organization finds for DIY projects, cleaning tools, garage shelving, drawers, and household storage.',
    keywords: 'garage organization, magnetic wristband, broom and mop holder, steel wire shelving unit, clear drawer organizers, collapsible fabric storage bins',
    materials: [
      'RAK Magnetic Wristband for Tools & Amazon Basics Wall-Mount Broom Holder',
      'Amazon Basics 5-Shelf Steel Wire Shelving Unit (36 × 14 × 72 in)',
      'Vtopmart 25-Pack Clear Drawer Organizers & Amazon Basics Fabric Storage Bins (6-Pack)'
    ],
    tools: [
      'Stud finder, level & mounting hardware for wall broom holder',
      'Tape measure for shelving and drawer bin sizing'
    ],
    steps: [
      'Keep screws, nails, and drill bits within arm’s reach with the 10-magnet wristband.',
      'Mount the broom/mop holder securely and assemble wire shelving on a level surface.',
      'Sort drawers and shelves cleanly using clear non-slip organizers and collapsible fabric bins.'
    ]
  },
  {
    id: 'stylish-floating-shelves-home-decor',
    title: '8 Stylish Floating Shelves to Organize and Decorate Your Home',
    category: 'Home Decor',
    categorySlug: '8-stylish-floating-shelves-home-decor.html',
    difficulty: 'Shelf & Install Guide',
    time: '6 Min Read',
    budget: '$15 – $45',
    dimensions: '15" to 22.5" Wall Shelves',
    image: 'images/floating-shelves/shelf-1.jpg',
    pinImage: 'images/floating-shelves/shelf-1.jpg',
    excerpt: 'Explore 8 floating shelf ideas for living rooms, bedrooms, bathrooms and small spaces, including black wood, brown wood, corner and clear acrylic shelves.',
    keywords: 'floating shelves, wall shelves, BAYKA, upsimples, clear acrylic wall shelves, corner floating shelves, stick on bedside shelf, home decor',
    materials: [
      'BAYKA Black & Brown Wood Floating Shelf Sets (15.7"–22.5")',
      'upsimples Clear Acrylic Wall Shelves & Collectible Ledges',
      'ROMGUAR CRAFT Corner Floating Shelves & WALfuyao Stick-On Bedside Shelf'
    ],
    tools: [
      'Spirit level, measuring tape & pencil',
      'Stud finder & wall-appropriate anchors / mounting hardware'
    ],
    steps: [
      'Measure wall width, check wall construction, and locate studs or rated anchors.',
      'Mock up the layout with paper templates, level carefully, and drill safely.',
      'Follow manufacturer weight limits and distribute items evenly.'
    ]
  },
  {
    id: 'modern-firewood-storage-rack',
    title: 'DIY Modern Firewood Storage Rack',
    category: '16,000 Woodworking Plan',
    categorySlug: 'diy-modern-firewood-storage-rack.html',
    difficulty: 'Beginner – Intermediate',
    time: '1 Weekend',
    budget: '$160 – $320',
    dimensions: '72" W × 72" H × 28" D (Two 30" Tiers)',
    image: 'images/diy-modern-firewood-storage-rack.jpg',
    pinImage: 'images/diy-modern-firewood-storage-rack.jpg',
    excerpt: 'Weather-resistant two-tier cedar firewood storage rack with sloped metal roof, slatted airflow sides, complete cut list, and step-by-step assembly.',
    keywords: 'modern firewood storage rack, firewood shed plans, diy wood rack, outdoor firewood shelter, cut list, 16000 woodworking plans',
    materials: [
      'Posts (4×4): 4 pcs – 72" × 3½" × 3½" (Pressure-Treated or Cedar)',
      'Front Beams (2×4): 4 pcs – 72" × 3½" × 1½"',
      'Side Frame (2×4): 4 pcs – 28" × 3½" × 1½"',
      'Shelf Supports (2×4): 4 pcs – 68" × 3½" × 1½"',
      'Slats (1×4): 14 pcs – 68" × 3½" × ¾"',
      'Roof Rafters (2×4): 5 pcs – 28" × 3½" × 1½"',
      'Roof Trim (1×4): 2 pcs – 72" × 3½" × ¾"',
      'Roof Panel (Metal): 1 pc – 72" × 32"',
      'L-Brackets (4–6) and Exterior Screws (2½" & 3")'
    ],
    tools: [
      'Circular saw or miter saw',
      'Cordless drill / driver',
      'Measuring tape and carpenter square',
      'Spirit level and clamps'
    ],
    steps: [
      'Build the Base Frame: Create a strong & level 72" × 28" foundation.',
      'Attach the Posts: Install 4×4 posts at each corner with L-brackets.',
      'Add the Shelves & Slats: Install 68" supports and back/side 1×4 airflow slats.',
      'Build the Sloped Roof: Add five 28" rafters, roof trim, and 72" × 32" metal roof panel.',
      'Finish & Enjoy: Apply weather-resistant sealer and load your firewood!'
    ]
  },
  {
    id: 'teds-woodworking-find-your-next-diy-project',
    title: "Ted's Woodworking – Find Your Next DIY Project",
    category: '16,000 Woodworking Plan',
    categorySlug: 'teds-woodworking-find-your-next-diy-project.html',
    difficulty: 'All Skill Levels',
    time: 'Project Guide',
    budget: 'Multi-Project Plans',
    dimensions: '16,000+ Project Blueprints',
    image: 'images/teds-woodworking/teds-woodworking-overview.webp',
    pinImage: 'images/teds-woodworking/teds-woodworking-overview.webp',
    excerpt: 'Explore woodworking project ideas, plans, furniture builds, outdoor projects, storage solutions and workshop inspiration with Ted’s Woodworking.',
    keywords: 'teds woodworking, 16000 woodworking plans, furniture plans, storage organization, outdoor garden builds, exploded woodworking plan, workshop projects',
    materials: [
      'Furniture, Storage & Organization, Outdoor & Garden Categories',
      'Buildings & Shelters, Home Décor & Workshop Projects',
      'Exploded project drawings & visual assembly references'
    ],
    tools: [
      'Choose projects tailored to your available tools & workshop space',
      'Tape measure, saw, drill, clamps & standard shop safety gear'
    ],
    steps: [
      'Browse across woodworking categories to find a build matching your space and tools.',
      'Review exploded project drawings and assembly details before cutting lumber.',
      'Check the official offer page for full access details, pricing & plan terms.'
    ]
  },
  {
    id: 'diy-drill-charging-station-plans',
    title: 'DIY Drill Charging Station Plans | Wooden Power Tool & Battery Organizer for Garage Workshops',
    category: '16,000 Woodworking Plan',
    categorySlug: 'diy-drill-charging-station-plans.html',
    difficulty: 'Easy DIY Build',
    time: '1 Afternoon',
    budget: '$45 – $85',
    dimensions: '36" W × 24" H × 10" D',
    image: 'images/diy-drill-charging-station.jpg',
    pinImage: 'images/diy-drill-charging-station.jpg',
    excerpt: 'Keep your cordless drills, batteries, chargers, and fasteners charged and organized in one wall-mounted 36" × 24" × 10" wooden organizer with cut list and 6 build steps.',
    keywords: 'drill charging station plans, wooden power tool organizer, battery charging shelf, garage workshop drill rack, teds woodworking 16000 plans',
    materials: [
      '¾" Plywood (Top: 36"×10", Middle: 36"×7½", Bottom Drill Rack: 36"×10", Back: 36"×24", Sides: 2× 24"×10", Dividers: 4× 7"×10")',
      '1×2 Lumber Shelf Support Cleats (2 pcs – 36" × 1½") & Braces',
      'Wood Screws (1¼"–2"), Wood Glue, Power Strip & Clear Storage Bins'
    ],
    tools: [
      'Cordless drill / driver',
      'Jigsaw (for 2¾" × 2" drill slots)',
      'Tape measure, level & circular saw'
    ],
    steps: [
      'Cut all ¾" plywood parts per cut list and attach side panels to back panel.',
      'Install top panel, middle shelf, 4-slot drill rack, and 1×2 side braces.',
      'Sand, finish, mount securely on garage wall studs, and organize chargers & drills.'
    ]
  },
  {
    id: 'diy-flip-top-tool-cart-plans',
    title: 'DIY Flip-Top Tool Cart Plans | Two Tools in One Mobile Woodworking Station – Planer & Sander',
    category: '16,000 Woodworking Plan',
    categorySlug: 'diy-flip-top-tool-cart-plans.html',
    difficulty: 'Intermediate',
    time: '1 Weekend',
    budget: '$140 – $230',
    dimensions: '28" W × 24" D × 34" H',
    image: 'images/diy-flip-top-tool-cart.jpg',
    pinImage: 'images/diy-flip-top-tool-cart.jpg',
    excerpt: 'Mobile 28" × 24" × 34" flip-top woodworking cart housing both a thickness planer and belt/disc sander, with gas struts, 2 drawers, side shelves, and 4 locking casters.',
    keywords: 'flip top tool cart plans, planer sander stand, two tools in one cart, mobile woodworking station, teds woodworking 16000 plans',
    materials: [
      '¾" Plywood (Top Panels: 2× 28"×24", Sides: 2× 34"×24", Back: 31½"×24", Bottom: 28"×24", Drawer Boxes & 20"×9" Side Shelves)',
      '1×2 Lumber Support Cleats (4 pcs – 24" × 1½")',
      'Heavy-Duty Hinges (2–3), Gas Struts (2), Drawer Slides (2 Sets), 4 Locking Casters & Wood Screws/Glue'
    ],
    tools: [
      'Circular saw or table saw',
      'Cordless drill / driver',
      'Clamps, measuring tape & spirit level'
    ],
    steps: [
      'Cut all ¾" plywood parts per the 10-part cut list and assemble the main cart frame.',
      'Add side shelves, drawer support cleats, two front drawers with slides, and the hinged flip-top with gas struts.',
      'Sand, finish, install four locking casters, and mount your planer and sander!'
    ]
  },
  {
    id: 'diy-shoe-storage-bench-plans',
    title: 'DIY Shoe Storage Bench Plans | Entryway Shoe Organizer with Built-In Seating – Before & After Makeover',
    category: '16,000 Woodworking Plan',
    categorySlug: 'diy-shoe-storage-bench-plans.html',
    difficulty: 'Intermediate',
    time: '1 Weekend',
    budget: '$65 – $120',
    dimensions: '48" W × 18" H × 14" D',
    image: 'images/diy-shoe-storage-bench.jpg',
    pinImage: 'images/diy-shoe-storage-bench.jpg',
    excerpt: 'Entryway 48" × 18" × 14" shoe storage bench featuring 8 shoe cubbies, comfortable 2–3" cushioned seat, farmhouse X-brace sides, 6-part plywood cut list, and 6 steps.',
    keywords: 'shoe storage bench plans, entryway shoe organizer, built in seating bench, farmhouse bench makeover, teds woodworking 16000 plans',
    materials: [
      '¾" Plywood (Top & Bottom: 2× 48"×14", Sides: 2× 18"×14", Vertical Dividers: 3× 16.5"×14", Middle Shelf: 45"×14", Optional Back: 48"×16.5")',
      'Seat Cushion (48" × 14" × 2–3" foam with washable cover)',
      'Wood Screws (1¼"–1¾") & Wood Glue'
    ],
    tools: [
      'Circular saw',
      'Cordless drill / driver',
      'Sander, measuring tape & square'
    ],
    steps: [
      'Cut all ¾" plywood parts per the cut list and assemble bottom and side panels.',
      'Install three vertical dividers, middle shelf, optional back, and stained top panel.',
      'Sand smooth, finish or paint, add the 2–3" foam seat cushion, and organize your entryway!'
    ]
  }

];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initLiveSearch();
  initMobileDrawer();
  initPinterestTriggers();
  initNewsletterForm();
  initBlueprintModal();
});

/**
 * 1. BLUEPRINT & SPECIFICATION MODAL
 */
function initBlueprintModal() {
  const modal = document.getElementById('blueprintModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.blueprint-close-btn');

  function openBlueprint(projectId) {
    const project = ALPHA_PROJECTS_DATA.find(p => p.id === projectId);
    if (!project) return;

    modal.querySelector('#bpImage').src = project.image;
    modal.querySelector('#bpImage').alt = project.title;
    modal.querySelector('#bpTitle').textContent = project.title;
    modal.querySelector('#bpCategory').textContent = project.category;
    modal.querySelector('#bpDifficulty').textContent = project.difficulty;
    modal.querySelector('#bpTime').textContent = project.time;
    modal.querySelector('#bpBudget').textContent = project.budget;
    modal.querySelector('#bpDimensions').textContent = project.dimensions;

    // Materials list
    const matList = modal.querySelector('#bpMaterials');
    matList.innerHTML = project.materials.map(m => `<li>${escapeHtml(m)}</li>`).join('');

    // Tools list
    const toolList = modal.querySelector('#bpTools');
    toolList.innerHTML = project.tools.map(t => `<li>${escapeHtml(t)}</li>`).join('');

    // Steps list
    const stepList = modal.querySelector('#bpSteps');
    stepList.innerHTML = project.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('');

    // Pin share button setup
    const pinBtn = modal.querySelector('#bpPinBtn');
    if (pinBtn) {
      pinBtn.onclick = (e) => {
        e.preventDefault();
        const shareUrl = encodeURIComponent(window.location.origin + '/' + project.categorySlug);
        const shareImg = encodeURIComponent(project.pinImage || project.image);
        const shareDesc = encodeURIComponent(`${project.title} - Free Woodworking Blueprint & Cut List. Build time: ${project.time}. Budget: ${project.budget}. Save this pin for your next workshop build!`);
        window.open(`https://www.pinterest.com/pin/create/button/?url=${shareUrl}&media=${shareImg}&description=${shareDesc}`, '_blank', 'width=750,height=600');
      };
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeBlueprint() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Attach triggers
  document.querySelectorAll('[data-open-blueprint]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pid = btn.getAttribute('data-open-blueprint');
      openBlueprint(pid);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeBlueprint);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBlueprint();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeBlueprint();
    }
  });

  // Export globally for search results click
  window.openBlueprintFromId = openBlueprint;
}

/**
 * 2. LIVE SEARCH SYSTEM & MODAL
 */
function initLiveSearch() {
  const triggerBtns = document.querySelectorAll('.btn-search-trigger, [data-trigger="search"]');
  const modal = document.getElementById('searchModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.search-close-btn');
  const input = modal.querySelector('.search-input-field');
  const resultsContainer = modal.querySelector('.search-results-list');

  function openSearch() {
    modal.classList.add('active');
    setTimeout(() => input && input.focus(), 50);
    renderSearchResults('');
  }

  function closeSearch() {
    modal.classList.remove('active');
    if (input) input.value = '';
  }

  triggerBtns.forEach(btn => btn.addEventListener('click', openSearch));
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      modal.classList.contains('active') ? closeSearch() : openSearch();
    }
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeSearch();
    }
  });

  if (input) {
    input.addEventListener('input', (e) => {
      renderSearchResults(e.target.value.trim().toLowerCase());
    });
  }

  function renderSearchResults(query) {
    if (!resultsContainer) return;
    
    let filtered = ALPHA_PROJECTS_DATA;
    if (query) {
      filtered = ALPHA_PROJECTS_DATA.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.keywords.toLowerCase().includes(query)
      );
    }

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `
        <div style="padding: 2rem; text-align: center; color: #78716c;">
          <p style="font-size: 1.1rem; margin-bottom: 0.25rem;">No woodworking projects found for "<strong>${escapeHtml(query)}</strong>"</p>
          <span style="font-size: 0.85rem;">Try searching for "planter", "bench", "table", "shoe rack", or "workbench".</span>
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = filtered.map(post => `
      <div class="search-result-item" style="cursor: pointer;" onclick="document.getElementById('searchModal').classList.remove('active'); if (window.openBlueprintFromId) { window.openBlueprintFromId('${post.id}'); } else { window.location.href = '${post.categorySlug}'; }">
        <div class="search-result-info">
          <h4>${escapeHtml(post.title)}</h4>
          <p>${escapeHtml(post.time)} â€¢ Est. ${escapeHtml(post.budget)} â€¢ ${escapeHtml(post.difficulty)}</p>
        </div>
        <span class="search-result-tag">${escapeHtml(post.category)}</span>
      </div>
    `).join('');
  }
}

/**
 * 3. MOBILE NAVIGATION DRAWER
 */
function initMobileDrawer() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const drawer = document.getElementById('mobileNavDrawer');
  const overlay = document.getElementById('mobileDrawerOverlay');
  const closeBtn = document.querySelector('.mobile-drawer-close');

  if (!menuBtn || !drawer || !overlay) return;

  function toggleMenu(open) {
    drawer.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuBtn.addEventListener('click', () => toggleMenu(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
  overlay.addEventListener('click', () => toggleMenu(false));
}

/**
 * 4. PINTEREST PIN INTEGRATION
 */
function initPinterestTriggers() {
  document.querySelectorAll('[data-pin-share]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const url = encodeURIComponent(btn.dataset.pinUrl || window.location.href);
      const media = encodeURIComponent(btn.dataset.pinMedia || '');
      const desc = encodeURIComponent(btn.dataset.pinDesc || document.title);
      
      const pinUrl = `https://www.pinterest.com/pin/create/button/?url=${url}&media=${media}&description=${desc}`;
      window.open(pinUrl, 'pinterest_share', 'width=750,height=600,toolbar=0,menubar=0,location=0');
    });
  });
}

/**
 * 5. EMAIL NEWSLETTER FORM
 */
function initNewsletterForm() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : '';

      if (!email || !email.includes('@')) {
        showToast('âš ï¸ Please enter a valid email address.');
        return;
      }

      form.innerHTML = `
        <div style="background: rgba(45, 90, 63, 0.1); border: 1px solid var(--accent-forest); padding: 1rem 1.5rem; border-radius: var(--radius-md); text-align: center; color: var(--accent-forest-dark);">
          <strong style="display: block; font-size: 1.1rem; margin-bottom: 0.25rem;">ðŸªµ Welcome to the Workshop!</strong>
          <p style="margin: 0; font-size: 0.9rem;">Check your inbox shortly for your first set of free cut lists and woodworking blueprints.</p>
        </div>
      `;
      showToast('ðŸŽ‰ Successfully subscribed! Welcome to AlphaWoodworkingPlan.');
    });
  });
}

/**
 * 6. UTILITY: TOAST NOTIFICATIONS
 */
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

function escapeHtml(string) {
  if (!string) return '';
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
