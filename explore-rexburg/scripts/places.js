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
    image: "images/waterfall.jpg",
    alt: "Water flowing over mossy rocks into a river",
    description: "Illustrative photo, not Webster Dam. A moderate trail leads to a man-made dam and waterfall. The round trip is about 2.5 miles."
  },
  {
    id: 3,
    miles: 8,
    name: "Beaver Dick Park",
    category: "outdoors",
    type: "park",
    level: "easy",
    season: "summer",
    image: "images/beaver-dick.jpg",
    alt: "Historic portrait of Richard Beaver Dick Leigh",
    description: "A park and campground west of Rexburg on Highway 33. Photo: its namesake, Richard 'Beaver Dick' Leigh."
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
    alt: "Visitors watch Old Faithful erupt in Yellowstone",
    description: "About an hour and a half from Rexburg. Plan a full day."
  },

  // ---------- THINGS TO DO ----------
  {
    id: 6,
    miles: 1,
    name: "Teton Flood Museum",
    category: "activities",
    type: "museum",
    level: "easy",
    season: "all year",
    image: "images/teton-dam.jpg",
    alt: "Water pouring through the Teton Dam breach in 1976",
    description: "A museum about the 1976 Teton Dam flood and local history. Photo shows the dam failure in 1976."
  },
  {
    id: 7,
    miles: 1,
    name: "BYU-Idaho Apple Orchard",
    category: "activities",
    type: "campus",
    level: "easy",
    season: "fall",
    image: "images/apple-orchard.jpg",
    alt: "Apple trees in an orchard with mountains in the distance",
    description: "An orchard behind the Ricks Building. Check current picking information before visiting. Photo is illustrative, not the campus orchard."
  },
  {
    id: 8,
    miles: 1,
    name: "Hart Auditorium",
    category: "activities",
    type: "campus",
    level: "easy",
    season: "all year",
    image: "images/auditorium.jpg",
    alt: "Empty auditorium with rows of seats and balconies",
    description: "A large campus venue for concerts and events. Photo is illustrative, not Hart Auditorium."
  },
  {
    id: 9,
    miles: 30,
    name: "Tautphaus Park Zoo",
    category: "activities",
    type: "day trip",
    level: "easy",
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
    level: "easy",
    season: "all year",
    image: "images/lava-hot-springs.jpg",
    alt: "Steam rising from a pool at Lava Hot Springs",
    description: "A small town known for its hot springs pools."
  },

  // Food: names and addresses from the Rexburg Chamber dining directory
  { id: 11, name: "Baker's Dozen", category: "food", type: "dessert", level: "check menu", season: "check hours", miles: 1, image: "images/donuts.jpg", alt: "Colorful sprinkled donuts on a white background", description: "Desserts at 16 S Center St, Rexburg. Photo is illustrative." },
  { id: 12, name: "Blister's BBQ", category: "food", type: "American", level: "check menu", season: "check hours", miles: 1, image: "images/barbecue.jpg", alt: "Barbecue plate with rice and corn", description: "Illustrative photo, not from this restaurant. Barbecue at 26 E Main St, Rexburg." },
  { id: 13, name: "BYU-Idaho Crossroads", category: "food", type: "food court", level: "check menu", season: "check hours", miles: 1, image: "images/manwaring.jpg", alt: "Exterior of the Hyrum Manwaring Center at BYU-Idaho", description: "Campus food court at 101 E Viking Dr, MC 232." },
  { id: 14, name: "Cookie Cottage", category: "food", type: "dessert", level: "check menu", season: "check menu", miles: 2, image: "images/cookies.jpg", alt: "Chocolate chip cookies", description: "Desserts at 1130 University Blvd, Rexburg. Photo is illustrative." },
    { id: 15, name: "Creamy Daze", category: "food", type: "dessert", level: "check menu", season: "check hours", miles: 1, image: "images/ice-cream.jpg", alt: "Hand holding a three-scoop ice cream cone", description: "Illustrative photo, not from this venue. Desserts at 175 W 2nd S, Rexburg." },
  { id: 16, name: "Crispy Cones", category: "food", type: "dessert", level: "check menu", season: "check hours", miles: 1, image: "images/ice-cream.jpg", alt: "Hand holding a three-scoop ice cream cone", description: "Illustrative photo, not from this venue. Desserts at 163 W Main St, Suite 102, Rexburg." },
  { id: 17, name: "Curry Pizza", category: "food", type: "Indian", level: "check menu", season: "check hours", miles: 2, image: "images/indian-food.jpg", alt: "Assorted Indian dishes with rice and a pizza slice", description: "Illustrative photo, not from this restaurant. Indian food at 505 N 2nd E, Suite 201, Rexburg." },
  { id: 18, name: "Fresco Kitchen & Grill", category: "food", type: "American", level: "check menu", season: "check hours", miles: 2, image: "images/barbecue.jpg", alt: "Barbecue plate with rice and corn", description: "Illustrative photo, not from this restaurant. American food at 1181 S Yellowstone Hwy, Rexburg." },
  { id: 19, name: "June's Place", category: "food", type: "drinks", level: "check menu", season: "check hours", miles: 1, image: "images/soda.jpg", alt: "Cola being poured over ice in a glass", description: "Illustrative photo, not from this venue. Drinks at 36 E Main St, Rexburg." },
  { id: 20, name: "Kainoa's", category: "food", type: "Hawaiian", level: "check menu", season: "check hours", miles: 1, image: "images/rice-bowl-small.jpg", alt: "Rice bowl with chicken, corn, cucumber and avocado", description: "Illustrative photo, not from this restaurant. Hawaiian food at 115 S 2nd W, Rexburg." },
  // Local parks and attractions: City of Rexburg Parks and Recreation
  { id: 21, name: "Nature Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/park-stock.jpg", alt: "Aerial view of a park with playground and courts", description: "Illustrative photo; not this park. A Rexburg park with walking paths, ponds, pickleball courts and a frisbee golf course." },
  { id: 22, name: "Porter Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 1, image: "images/park-stock.jpg", alt: "Aerial view of a park with playground and courts", description: "Illustrative photo; not this park. A central Rexburg park with walking paths, picnic shelters, a playground and the Idaho Centennial Carousel." },
  { id: 23, name: "Eagle Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/teton-river.jpg", alt: "Teton River in Driggs, Idaho", description: "An in-city campground along the Teton River. Check current camping fees before visiting. Photo shows the river in Driggs, not the park." },
    { id: 24, name: "Evergreen Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/park-stock.jpg", alt: "Aerial view of a park with playground and courts", description: "Illustrative photo; not this park. At Main Street and Pioneer Road, this park has sports fields, a playground and a shelter." },
  { id: 25, name: "Riverside Park", category: "outdoors", type: "park", level: "check access", season: "check conditions", miles: 2, image: "images/teton-river.jpg", alt: "Teton River in Driggs, Idaho", description: "Photo shows the river in Driggs, not the park. Part of Rexburg's Teton River Corridor with walking trails, playing fields and a BMX track." },
  { id: 26, name: "Idaho Centennial Carousel", category: "activities", type: "carousel", level: "check prices", season: "check hours", miles: 1, image: "images/carousel-small.jpg", alt: "Decorated white horse on a carousel", description: "Illustrative photo, not this carousel. A carousel in Porter Park. Check its hours and prices before visiting." },
  { id: 27, name: "Rexburg Rapids", category: "activities", type: "water park", level: "check prices", season: "check hours", miles: 2, image: "images/water-play.jpg", alt: "Water play structure and slides in a pool", description: "Illustrative photo, not this venue. A water park in Riverside Park. Check current operating hours and admission before visiting." },
  { id: 28, name: "Nature Park Disc Golf", category: "activities", type: "disc golf", level: "check access", season: "check conditions", miles: 2, image: "images/disc-golf.jpg", alt: "Disc golf basket on a grassy slope", description: "Illustrative photo, not this course. A frisbee golf course at Nature Park in Rexburg." },
  { id: 29, name: "Nature Park Skate Park", category: "activities", type: "skate park", level: "check access", season: "check conditions", miles: 2, image: "images/skate-park.jpg", alt: "Curved concrete skatepark bowl", description: "Illustrative photo, not this park. A skate park at Nature Park in Rexburg." },
  { id: 30, name: "Porter Park Splash Park", category: "activities", type: "splash park", level: "check access", season: "check hours", miles: 1, image: "images/water-play.jpg", alt: "Water play structure and slides in a pool", description: "Illustrative photo, not this venue. A splash park at Porter Park. Check current hours before visiting." },
];