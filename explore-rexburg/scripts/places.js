// places.js
// All the places for the Explore Rexburg site live in this one array.
// Each page uses the "category" property to show only its own places.
//

export const places = [
  // ---------- OUTDOORS ----------
  {
    id: 1,
    miles: 15,
    name: "Menan Butte (R Mountain)",
    category: "outdoors",
    type: "hike",
    level: "moderate",
    season: "spring, summer, fall",
    image: "images/menan-butte.jpg",
    dayUseFee: "Free", feeUrl: "https://www.blm.gov/visit/north-menan-butte-trail",
    alt: "North Menan Butte beyond a green field",
    description: "The trail climbs North Menan Butte, an extinct tuff cone. The 3.1-mile route goes around the rim and back down."
  },
  {
    id: 2,
    miles: 18,
    name: "Webster Dam",
    category: "outdoors",
    type: "hike",
    level: "moderate",
    season: "summer, fall",
    image: "images/webster-dam.jpg",
    dayUseFee: "Free",
    alt: "Stone dam and footbridge at Webster Dam",
    description: "A moderate trail leads to a man-made dam and waterfall. The round trip is about 2.5 miles."
  },
  {
    id: 3,
    miles: 8,
    name: "Beaver Dick Park",
    category: "outdoors",
    type: "park",
    level: "easy",
    season: "summer",
    image: "images/beaver-dick-park.jpg",
    access: "Seasonal access", dayUseFee: "Free (camping and shelters extra)", feeUrl: "https://www.madisoncountyid.gov/departments/parks___recreation/park_fees/index.php",
    alt: "Entrance sign at Beaver Dick Park",
    description: "A park and campground west of Rexburg on Highway 33."
  },
  {
    id: 4,
    miles: 25,
    name: "St. Anthony Sand Dunes",
    category: "outdoors",
    type: "park",
    level: "moderate",
    season: "summer, fall",
    image: "images/st-anthony-dunes.jpg",
    access: "Seasonal closures", dayUseFee: "Egin Lakes: $10/vehicle/day", feeUrl: "https://www.blm.gov/visit/egin-lakes-campgroundday-use-area", otherAccessUrl: "https://www.blm.gov/visit/st-anthony-sand-dunes",
    alt: "An off-road vehicle on the St. Anthony Sand Dunes",
    description: "Big sand dunes north of Rexburg. People go there to hike, ride, and camp."
  },
  {
    id: 5,
    miles: 90,
    name: "Yellowstone National Park",
    category: "outdoors",
    type: "day trip",
    level: "easy",
    season: "summer, fall",
    image: "images/yellowstone.jpg",
    access: "Entrance pass required", feeLabel: "Entrance pass", dayUseFee: "$20–$35 standard; non-U.S. fees may apply", feeUrl: "https://www.nps.gov/yell/planyourvisit/fees.htm",
    alt: "Visitors watch Old Faithful erupt in Yellowstone",
    description: "About an hour and a half from Rexburg. Plan a full day."
  },

  // ---------- THINGS TO DO ----------
  {
    id: 6,
    miles: 1,
    name: "Museum of Rexburg",
    category: "activities",
    type: "museum",
    level: "$4 adult", priceDetail: "$4 adult<br>$2 ages 4–17<br>under 3 free<br>group rates available", officialUrl: "https://www.rexburg.org/o/arts/page/museum-of-rexburg/",
    season: "all year",
    image: "images/rexburg-city-hall.jpg",
    alt: "Rexburg City Hall, current location of the Museum of Rexburg and Teton Flood Exhibit",
    description: "Local history artifacts and an exhibit about the 1976 Teton Dam flood. Currently at City Hall during Tabernacle renovations. Photo: Rexburg Online."
  },
  {
    id: 7,
    miles: 1,
    name: "BYU-Idaho Apple Orchard",
    category: "activities",
    type: "campus",
    level: "check picking price", priceDetail: "Picking price: check BYU-Idaho; weigh and pay at the Apple Shed", officialUrl: "https://www.byui.edu/agriculture-and-food-science/plant-sciences/our-orchard",
    season: "fall",
    image: "images/byui-apple-orchard.jpeg",
    alt: "Apple trees at the BYU-Idaho orchard",
    description: "An orchard behind the Ricks Building. Check current picking information before visiting. Photo: BYU-Idaho."
    },
  {
    id: 8,
    miles: 1,
    name: "Hart Auditorium",
    category: "activities",
    type: "campus",
    level: "varies by event", priceDetail: "Ticket prices vary by event; see BYU-Idaho for tickets", officialUrl: "https://www.byui.edu/live/venue/hart-auditorium",
    season: "all year",
    image: "images/hart-auditorium-byui.jpeg",
    alt: "Hart Auditorium floor and seating",
    description: "A large campus venue for concerts and events. Photo: BYU-Idaho."
    },
  {
    id: 9,
    miles: 30,
    name: "Tautphaus Park Zoo",
    category: "activities",
    type: "day trip",
    level: "check current rates", priceDetail: "2026 rates (through Oct 31):<br>$12.50 ages 13–61<br>$11 ages 62+<br>$9.50 ages 3–12<br>$0.50 ages 2 and under.<br>Check current rates.", seasonDetail: "Closed for the season; reopens April 2027", officialUrl: "https://www.idahofallsidaho.gov/758/Hours-Prices",
    season: "spring, summer",
    image: "images/idaho-falls-zoo.jpg",
    alt: "Entrance to Tautphaus Park Zoo in Idaho Falls",
    description: "A zoo in Idaho Falls. It makes an easy afternoon trip."
  },
  {
    id: 10,
    miles: 115,
    name: "Lava Hot Springs",
    category: "activities",
    type: "day trip",
    level: "$8–$12 adult", priceDetail: "Hot pools one-time entry (checked Dec 2026):<br>ages 12–59 $8 Mon–Thu / $12 Fri–Sun and holidays<br>ages 3–11 and 60+ $7.50 / $10<br>ages 2 and under $3.<br>Card fee 3%.", officialUrl: "https://lavahotsprings.com/hotpools/",
    season: "all year",
    image: "images/lava-hot-springs.jpg",
    alt: "Steam rising from a pool at Lava Hot Springs",
    description: "A small town known for its hot springs pools."
  },

  // Food: names and addresses from the Rexburg Chamber dining directory
  { id: 11, name: "Baker's Dozen", category: "food", type: "dessert", level: "sample under $5", season: "check hours", miles: 1, image: "images/bakers-dozen-logo.jpeg", alt: "Baker's Dozen Rexburg logo", description: "Desserts at 16 S Center St, Rexburg. Sample: glazed cinnamon twist $1.80 (menu checked Dec 2026; prices may change). Logo: Baker's Dozen Rexburg (Facebook)." },
  { id: 12, name: "Blister's BBQ", category: "food", type: "American", level: "sample $5-$10", season: "check hours", miles: 1, image: "images/blisters-bbq.png", alt: "Blister's Barbecue logo", description: "Logo: Blisters BBQ (Instagram). Barbecue at 26 E Main St, Rexburg. Sample: Sweet Pork sandwich from $9.49 (menu checked Dec 2026; prices may change)." },
  { id: 13, name: "BYU-Idaho Crossroads", category: "food", type: "food court", level: "check menu", season: "check hours", miles: 1, image: "images/manwaring.jpg", alt: "Exterior of the Hyrum Manwaring Center at BYU-Idaho", description: "Campus food court at 101 E Viking Dr, MC 232." },
  { id: 14, name: "Cookie Cottage", category: "food", type: "dessert", level: "sample under $5", season: "check hours", miles: 2, image: "images/cookie-cottage-logo.avif", alt: "Cookie Cottage logo", description: "Desserts at 1130 University Blvd, Rexburg. Sample: Cake Batter cookie $3.50 (Uber Eats menu checked Dec 2026; prices and flavors may change). Logo: DoorDash." },
  { id: 15, name: "Creamy Daze", category: "food", type: "dessert", level: "check menu", season: "check hours", miles: 1, image: "images/creamy-daze-logo.png", alt: "Creamy Daze logo", description: "Desserts at 175 W 2nd S, Rexburg. Logo: Creamy Daze." },
  { id: 16, name: "Crispy Cones", category: "food", type: "dessert", level: "check menu", season: "check hours", miles: 1, image: "images/crispy-cones-rexburg-storefront.webp", alt: "Crispy Cones Rexburg storefront", description: "Desserts at 163 W Main St, Suite 102, Rexburg. Photo: Crispy Cones." },
  { id: 17, name: "Curry Pizza", category: "food", type: "Indian", level: "sample $10-$15", season: "check hours", miles: 2, image: "images/curry-pizza-logo.png", alt: "Curry Pizza logo", description: "Indian food at 505 N 2nd E, Suite 201, Rexburg. Sample: Craft Your Own Indian Plate $13.95 (menu checked Dec 2026; prices may change). Logo: Curry Pizza." },
  { id: 18, name: "Fresco Kitchen & Grill", category: "food", type: "American", level: "check menu", season: "check hours", miles: 2, image: "images/fresco-exterior.webp", alt: "Fresco Kitchen & Grill exterior", description: "American food at 1181 S Yellowstone Hwy, Rexburg. Photo: Fresco Kitchen & Grill." },
  { id: 19, name: "June's Place", category: "food", type: "drinks", level: "check menu", season: "check hours", miles: 1, image: "images/junes-place-logo.jpeg", alt: "June's Place logo", description: "Drinks at 36 E Main St, Rexburg. Logo: Rexburg Online." },
  { id: 20, name: "Kainoa's", category: "food", type: "Hawaiian", level: "check menu", season: "check hours", miles: 1, image: "images/kainoas-logo.jpeg", alt: "Kainoa's logo", description: "Hawaiian food at 115 S 2nd W, Rexburg. Logo: Kainoa's." },
    // Local parks and attractions: City of Rexburg Parks and Recreation
  { id: 21, dayUseFee: "Free", feeUrl: "https://www.rexburg.org/o/parksrecreation/page/nature-park", name: "Nature Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/nature-park-dennis-k.jpg", alt: "Pond and grassy bank at Nature Park", description: "A Rexburg park with walking paths, ponds, pickleball courts and a frisbee golf course." },
  { id: 22, dayUseFee: "Free", feeUrl: "https://www.rexburg.org/o/parksrecreation/page/porter-park", name: "Porter Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 1, image: "images/porter-park-lawn.jpg", alt: "Lawn and trees at Porter Park", description: "A central Rexburg park with walking paths, picnic shelters, a playground and the Idaho Centennial Carousel. Carousel rides cost extra." },
  { id: 23, dayUseFee: "Free", feeUrl: "https://www.rexburg.org/o/parksrecreation/page/eagle-park/", name: "Eagle Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/eagle-park-lawn.jpg", alt: "Lawn and trees at Eagle Park", description: "An in-city campground along the Teton River. Check current camping fees before visiting." },
    { id: 24, dayUseFee: "Free", feeUrl: "https://www.rexburg.org/o/parksrecreation/page/evergreen-park", name: "Evergreen Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/evergreen-park.jpg", alt: "Snow-covered playground and shelter at Evergreen Park", description: "At Main Street and Pioneer Road, this park has sports fields, a playground and a shelter." },
  { id: 25, dayUseFee: "Free", feeUrl: "https://www.rexburg.org/o/parksrecreation/page/riverside-park", name: "Riverside Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/riverside-park-eclipse.jpg", alt: "People watch the 2017 solar eclipse at Riverside Park", description: "Photo shows visitors watching the 2017 solar eclipse at Riverside Park. Part of Rexburg's Teton River Corridor with walking trails, playing fields and a BMX track." },
  { id: 26, name: "Idaho Centennial Carousel", category: "activities", type: "carousel", level: "$2 per ride", season: "summer", priceDetail: "$2 per ride; non-riders free (2026)", seasonDetail: "Summer (2026: May 25–September 7; hours vary)", officialUrl: "https://www.rexburg.org/o/parksrecreation/page/idaho-centennial-carousel", miles: 1, image: "images/idaho-centennial-carousel.jpeg", alt: "Idaho Centennial Carousel in Porter Park", description: "A carousel in Porter Park. Check its hours and prices before visiting. Photo: BYU-Idaho Radio." },
    { id: 27, name: "Rexburg Rapids", category: "activities", type: "water park", level: "$8–$10 (ages 3–59)", season: "summer", priceDetail: "Ages 3–59: $8 in-county, $10 out-of-county<br>ages 0–2 free<br>ages 60+, veterans, armed services and non-swimming spectators $5", seasonDetail: "Summer (2026: June 6–August 29)", officialUrl: "https://www.rexburg.org/o/rapids/page/hours-admission", seasonUrl: "https://www.rexburg.org/o/rapids", miles: 2, image: "images/nature-park-aerial.jpg", alt: "Aerial view of Rexburg Rapids and surrounding parkland", description: "A water park in Riverside Park. Check current operating hours and admission before visiting." },
  { id: 28, name: "Nature Park Disc Golf", category: "activities", type: "disc golf", level: "free", priceDetail: "Free", officialUrl: "https://www.rexburg.org/o/parksrecreation/page/nature-park", season: "check conditions", miles: 2, image: "images/nature-park-disc-golf.jpeg", alt: "Nature Park Disc Golf course sign", description: "A frisbee golf course at Nature Park in Rexburg. Photo: In the crosswalk." },
  { id: 29, name: "Nature Park Skate Park", category: "activities", type: "skate park", level: "free", priceDetail: "Free", officialUrl: "https://www.rexburg.org/o/parksrecreation/page/nature-park", season: "check conditions", miles: 2, image: "images/nature-park-skate-park.jpeg", alt: "Claire Boyle Skate Park at Nature Park", description: "A skate park at Nature Park in Rexburg. Photo: RexburgFun." },
  { id: 30, name: "Porter Park Splash Park", category: "activities", type: "splash park", level: "free", season: "summer", priceDetail: "Free", seasonDetail: "Memorial Day–Labor Day; daily 10 a.m.–9 p.m.", officialUrl: "https://www.rexburg.org/o/parksrecreation/page/porter-park", miles: 1, image: "images/porter-park-splash-park.jpeg", alt: "Splash play structure at Porter Park", description: "A splash park at Porter Park. Check current hours before visiting. Photo: Rexburg Online." },
  { id: 31, name: "Karie Anne's", category: "food", type: "dessert", level: "check menu", season: "seasonal", miles: 1, image: "images/karie-annes-logo.png", alt: "Karie Anne's logo", description: "Italian ice and custard at 32 S 2nd E, Rexburg. Seasonal; check current dates and hours. Logo: Karie Anne's." },
];