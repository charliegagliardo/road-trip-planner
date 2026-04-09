import { useState, useCallback } from "react";

const GOOGLE_MAPS_API_KEY = ""; // Will use embed without key for display

// Major US cities and National Parks with coords
const CITIES = [
  // --- CITIES ---
  { name: "New York, NY", lat: 40.7128, lng: -74.006, type: "city" },
  { name: "Los Angeles, CA", lat: 34.0522, lng: -118.2437, type: "city" },
  { name: "Chicago, IL", lat: 41.8781, lng: -87.6298, type: "city" },
  { name: "Houston, TX", lat: 29.7604, lng: -95.3698, type: "city" },
  { name: "Phoenix, AZ", lat: 33.4484, lng: -112.074, type: "city" },
  { name: "Philadelphia, PA", lat: 39.9526, lng: -75.1652, type: "city" },
  { name: "San Antonio, TX", lat: 29.4241, lng: -98.4936, type: "city" },
  { name: "San Diego, CA", lat: 32.7157, lng: -117.1611, type: "city" },
  { name: "Dallas, TX", lat: 32.7767, lng: -96.797, type: "city" },
  { name: "San Jose, CA", lat: 37.3382, lng: -121.8863, type: "city" },
  { name: "Austin, TX", lat: 30.2672, lng: -97.7431, type: "city" },
  { name: "Jacksonville, FL", lat: 30.3322, lng: -81.6557, type: "city" },
  { name: "Fort Worth, TX", lat: 32.7555, lng: -97.3308, type: "city" },
  { name: "Columbus, OH", lat: 39.9612, lng: -82.9988, type: "city" },
  { name: "Charlotte, NC", lat: 35.2271, lng: -80.8431, type: "city" },
  { name: "Indianapolis, IN", lat: 39.7684, lng: -86.1581, type: "city" },
  { name: "San Francisco, CA", lat: 37.7749, lng: -122.4194, type: "city" },
  { name: "Seattle, WA", lat: 47.6062, lng: -122.3321, type: "city" },
  { name: "Denver, CO", lat: 39.7392, lng: -104.9903, type: "city" },
  { name: "Nashville, TN", lat: 36.1627, lng: -86.7816, type: "city" },
  { name: "Oklahoma City, OK", lat: 35.4676, lng: -97.5164, type: "city" },
  { name: "El Paso, TX", lat: 31.7619, lng: -106.485, type: "city" },
  { name: "Las Vegas, NV", lat: 36.1699, lng: -115.1398, type: "city" },
  { name: "Memphis, TN", lat: 35.1495, lng: -90.049, type: "city" },
  { name: "Louisville, KY", lat: 38.2527, lng: -85.7585, type: "city" },
  { name: "Baltimore, MD", lat: 39.2904, lng: -76.6122, type: "city" },
  { name: "Milwaukee, WI", lat: 43.0389, lng: -87.9065, type: "city" },
  { name: "Albuquerque, NM", lat: 35.0844, lng: -106.6504, type: "city" },
  { name: "Tucson, AZ", lat: 32.2226, lng: -110.9747, type: "city" },
  { name: "Fresno, CA", lat: 36.7378, lng: -119.7871, type: "city" },
  { name: "Sacramento, CA", lat: 38.5816, lng: -121.4944, type: "city" },
  { name: "Kansas City, MO", lat: 39.0997, lng: -94.5786, type: "city" },
  { name: "Mesa, AZ", lat: 33.4152, lng: -111.8315, type: "city" },
  { name: "Atlanta, GA", lat: 33.749, lng: -84.388, type: "city" },
  { name: "Omaha, NE", lat: 41.2565, lng: -95.9345, type: "city" },
  { name: "Colorado Springs, CO", lat: 38.8339, lng: -104.8214, type: "city" },
  { name: "Raleigh, NC", lat: 35.7796, lng: -78.6382, type: "city" },
  { name: "Miami, FL", lat: 25.7617, lng: -80.1918, type: "city" },
  { name: "Minneapolis, MN", lat: 44.9778, lng: -93.265, type: "city" },
  { name: "New Orleans, LA", lat: 29.9511, lng: -90.0715, type: "city" },
  { name: "Portland, OR", lat: 45.5051, lng: -122.675, type: "city" },
  { name: "St. Louis, MO", lat: 38.627, lng: -90.1994, type: "city" },
  { name: "Salt Lake City, UT", lat: 40.7608, lng: -111.891, type: "city" },
  { name: "Boise, ID", lat: 43.615, lng: -116.2023, type: "city" },
  { name: "Billings, MT", lat: 45.7833, lng: -108.5007, type: "city" },
  { name: "Fargo, ND", lat: 46.8772, lng: -96.7898, type: "city" },
  { name: "Sioux Falls, SD", lat: 43.5446, lng: -96.7311, type: "city" },
  { name: "Rapid City, SD", lat: 44.0805, lng: -103.231, type: "city" },
  { name: "Flagstaff, AZ", lat: 35.1983, lng: -111.6513, type: "city" },
  { name: "Santa Fe, NM", lat: 35.687, lng: -105.9378, type: "city" },

  // --- SMALLER & REGIONAL CITIES ---
  { name: "Rochester, NY", lat: 43.1566, lng: -77.6088, type: "city" },
  { name: "Knoxville, TN", lat: 35.9606, lng: -83.9207, type: "city" },
  { name: "Cincinnati, OH", lat: 39.1031, lng: -84.512, type: "city" },
  { name: "Buffalo, NY", lat: 42.8864, lng: -78.8784, type: "city" },
  { name: "Albany, NY", lat: 42.6526, lng: -73.7562, type: "city" },
  { name: "Providence, RI", lat: 41.824, lng: -71.4128, type: "city" },
  { name: "Hartford, CT", lat: 41.7658, lng: -72.6851, type: "city" },
  { name: "Burlington, VT", lat: 44.4759, lng: -73.2121, type: "city" },
  { name: "Portsmouth, NH", lat: 43.0718, lng: -70.7626, type: "city" },
  { name: "Portland, ME", lat: 43.6591, lng: -70.2568, type: "city" },
  { name: "Savannah, GA", lat: 32.0835, lng: -81.0998, type: "city" },
  { name: "Asheville, NC", lat: 35.5951, lng: -82.5515, type: "city" },
  { name: "Chattanooga, TN", lat: 35.0456, lng: -85.3097, type: "city" },
  { name: "Huntsville, AL", lat: 34.7304, lng: -86.5861, type: "city" },
  { name: "Birmingham, AL", lat: 33.5186, lng: -86.8104, type: "city" },
  { name: "Jackson, MS", lat: 32.2988, lng: -90.1848, type: "city" },
  { name: "Little Rock, AR", lat: 34.7465, lng: -92.2896, type: "city" },
  { name: "Tulsa, OK", lat: 36.154, lng: -95.9928, type: "city" },
  { name: "Wichita, KS", lat: 37.6872, lng: -97.3301, type: "city" },
  { name: "Des Moines, IA", lat: 41.5868, lng: -93.625, type: "city" },
  { name: "Madison, WI", lat: 43.0731, lng: -89.4012, type: "city" },
  { name: "Green Bay, WI", lat: 44.5133, lng: -88.0133, type: "city" },
  { name: "Duluth, MN", lat: 46.7867, lng: -92.1005, type: "city" },
  { name: "Lincoln, NE", lat: 40.8136, lng: -96.7026, type: "city" },
  { name: "Cheyenne, WY", lat: 41.14, lng: -104.8202, type: "city" },
  { name: "Casper, WY", lat: 42.866, lng: -106.3131, type: "city" },
  { name: "Missoula, MT", lat: 46.8721, lng: -113.994, type: "city" },
  { name: "Spokane, WA", lat: 47.6588, lng: -117.426, type: "city" },
  { name: "Eugene, OR", lat: 44.0521, lng: -123.0868, type: "city" },
  { name: "Bend, OR", lat: 44.0582, lng: -121.3153, type: "city" },
  { name: "Reno, NV", lat: 39.5296, lng: -119.8138, type: "city" },
  { name: "Santa Barbara, CA", lat: 34.4208, lng: -119.6982, type: "city" },
  { name: "Monterey, CA", lat: 36.6002, lng: -121.8947, type: "city" },
  { name: "Palm Springs, CA", lat: 33.8303, lng: -116.5453, type: "city" },
  { name: "Napa, CA", lat: 38.2975, lng: -122.2869, type: "city" },
  { name: "Moab, UT", lat: 38.5733, lng: -109.5498, type: "city" },
  { name: "St. George, UT", lat: 37.1041, lng: -113.5841, type: "city" },
  { name: "Provo, UT", lat: 40.2338, lng: -111.6585, type: "city" },
  { name: "Durango, CO", lat: 37.2753, lng: -107.8801, type: "city" },
  { name: "Amarillo, TX", lat: 35.222, lng: -101.8313, type: "city" },
  { name: "Corpus Christi, TX", lat: 27.8006, lng: -97.3964, type: "city" },
  { name: "Galveston, TX", lat: 29.3013, lng: -94.7977, type: "city" },
  { name: "Lubbock, TX", lat: 33.5779, lng: -101.8552, type: "city" },
  { name: "Sedona, AZ", lat: 34.8697, lng: -111.7609, type: "city" },
  { name: "Taos, NM", lat: 36.4072, lng: -105.5731, type: "city" },
  { name: "Bozeman, MT", lat: 45.677, lng: -111.0429, type: "city" },
  { name: "Jackson, WY", lat: 43.4799, lng: -110.7624, type: "city" },
  { name: "Coeur d'Alene, ID", lat: 47.6777, lng: -116.7805, type: "city" },
  { name: "Traverse City, MI", lat: 44.7631, lng: -85.6206, type: "city" },
  { name: "Lexington, KY", lat: 38.0406, lng: -84.5037, type: "city" },
  { name: "Charlottesville, VA", lat: 38.0293, lng: -78.4767, type: "city" },
  { name: "Virginia Beach, VA", lat: 36.8529, lng: -75.978, type: "city" },
  { name: "Wilmington, NC", lat: 34.2257, lng: -77.9447, type: "city" },
  { name: "Charleston, SC", lat: 32.7765, lng: -79.9311, type: "city" },
  { name: "Myrtle Beach, SC", lat: 33.6891, lng: -78.8867, type: "city" },
  { name: "Orlando, FL", lat: 28.5383, lng: -81.3792, type: "city" },
  { name: "Tampa, FL", lat: 27.9506, lng: -82.4572, type: "city" },
  { name: "Key West, FL", lat: 24.5551, lng: -81.78, type: "city" },
  { name: "Tallahassee, FL", lat: 30.4518, lng: -84.2807, type: "city" },
  { name: "Branson, MO", lat: 36.6437, lng: -93.2185, type: "city" },
  { name: "Galena, IL", lat: 42.4167, lng: -90.429, type: "city" },

  // --- NATIONAL PARKS ---
  { name: "Grand Canyon NP, AZ", lat: 36.1069, lng: -112.1129, type: "park" },
  { name: "Yellowstone NP, WY", lat: 44.428, lng: -110.5885, type: "park" },
  { name: "Yosemite NP, CA", lat: 37.8651, lng: -119.5383, type: "park" },
  { name: "Zion NP, UT", lat: 37.2982, lng: -113.0263, type: "park" },
  { name: "Rocky Mountain NP, CO", lat: 40.3428, lng: -105.6836, type: "park" },
  { name: "Glacier NP, MT", lat: 48.7596, lng: -113.787, type: "park" },
  { name: "Olympic NP, WA", lat: 47.8021, lng: -123.6044, type: "park" },
  { name: "Grand Teton NP, WY", lat: 43.7904, lng: -110.6818, type: "park" },
  { name: "Bryce Canyon NP, UT", lat: 37.5930, lng: -112.1871, type: "park" },
  { name: "Arches NP, UT", lat: 38.7331, lng: -109.5925, type: "park" },
  { name: "Canyonlands NP, UT", lat: 38.2, lng: -109.9, type: "park" },
  { name: "Capitol Reef NP, UT", lat: 38.0877, lng: -111.1478, type: "park" },
  { name: "Badlands NP, SD", lat: 43.8554, lng: -102.3397, type: "park" },
  { name: "Joshua Tree NP, CA", lat: 33.8734, lng: -115.9010, type: "park" },
  { name: "Death Valley NP, CA", lat: 36.5054, lng: -117.0794, type: "park" },
  { name: "Sequoia NP, CA", lat: 36.4864, lng: -118.5658, type: "park" },
  { name: "Kings Canyon NP, CA", lat: 36.8879, lng: -118.5551, type: "park" },
  { name: "Mt. Rainier NP, WA", lat: 46.8523, lng: -121.7603, type: "park" },
  { name: "Crater Lake NP, OR", lat: 42.9446, lng: -122.1090, type: "park" },
  { name: "Redwood NP, CA", lat: 41.2132, lng: -124.0046, type: "park" },
  { name: "Great Smoky Mountains NP, TN", lat: 35.6118, lng: -83.4895, type: "park" },
  { name: "Shenandoah NP, VA", lat: 38.5976, lng: -78.4694, type: "park" },
  { name: "Acadia NP, ME", lat: 44.3386, lng: -68.2733, type: "park" },
  { name: "Everglades NP, FL", lat: 25.2866, lng: -80.8987, type: "park" },
  { name: "Hot Springs NP, AR", lat: 34.5217, lng: -93.0425, type: "park" },
  { name: "Great Sand Dunes NP, CO", lat: 37.7928, lng: -105.5943, type: "park" },
  { name: "Black Canyon of the Gunnison NP, CO", lat: 38.5754, lng: -107.7416, type: "park" },
  { name: "Mesa Verde NP, CO", lat: 37.2309, lng: -108.4618, type: "park" },
  { name: "Petrified Forest NP, AZ", lat: 34.9828, lng: -109.7867, type: "park" },
  { name: "Saguaro NP, AZ", lat: 32.2967, lng: -111.1666, type: "park" },
  { name: "White Sands NP, NM", lat: 32.7791, lng: -106.3272, type: "park" },
  { name: "Carlsbad Caverns NP, NM", lat: 32.1479, lng: -104.5567, type: "park" },
  { name: "Big Bend NP, TX", lat: 29.1275, lng: -103.2423, type: "park" },
  { name: "Guadalupe Mountains NP, TX", lat: 31.9231, lng: -104.8714, type: "park" },
  { name: "Wind Cave NP, SD", lat: 43.5570, lng: -103.4792, type: "park" },
  { name: "Theodore Roosevelt NP, ND", lat: 46.9797, lng: -103.5387, type: "park" },
  { name: "Voyageurs NP, MN", lat: 48.4839, lng: -92.8277, type: "park" },
  { name: "Isle Royale NP, MI", lat: 48.0, lng: -88.8333, type: "park" },
  { name: "Indiana Dunes NP, IN", lat: 41.6530, lng: -87.0528, type: "park" },
  { name: "Mammoth Cave NP, KY", lat: 37.1862, lng: -86.1003, type: "park" },
  { name: "New River Gorge NP, WV", lat: 37.8607, lng: -81.0931, type: "park" },
  { name: "Cuyahoga Valley NP, OH", lat: 41.2808, lng: -81.5678, type: "park" },
  { name: "Congaree NP, SC", lat: 33.7948, lng: -80.7820, type: "park" },
  { name: "Biscayne NP, FL", lat: 25.4824, lng: -80.4300, type: "park" },
  { name: "Dry Tortugas NP, FL", lat: 24.6285, lng: -82.8732, type: "park" },
  { name: "Denali NP, AK", lat: 63.3333, lng: -150.5, type: "park" },
  { name: "Kenai Fjords NP, AK", lat: 59.9195, lng: -150.1353, type: "park" },
  { name: "Haleakala NP, HI", lat: 20.7097, lng: -156.2531, type: "park" },
  { name: "Hawaii Volcanoes NP, HI", lat: 19.4194, lng: -155.2885, type: "park" },
  { name: "Lassen Volcanic NP, CA", lat: 40.4977, lng: -121.4207, type: "park" },
  { name: "Channel Islands NP, CA", lat: 34.0069, lng: -119.7785, type: "park" },
  { name: "Pinnacles NP, CA", lat: 36.4906, lng: -121.1825, type: "park" },
  { name: "North Cascades NP, WA", lat: 48.7718, lng: -121.2985, type: "park" },
  { name: "Great Basin NP, NV", lat: 38.9833, lng: -114.3, type: "park" },
  { name: "Zion Narrows, UT", lat: 37.2907, lng: -112.9480, type: "park" },
  { name: "Custer State Park, SD", lat: 43.6958, lng: -103.4533, type: "park" },
  { name: "Wrangell-St. Elias NP, AK", lat: 61.7109, lng: -142.9858, type: "park" },
];

// Haversine distance in miles
function distanceMiles(lat1, lng1, lat2, lng2) {
  const R = 3958.8;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Road distance factor (roads are ~20-30% longer than straight line)
function roadMiles(lat1, lng1, lat2, lng2) {
  return distanceMiles(lat1, lng1, lat2, lng2) * 1.25;
}

function driveHours(miles, avgSpeed = 60) {
  return miles / avgSpeed;
}

const ATTRACTIONS = {
  // Cities
  "New York, NY": ["Times Square", "Central Park", "Statue of Liberty", "Brooklyn Bridge"],
  "Los Angeles, CA": ["Hollywood Sign", "Santa Monica Pier", "Getty Center", "Griffith Observatory"],
  "Chicago, IL": ["Millennium Park", "Navy Pier", "Art Institute", "Willis Tower Skydeck"],
  "Las Vegas, NV": ["The Strip", "Fremont Street", "Red Rock Canyon", "Hoover Dam"],
  "San Francisco, CA": ["Golden Gate Bridge", "Fisherman's Wharf", "Alcatraz", "Lombard Street"],
  "Denver, CO": ["Rocky Mountain NP", "Red Rocks Amphitheatre", "16th Street Mall", "Museum of Nature"],
  "Nashville, TN": ["Broadway Honky-Tonks", "Grand Ole Opry", "Country Music Hall of Fame", "Hot Chicken"],
  "New Orleans, LA": ["French Quarter", "Bourbon Street", "Garden District", "Commander's Palace"],
  "Miami, FL": ["South Beach", "Art Deco District", "Everglades NP", "Wynwood Walls"],
  "Seattle, WA": ["Space Needle", "Pike Place Market", "Mt. Rainier", "Chihuly Garden"],
  "Atlanta, GA": ["Georgia Aquarium", "MLK Historic Site", "Stone Mountain", "World of Coca-Cola"],
  "Austin, TX": ["Sixth Street", "Barton Springs", "South Congress Ave", "Texas State Capitol"],
  "Portland, OR": ["Powell's Books", "Forest Park", "Japanese Garden", "Food Cart Pods"],
  "Salt Lake City, UT": ["Temple Square", "Great Salt Lake", "Zion NP nearby", "Natural History Museum"],
  "Rapid City, SD": ["Mount Rushmore", "Badlands NP", "Crazy Horse Memorial", "Custer State Park"],
  "Flagstaff, AZ": ["Grand Canyon nearby", "Lowell Observatory", "Route 66", "Humphreys Peak"],
  "Santa Fe, NM": ["Canyon Road Galleries", "Palace of the Governors", "Meow Wolf", "Georgia O'Keeffe Museum"],
  // Smaller cities
  "Rochester, NY": ["George Eastman Museum", "Strong National Museum of Play", "Finger Lakes Wine Country", "High Falls Gorge"],
  "Knoxville, TN": ["Market Square", "Old City District", "Tennessee Theatre", "Gateway to Smoky Mountains", "Museum of Appalachia"],
  "Cincinnati, OH": ["Cincinnati Zoo", "American Sign Museum", "Findlay Market", "Eden Park", "Cincinnati Chili"],
  "Buffalo, NY": ["Niagara Falls (nearby)", "Buffalo Wing Trail", "Albright-Knox Art Gallery", "Canalside District"],
  "Albany, NY": ["NY State Capitol", "Empire State Plaza", "Hudson River waterfront", "Washington Park"],
  "Providence, RI": ["WaterFire Providence", "Brown University Campus", "RISD Museum", "Federal Hill Italian District"],
  "Burlington, VT": ["Church Street Marketplace", "Lake Champlain Waterfront", "ECHO Science Center", "Ben & Jerry's Factory nearby"],
  "Portsmouth, NH": ["Strawbery Banke Museum", "Isles of Shoals", "Market Square", "Prescott Park"],
  "Portland, ME": ["Old Port District", "Portland Head Light", "Casco Bay Islands", "Fore Street Restaurant"],
  "Savannah, GA": ["Forsyth Park", "River Street", "Historic District Squares", "Bonaventure Cemetery"],
  "Asheville, NC": ["Biltmore Estate", "River Arts District", "Blue Ridge Parkway", "Downtown Food Scene"],
  "Chattanooga, TN": ["Tennessee Aquarium", "Lookout Mountain", "Walnut Street Bridge", "Ruby Falls"],
  "Huntsville, AL": ["U.S. Space & Rocket Center", "Monte Sano State Park", "Botanical Garden", "Lowe Mill Arts"],
  "Birmingham, AL": ["Birmingham Civil Rights Institute", "Vulcan Park", "Railroad Park", "Sloss Furnaces"],
  "Little Rock, AR": ["Central High School NHS", "Clinton Presidential Library", "Pinnacle Mountain SP", "River Market District"],
  "Tulsa, OK": ["Philbrook Museum of Art", "Gathering Place Park", "Gilcrease Museum", "Brady Arts District"],
  "Wichita, KS": ["Old Town", "Sedgwick County Zoo", "Keeper of the Plains", "Botanica Gardens"],
  "Des Moines, IA": ["Iowa State Capitol", "Pappajohn Sculpture Park", "Principal Park", "East Village District"],
  "Madison, WI": ["State Street", "University of Wisconsin Campus", "Olbrich Botanical Gardens", "Monona Terrace"],
  "Duluth, MN": ["Canal Park", "Aerial Lift Bridge", "Lake Superior shoreline", "Great Lakes Aquarium"],
  "Lincoln, NE": ["Sheldon Museum of Art", "Sunken Gardens", "Haymarket District", "Nebraska State Capitol"],
  "Cheyenne, WY": ["Cheyenne Frontier Days", "Wyoming State Museum", "Old West Museum", "Nelson Museum of the West"],
  "Missoula, MT": ["Clark Fork River Trail", "University of Montana", "Rattlesnake Wilderness", "Historic downtown"],
  "Spokane, WA": ["Riverfront Park", "Spokane Falls", "Northwest Museum of Arts", "Manito Park"],
  "Eugene, OR": ["University of Oregon", "Hendricks Park Rhododendron Garden", "Saturday Market", "Willamette Valley Wineries"],
  "Bend, OR": ["Smith Rock State Park", "Mt. Bachelor Skiing", "Old Mill District", "Deschutes Brewery"],
  "Reno, NV": ["Nevada Museum of Art", "Truckee River Whitewater Park", "Midtown District", "Sierra Nevada day trips"],
  "Santa Barbara, CA": ["State Street", "Santa Barbara Mission", "Stearns Wharf", "Wine Country"],
  "Monterey, CA": ["Monterey Bay Aquarium", "17-Mile Drive", "Cannery Row", "Point Lobos State Reserve"],
  "Palm Springs, CA": ["Aerial Tramway", "Joshua Tree nearby", "Vintage Mid-Century Architecture", "Coachella Valley"],
  "Napa, CA": ["Napa Valley Wine Tours", "Oxbow Public Market", "Domaine Carneros", "Culinary Institute of America"],
  "Moab, UT": ["Arches NP gateway", "Canyonlands gateway", "Dead Horse Point", "Colorado River rafting"],
  "St. George, UT": ["Zion NP gateway", "Snow Canyon State Park", "Red Cliffs Desert Reserve", "Dinosaur Tracks"],
  "Durango, CO": ["Durango & Silverton Railroad", "Mesa Verde NP nearby", "Animas River Trail", "Historic Downtown"],
  "Amarillo, TX": ["Cadillac Ranch", "Palo Duro Canyon", "Big Texan Steak Ranch", "Route 66 Historic District"],
  "Corpus Christi, TX": ["USS Lexington Museum", "Texas State Aquarium", "Padre Island National Seashore", "Selena Memorial"],
  "Galveston, TX": ["Pleasure Pier", "East End Historic District", "Moody Gardens", "Crystal Beach"],
  "Sedona, AZ": ["Red Rock Scenic Byway", "Cathedral Rock Trail", "Tlaquepaque Arts Village", "Vortex Sites"],
  "Taos, NM": ["Taos Pueblo (UNESCO site)", "Rio Grande Gorge Bridge", "Taos Ski Valley", "Historic Plaza"],
  "Bozeman, MT": ["Museum of the Rockies", "Yellowstone NP gateway", "Bridger Bowl Skiing", "Downtown Main Street"],
  "Jackson, WY": ["Town Square Arches", "National Museum of Wildlife Art", "Grand Teton gateway", "Snake River Float Trips"],
  "Coeur d'Alene, ID": ["Lake Coeur d'Alene", "Tubbs Hill Trail", "Silverwood Theme Park", "Trail of the Coeur d'Alenes"],
  "Traverse City, MI": ["Sleeping Bear Dunes", "Cherry Orchards", "Old Mission Peninsula Wineries", "Crystal Lake"],
  "Lexington, KY": ["Kentucky Horse Park", "Keeneland Racecourse", "Bourbon Trail", "Shaker Village of Pleasant Hill"],
  "Charlottesville, VA": ["Monticello (Jefferson's home)", "University of Virginia Rotunda", "Skyline Drive nearby", "Downtown Mall"],
  "Virginia Beach, VA": ["Virginia Beach Boardwalk", "First Landing State Park", "Virginia Aquarium", "Cape Henry Lighthouse"],
  "Wilmington, NC": ["Historic District", "Battleship North Carolina", "Wrightsville Beach", "Riverwalk"],
  "Charleston, SC": ["Rainbow Row", "Fort Sumter", "Magnolia Plantation", "King Street Shopping"],
  "Myrtle Beach, SC": ["Boardwalk", "Broadway at the Beach", "Brookgreen Gardens", "Huntington Beach State Park"],
  "Orlando, FL": ["Walt Disney World", "Universal Studios", "Kennedy Space Center", "EPCOT"],
  "Tampa, FL": ["Busch Gardens", "Ybor City Historic District", "Tampa Riverwalk", "Florida Aquarium"],
  "Key West, FL": ["Duval Street", "Mallory Square Sunset", "Hemingway House", "Dry Tortugas day trip"],
  "Branson, MO": ["Silver Dollar City", "Table Rock Lake", "Ozark Mountain scenery", "Live Entertainment Strip"],
  "Galena, IL": ["Ulysses S. Grant Home", "Historic Main Street", "Galena River Trail", "Eagle Ridge Resort"],
  // National Parks
  "Grand Canyon NP, AZ": ["South Rim Trail", "Bright Angel Trail", "Desert View Watchtower", "Phantom Ranch", "Mather Point Overlook"],
  "Yellowstone NP, WY": ["Old Faithful Geyser", "Grand Prismatic Spring", "Lamar Valley Wildlife", "Mammoth Hot Springs", "Grand Canyon of Yellowstone"],
  "Yosemite NP, CA": ["El Capitan", "Half Dome", "Yosemite Falls", "Valley View", "Mariposa Grove Sequoias"],
  "Zion NP, UT": ["Angels Landing", "The Narrows", "Emerald Pools", "Canyon Overlook Trail", "Weeping Rock"],
  "Rocky Mountain NP, CO": ["Trail Ridge Road", "Bear Lake", "Longs Peak", "Elk Wildlife Viewing", "Alberta Falls"],
  "Glacier NP, MT": ["Going-to-the-Sun Road", "Hidden Lake", "Grinnell Glacier", "Many Glacier Area", "Logan Pass"],
  "Olympic NP, WA": ["Hoh Rainforest", "Hurricane Ridge", "Ruby Beach", "Sol Duc Hot Springs", "Quinault Rainforest"],
  "Grand Teton NP, WY": ["Jenny Lake", "Snake River Overlook", "Oxbow Bend", "Jackson Hole Valley", "Cascade Canyon Trail"],
  "Bryce Canyon NP, UT": ["Bryce Amphitheater Hoodoos", "Navajo Loop Trail", "Queens Garden Trail", "Sunrise Point", "Rainbow Point"],
  "Arches NP, UT": ["Delicate Arch", "Landscape Arch", "Double Arch", "Balanced Rock", "Fiery Furnace"],
  "Canyonlands NP, UT": ["Island in the Sky", "The Needles", "Mesa Arch", "White Rim Road", "Upheaval Dome"],
  "Capitol Reef NP, UT": ["Waterpocket Fold", "Hickman Bridge Trail", "Cathedral Valley", "Fruita Orchards", "Cassidy Arch"],
  "Badlands NP, SD": ["Fossil Exhibit Trail", "Notch Trail", "White River Valley Overlook", "Prairie Dog Town", "Door & Window Trail"],
  "Joshua Tree NP, CA": ["Skull Rock", "Cholla Cactus Garden", "Keys View", "Hidden Valley", "Barker Dam Trail"],
  "Death Valley NP, CA": ["Badwater Basin (lowest in N. America)", "Zabriskie Point", "Mesquite Flat Sand Dunes", "Artist's Palette", "Dante's View"],
  "Sequoia NP, CA": ["General Sherman Tree (largest tree)", "Moro Rock", "Tunnel Log", "Crystal Cave", "Congress Trail"],
  "Kings Canyon NP, CA": ["Kings Canyon Scenic Byway", "Zumwalt Meadow", "Boyden Cavern", "Roaring River Falls", "Grant Grove"],
  "Mt. Rainier NP, WA": ["Paradise Meadows", "Skyline Trail", "Sunrise Visitor Center", "Carbon Glacier", "Reflection Lakes"],
  "Crater Lake NP, OR": ["Rim Drive", "Wizard Island", "Crater Lake Overlook", "Cleetwood Cove Trail", "Watchman Peak"],
  "Redwood NP, CA": ["Tall Trees Grove", "Fern Canyon", "Lady Bird Johnson Grove", "Gold Bluffs Beach", "Newton B. Drury Parkway"],
  "Great Smoky Mountains NP, TN": ["Clingmans Dome", "Laurel Falls", "Alum Cave Trail", "Cades Cove", "Roaring Fork Motor Trail"],
  "Shenandoah NP, VA": ["Skyline Drive", "Old Rag Mountain", "Dark Hollow Falls", "Whiteoak Canyon", "Bearfence Mountain"],
  "Acadia NP, ME": ["Cadillac Mountain (first US sunrise)", "Jordan Pond", "Thunder Hole", "Carriage Roads", "Sand Beach"],
  "Everglades NP, FL": ["Anhinga Trail", "Airboat Tours", "Shark Valley Loop", "Flamingo Area", "Ten Thousand Islands"],
  "Hot Springs NP, AR": ["Bathhouse Row", "Hot Springs Mountain Tower", "Garvan Woodland Gardens", "Fordyce Bathhouse Museum", "Promenade Trail"],
  "Great Sand Dunes NP, CO": ["Star Dune (tallest in N. America)", "Medano Creek Wading", "Dune Field Hiking", "Zapata Falls", "Mosca Pass Trail"],
  "Mesa Verde NP, CO": ["Cliff Palace", "Balcony House", "Spruce Tree House", "Chapin Mesa Museum", "Wetherill Mesa"],
  "Petrified Forest NP, AZ": ["Giant Logs Trail", "Blue Mesa", "Painted Desert Inn", "Crystal Forest", "Agate House"],
  "Saguaro NP, AZ": ["Desert Discovery Trail", "Cactus Forest Drive", "Douglas Spring Trail", "Signal Hill Petroglyphs", "Rincon Mountain Wilderness"],
  "White Sands NP, NM": ["Interdune Boardwalk", "Alkali Flat Trail", "Sunset Stroll", "Sand Sledding", "Lake Lucero (by tour)"],
  "Carlsbad Caverns NP, NM": ["Big Room Cave Tour", "Natural Entrance Trail", "Bat Flight Program", "Slaughter Canyon Cave", "Rattlesnake Springs"],
  "Big Bend NP, TX": ["Santa Elena Canyon", "Lost Mine Trail", "Boquillas Canyon", "Hot Springs Trail", "Chisos Mountains Basin"],
  "Wind Cave NP, SD": ["Wind Cave Tours", "Boxwork Formations", "Prairie Dog Towns", "Elk & Bison Viewing", "Rankin Ridge Overlook"],
  "Theodore Roosevelt NP, ND": ["Painted Canyon", "Petrified Forest Loop", "Bison & Wild Horse Herds", "Boicourt Overlook", "Buck Hill"],
  "Mammoth Cave NP, KY": ["Mammoth Cave Tours", "Echo River Spring", "Historic Tour Route", "Green River Ferry", "Sloan's Crossing Pond"],
  "New River Gorge NP, WV": ["Long Point Trail", "Grandview Rim Trail", "Whitewater Rafting", "Bridge Walk Tour", "Endless Wall Trail"],
  "Cuyahoga Valley NP, OH": ["Brandywine Falls", "Towpath Trail", "Beaver Marsh", "Ledges Trail", "Scenic Railroad"],
  "Denali NP, AK": ["Denali (Mt. McKinley) Views", "Polychrome Overlook", "Wildlife Bus Tours", "Wonder Lake", "Savage Alpine Trail"],
  "Lassen Volcanic NP, CA": ["Bumpass Hell", "Lassen Peak Hike", "Sulphur Works", "Kings Creek Falls", "Manzanita Lake"],
  "Great Basin NP, NV": ["Lehman Caves", "Wheeler Peak", "Bristlecone Pine Forest (ancient trees)", "Alpine Lakes Trail", "Stargazing"],
  "Black Canyon of the Gunnison NP, CO": ["Gunnison Point Overlook", "Painted Wall (tallest cliff in CO)", "Chasm View", "North Rim Drive", "Warner Point Trail"],
};

function getAttractions(cityName) {
  const entry = CITIES.find(c => c.name === cityName);
  if (ATTRACTIONS[cityName]) return ATTRACTIONS[cityName];
  if (entry?.type === "park") return ["Scenic Hiking Trails", "Wildlife Viewing", "Visitor Center", "Backcountry Camping", "Photography Spots"];
  return ["Historic Downtown", "Local Museums", "State Parks", "Regional Cuisine"];
}

const HOTEL_RANGES = {
  budget: { min: 60, max: 100, label: "Budget (Motel 6, Super 8)" },
  mid: { min: 100, max: 180, label: "Mid-Range (Holiday Inn, Hampton)" },
  luxury: { min: 180, max: 350, label: "Luxury (Marriott, Hilton)" },
};

export default function RoadTripPlanner() {
  const [stops, setStops] = useState([
    { id: 1, city: "New York, NY", nights: 1 },
    { id: 2, city: "Chicago, IL", nights: 1 },
    { id: 3, city: "Denver, CO", nights: 1 },
    { id: 4, city: "Los Angeles, CA", nights: 1 },
  ]);
  const [searchInputs, setSearchInputs] = useState({});
  const [filteredCities, setFilteredCities] = useState({});
  const [mpg, setMpg] = useState(28);
  const [gasPrice, setGasPrice] = useState(3.5);
  const [hotelTier, setHotelTier] = useState("mid");
  const [avgSpeed, setAvgSpeed] = useState(60);
  const [activeTab, setActiveTab] = useState("planner");
  const [nextId, setNextId] = useState(5);

  const addStop = () => {
    setStops([...stops, { id: nextId, city: "", nights: 1 }]);
    setNextId(nextId + 1);
  };

  const removeStop = (id) => {
    if (stops.length <= 2) return;
    setStops(stops.filter((s) => s.id !== id));
  };

  const updateStop = (id, field, value) => {
    setStops(stops.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const handleCitySearch = (id, value) => {
    setSearchInputs({ ...searchInputs, [id]: value });
    if (value.length > 1) {
      const filtered = CITIES.filter((c) =>
        c.name.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 6);
      setFilteredCities({ ...filteredCities, [id]: filtered });
    } else {
      setFilteredCities({ ...filteredCities, [id]: [] });
    }
  };

  const selectCity = (id, cityName) => {
    updateStop(id, "city", cityName);
    setSearchInputs({ ...searchInputs, [id]: cityName });
    setFilteredCities({ ...filteredCities, [id]: [] });
  };

  // Calculate legs
  const legs = [];
  const validStops = stops.filter((s) => {
    const city = CITIES.find((c) => c.name === s.city);
    return city !== undefined;
  });

  for (let i = 0; i < validStops.length - 1; i++) {
    const from = CITIES.find((c) => c.name === validStops[i].city);
    const to = CITIES.find((c) => c.name === validStops[i + 1].city);
    if (from && to) {
      const miles = Math.round(roadMiles(from.lat, from.lng, to.lat, to.lng));
      const hours = driveHours(miles, avgSpeed);
      const gasCost = (miles / mpg) * gasPrice;
      legs.push({
        from: validStops[i].city,
        to: validStops[i + 1].city,
        miles,
        hours,
        gasCost,
      });
    }
  }

  const totalMiles = legs.reduce((s, l) => s + l.miles, 0);
  const totalDriveHours = legs.reduce((s, l) => s + l.hours, 0);
  const totalGas = legs.reduce((s, l) => s + l.gasCost, 0);
  const hotelRange = HOTEL_RANGES[hotelTier];
  const totalNights = stops.reduce((s, st) => s + (parseInt(st.nights) || 0), 0);
  const totalHotelMin = totalNights * hotelRange.min;
  const totalHotelMax = totalNights * hotelRange.max;
  const totalMin = totalGas + totalHotelMin;
  const totalMax = totalGas + totalHotelMax;

  // Build Google Maps directions URL
  const mapsUrl = () => {
    const v = validStops.filter((s) => s.city);
    if (v.length < 2) return null;
    const origin = encodeURIComponent(v[0].city);
    const dest = encodeURIComponent(v[v.length - 1].city);
    const waypoints = v
      .slice(1, -1)
      .map((s) => encodeURIComponent(s.city))
      .join("|");
    return `https://www.google.com/maps/dir/${[v[0].city, ...v.slice(1).map((s) => s.city)]
      .map(encodeURIComponent)
      .join("/")}`;
  };

  const staticMapUrl = () => {
    const v = validStops.filter((s) => s.city);
    if (v.length < 2) return null;
    const markers = v
      .map((s) => {
        const c = CITIES.find((ci) => ci.name === s.city);
        return c ? `${c.lat},${c.lng}` : null;
      })
      .filter(Boolean);

    // Create a simple SVG map of the US with dots
    return null; // We'll draw our own SVG map
  };

  const fmtHours = (h) => {
    const hrs = Math.floor(h);
    const mins = Math.round((h - hrs) * 60);
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  };

  const fmtMoney = (n) => `$${Math.round(n).toLocaleString()}`;

  // SVG US Map
  const USMap = () => {
    const v = validStops.filter((s) => {
      const c = CITIES.find((ci) => ci.name === s.city);
      return c !== undefined;
    });

    // Map coordinates to SVG space (roughly)
    const toSVG = (lat, lng) => {
      const x = ((lng + 125) / 57) * 700;
      const y = ((50 - lat) / 25) * 350;
      return { x: Math.max(10, Math.min(710, x)), y: Math.max(10, Math.min(360, y)) };
    };

    const points = v.map((s) => {
      const c = CITIES.find((ci) => ci.name === s.city);
      return c ? { ...toSVG(c.lat, c.lng), name: s.city, city: c, entry: c } : null;
    }).filter(Boolean);

    return (
      <svg viewBox="0 0 720 380" className="w-full" style={{ maxHeight: 320 }}>
        {/* Background */}
        <rect width="720" height="380" fill="#1a1a2e" rx="12" />

        {/* Simple US outline shape approximation */}
        <path
          d="M 80 80 L 650 60 L 680 180 L 620 280 L 500 310 L 350 330 L 200 310 L 100 250 L 60 160 Z"
          fill="#16213e"
          stroke="#0f3460"
          strokeWidth="2"
        />
        {/* Great Lakes approximation */}
        <ellipse cx="450" cy="130" rx="30" ry="15" fill="#0f3460" opacity="0.6" />
        <ellipse cx="490" cy="120" rx="20" ry="12" fill="#0f3460" opacity="0.6" />

        {/* Route lines */}
        {points.length > 1 &&
          points.slice(0, -1).map((p, i) => (
            <g key={i}>
              <line
                x1={p.x} y1={p.y}
                x2={points[i + 1].x} y2={points[i + 1].y}
                stroke="#e94560"
                strokeWidth="2.5"
                strokeDasharray="8,4"
                opacity="0.9"
              />
            </g>
          ))}

        {/* City/Park dots */}
        {points.map((p, i) => {
          const isPark = p.entry?.type === "park";
          return (
            <g key={i}>
              {isPark ? (
                <>
                  <circle cx={p.x} cy={p.y} r="11" fill="#4caf50" opacity="0.15" />
                  <polygon
                    points={`${p.x},${p.y - 8} ${p.x - 7},${p.y + 5} ${p.x + 7},${p.y + 5}`}
                    fill="#4caf50"
                  />
                  <circle cx={p.x} cy={p.y - 2} r="2" fill="#fff" opacity="0.8" />
                </>
              ) : (
                <>
                  <circle cx={p.x} cy={p.y} r="10" fill="#e94560" opacity="0.2" />
                  <circle cx={p.x} cy={p.y} r="6" fill="#e94560" />
                  <circle cx={p.x} cy={p.y} r="3" fill="#fff" />
                </>
              )}
              <text
                x={p.x + 10}
                y={p.y - 8}
                fill="#fff"
                fontSize="9"
                fontFamily="'Courier New', monospace"
                fontWeight="bold"
              >
                {i + 1}. {p.name.split(",")[0].replace(" NP", "")}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <circle cx={20} cy={356} r={5} fill="#e94560" />
        <text x={30} y={360} fill="#aaa" fontSize="9" fontFamily="monospace">City</text>
        <polygon points="60,351 54,363 66,363" fill="#4caf50" />
        <text x={72} y={360} fill="#aaa" fontSize="9" fontFamily="monospace">Nat'l Park</text>
        <line x1={130} y1={358} x2={150} y2={358} stroke="#e94560" strokeWidth="2" strokeDasharray="4,2" />
        <text x={154} y={362} fill="#aaa" fontSize="9" fontFamily="monospace">Route</text>
      </svg>
    );
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0d0d",
      fontFamily: "'Courier New', 'Lucida Console', monospace",
      color: "#e8e0d0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a00 0%, #2d1a00 50%, #1a0a00 100%)",
        borderBottom: "3px solid #c8922a",
        padding: "24px 32px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(200,146,42,0.05) 40px, rgba(200,146,42,0.05) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(200,146,42,0.05) 40px, rgba(200,146,42,0.05) 41px)",
        }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 4 }}>
            <span style={{ fontSize: 36 }}>🚗</span>
            <div>
              <div style={{ fontSize: 28, fontWeight: "bold", color: "#c8922a", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                AMERICAN ROAD ATLAS
              </div>
              <div style={{ fontSize: 11, color: "#a07040", letterSpacing: "0.3em", textTransform: "uppercase" }}>
                Cross-Country Trip Planner · Est. 2025
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "2px solid #333", background: "#111" }}>
        {[
          { id: "planner", label: "📍 Route Planner" },
          { id: "summary", label: "📊 Trip Summary" },
          { id: "details", label: "🏨 Stop Details" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "14px 24px",
              background: activeTab === tab.id ? "#1a1a00" : "transparent",
              color: activeTab === tab.id ? "#c8922a" : "#888",
              border: "none",
              borderBottom: activeTab === tab.id ? "2px solid #c8922a" : "2px solid transparent",
              cursor: "pointer",
              fontSize: 13,
              letterSpacing: "0.05em",
              fontFamily: "inherit",
              marginBottom: -2,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px 32px", maxWidth: 1100, margin: "0 auto" }}>

        {/* PLANNER TAB */}
        {activeTab === "planner" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            {/* Left: Route Builder */}
            <div>
              <div style={{ fontSize: 13, color: "#c8922a", letterSpacing: "0.2em", marginBottom: 16, textTransform: "uppercase" }}>
                ◆ Route Stops
              </div>

              {stops.map((stop, idx) => (
                <div key={stop.id} style={{
                  background: "#111",
                  border: "1px solid #333",
                  borderLeft: "3px solid #c8922a",
                  borderRadius: 4,
                  padding: "14px 16px",
                  marginBottom: 10,
                  position: "relative",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <span style={{
                      background: "#c8922a",
                      color: "#000",
                      borderRadius: "50%",
                      width: 22, height: 22,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: "bold", flexShrink: 0,
                    }}>{idx + 1}</span>
                    <span style={{ color: "#888", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      {idx === 0 ? "Origin" : idx === stops.length - 1 ? "Destination" : `Stop ${idx}`}
                    </span>
                  </div>

                  <div style={{ position: "relative" }}>
                    <input
                      value={searchInputs[stop.id] !== undefined ? searchInputs[stop.id] : stop.city}
                      onChange={(e) => handleCitySearch(stop.id, e.target.value)}
                      onFocus={() => handleCitySearch(stop.id, searchInputs[stop.id] || stop.city)}
                      placeholder="Search city..."
                      style={{
                        width: "100%", boxSizing: "border-box",
                        background: "#1a1a1a", border: "1px solid #444",
                        color: "#e8e0d0", padding: "8px 12px", borderRadius: 3,
                        fontSize: 13, fontFamily: "inherit",
                        outline: "none",
                      }}
                    />
                    {filteredCities[stop.id]?.length > 0 && (
                      <div style={{
                        position: "absolute", top: "100%", left: 0, right: 0,
                        background: "#1a1a1a", border: "1px solid #c8922a",
                        borderRadius: "0 0 4px 4px", zIndex: 10,
                        maxHeight: 220, overflowY: "auto",
                      }}>
                        {filteredCities[stop.id].map((city) => (
                          <div
                            key={city.name}
                            onClick={() => selectCity(stop.id, city.name)}
                            style={{
                              padding: "8px 12px", cursor: "pointer",
                              fontSize: 12, borderBottom: "1px solid #222",
                              transition: "background 0.15s",
                              display: "flex", alignItems: "center", gap: 6,
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = "#2a2000"}
                            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                          >
                            <span>{city.type === "park" ? "🌲" : "📍"}</span>
                            <span>{city.name}</span>
                            {city.type === "park" && (
                              <span style={{ marginLeft: "auto", fontSize: 9, color: "#4caf50", background: "#1a2a1a", padding: "1px 5px", borderRadius: 3, border: "1px solid #2d4a2d" }}>NP</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                    <span style={{ fontSize: 11, color: "#666" }}>Nights:</span>
                    <input
                      type="number"
                      min="0" max="14"
                      value={stop.nights}
                      onChange={(e) => updateStop(stop.id, "nights", parseInt(e.target.value) || 0)}
                      style={{
                        width: 60, background: "#1a1a1a", border: "1px solid #444",
                        color: "#e8e0d0", padding: "4px 8px", borderRadius: 3,
                        fontSize: 13, fontFamily: "inherit",
                      }}
                    />
                    {stops.length > 2 && (
                      <button
                        onClick={() => removeStop(stop.id)}
                        style={{
                          marginLeft: "auto", background: "transparent",
                          border: "1px solid #444", color: "#666",
                          padding: "3px 8px", borderRadius: 3, cursor: "pointer",
                          fontSize: 11, fontFamily: "inherit",
                        }}
                      >✕ Remove</button>
                    )}
                  </div>

                  {/* Leg info */}
                  {idx < stops.length - 1 && legs[idx] && (
                    <div style={{
                      marginTop: 10, padding: "6px 10px",
                      background: "#0d0d0d", borderRadius: 3,
                      fontSize: 11, color: "#888",
                      display: "flex", gap: 16,
                    }}>
                      <span>↓ {legs[idx].miles.toLocaleString()} mi</span>
                      <span>⏱ {fmtHours(legs[idx].hours)}</span>
                      <span>⛽ {fmtMoney(legs[idx].gasCost)}</span>
                    </div>
                  )}
                </div>
              ))}

              <button
                onClick={addStop}
                style={{
                  width: "100%", padding: "10px", marginTop: 4,
                  background: "transparent", border: "1px dashed #c8922a",
                  color: "#c8922a", cursor: "pointer", borderRadius: 4,
                  fontSize: 12, fontFamily: "inherit", letterSpacing: "0.1em",
                }}
              >
                + ADD STOP
              </button>
            </div>

            {/* Right: Settings + Map */}
            <div>
              <div style={{ fontSize: 13, color: "#c8922a", letterSpacing: "0.2em", marginBottom: 16, textTransform: "uppercase" }}>
                ◆ Vehicle & Cost Settings
              </div>

              <div style={{ background: "#111", border: "1px solid #333", borderRadius: 4, padding: 16, marginBottom: 20 }}>
                {[
                  { label: "Fuel Economy (MPG)", value: mpg, setter: setMpg, min: 10, max: 60, step: 1, unit: "mpg" },
                  { label: "Gas Price ($/gal)", value: gasPrice, setter: setGasPrice, min: 2, max: 7, step: 0.1, unit: "/gal" },
                  { label: "Average Speed (mph)", value: avgSpeed, setter: setAvgSpeed, min: 40, max: 80, step: 5, unit: "mph" },
                ].map(({ label, value, setter, min, max, step, unit }) => (
                  <div key={label} style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</span>
                      <span style={{ fontSize: 13, color: "#c8922a", fontWeight: "bold" }}>{value}{unit}</span>
                    </div>
                    <input
                      type="range" min={min} max={max} step={step}
                      value={value}
                      onChange={(e) => setter(parseFloat(e.target.value))}
                      style={{ width: "100%", accentColor: "#c8922a" }}
                    />
                  </div>
                ))}

                <div style={{ marginTop: 4 }}>
                  <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Hotel Tier</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {Object.entries(HOTEL_RANGES).map(([key, val]) => (
                      <button
                        key={key}
                        onClick={() => setHotelTier(key)}
                        style={{
                          flex: 1, padding: "7px 4px",
                          background: hotelTier === key ? "#2a2000" : "#1a1a1a",
                          border: hotelTier === key ? "1px solid #c8922a" : "1px solid #333",
                          color: hotelTier === key ? "#c8922a" : "#666",
                          cursor: "pointer", borderRadius: 3,
                          fontSize: 10, fontFamily: "inherit",
                          textTransform: "uppercase", letterSpacing: "0.05em",
                        }}
                      >
                        {key}
                        <div style={{ fontSize: 9, marginTop: 2, color: hotelTier === key ? "#a07040" : "#444" }}>
                          ${val.min}–${val.max}/night
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 13, color: "#c8922a", letterSpacing: "0.2em", marginBottom: 12, textTransform: "uppercase" }}>
                ◆ Route Map
              </div>
              <div style={{ border: "1px solid #333", borderRadius: 4, overflow: "hidden" }}>
                <USMap />
              </div>

              {mapsUrl() && (
                <a
                  href={mapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block", marginTop: 10, padding: "10px 16px",
                    background: "#1a3a1a", border: "1px solid #2d6a2d",
                    color: "#4caf50", textDecoration: "none",
                    textAlign: "center", borderRadius: 4, fontSize: 12,
                    letterSpacing: "0.1em",
                  }}
                >
                  🗺️ OPEN IN GOOGLE MAPS →
                </a>
              )}
            </div>
          </div>
        )}

        {/* SUMMARY TAB */}
        {activeTab === "summary" && (
          <div>
            {/* Big stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
              {[
                { label: "Total Miles", value: totalMiles.toLocaleString(), unit: "mi", icon: "🛣️" },
                { label: "Drive Time", value: fmtHours(totalDriveHours), unit: "", icon: "⏱️" },
                { label: "Gas Cost", value: fmtMoney(totalGas), unit: "", icon: "⛽" },
                { label: "Hotel Nights", value: totalNights, unit: "nights", icon: "🏨" },
              ].map(({ label, value, unit, icon }) => (
                <div key={label} style={{
                  background: "#111",
                  border: "1px solid #333",
                  borderTop: "3px solid #c8922a",
                  borderRadius: 4, padding: "18px 16px",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
                  <div style={{ fontSize: 22, color: "#c8922a", fontWeight: "bold" }}>{value}</div>
                  <div style={{ fontSize: 10, color: "#666", textTransform: "uppercase", letterSpacing: "0.15em", marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Cost breakdown */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 28 }}>
              <div style={{ background: "#111", border: "1px solid #333", borderRadius: 4, padding: 20 }}>
                <div style={{ fontSize: 12, color: "#c8922a", letterSpacing: "0.2em", marginBottom: 16, textTransform: "uppercase" }}>💰 Cost Breakdown</div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid #222" }}>
                      <td style={{ padding: "8px 0", color: "#888" }}>⛽ Fuel ({totalMiles} mi @ {mpg}mpg)</td>
                      <td style={{ padding: "8px 0", textAlign: "right", color: "#e8e0d0" }}>{fmtMoney(totalGas)}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #222" }}>
                      <td style={{ padding: "8px 0", color: "#888" }}>🏨 Hotel ({totalNights} nights, low est.)</td>
                      <td style={{ padding: "8px 0", textAlign: "right", color: "#e8e0d0" }}>{fmtMoney(totalHotelMin)}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #222" }}>
                      <td style={{ padding: "8px 0", color: "#888" }}>🍔 Food est. (~$50/day/person)</td>
                      <td style={{ padding: "8px 0", textAlign: "right", color: "#e8e0d0" }}>{fmtMoney(totalNights * 50)}</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #222" }}>
                      <td style={{ padding: "8px 0", color: "#888" }}>🎟️ Activities (~$30/day)</td>
                      <td style={{ padding: "8px 0", textAlign: "right", color: "#e8e0d0" }}>{fmtMoney(totalNights * 30)}</td>
                    </tr>
                    <tr>
                      <td style={{ padding: "10px 0", color: "#c8922a", fontWeight: "bold" }}>TOTAL ESTIMATE</td>
                      <td style={{ padding: "10px 0", textAlign: "right", color: "#c8922a", fontWeight: "bold" }}>
                        {fmtMoney(totalMin + totalNights * 80)}–{fmtMoney(totalMax + totalNights * 80)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ background: "#111", border: "1px solid #333", borderRadius: 4, padding: 20 }}>
                <div style={{ fontSize: 12, color: "#c8922a", letterSpacing: "0.2em", marginBottom: 16, textTransform: "uppercase" }}>🗓️ Trip Timeline</div>
                {validStops.map((stop, i) => (
                  <div key={stop.id} style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{
                          width: 20, height: 20, borderRadius: "50%",
                          background: i === 0 ? "#c8922a" : i === validStops.length - 1 ? "#4caf50" : "#333",
                          border: "2px solid #c8922a",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 9, color: "#000", fontWeight: "bold", flexShrink: 0,
                        }}>{i + 1}</div>
                        {i < validStops.length - 1 && (
                          <div style={{ width: 2, height: 24, background: "#333", marginTop: 2 }} />
                        )}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, color: "#e8e0d0" }}>{stop.city}</div>
                        <div style={{ fontSize: 10, color: "#666" }}>
                          {stop.nights} night{stop.nights !== 1 ? "s" : ""}
                          {i < legs.length && legs[i] && (
                            <span style={{ color: "#888" }}> · then {legs[i].miles} mi drive</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leg by leg */}
            <div style={{ background: "#111", border: "1px solid #333", borderRadius: 4, padding: 20 }}>
              <div style={{ fontSize: 12, color: "#c8922a", letterSpacing: "0.2em", marginBottom: 16, textTransform: "uppercase" }}>🛣️ Leg-by-Leg Breakdown</div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #333" }}>
                    {["From", "To", "Miles", "Drive Time", "Gas Cost", "Gallons"].map((h) => (
                      <th key={h} style={{ padding: "6px 10px", textAlign: "left", color: "#666", fontWeight: "normal", textTransform: "uppercase", letterSpacing: "0.1em", fontSize: 10 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {legs.map((leg, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #1a1a1a" }}>
                      <td style={{ padding: "8px 10px", color: "#e8e0d0" }}>{leg.from.split(",")[0]}</td>
                      <td style={{ padding: "8px 10px", color: "#e8e0d0" }}>{leg.to.split(",")[0]}</td>
                      <td style={{ padding: "8px 10px", color: "#c8922a" }}>{leg.miles.toLocaleString()}</td>
                      <td style={{ padding: "8px 10px", color: "#e8e0d0" }}>{fmtHours(leg.hours)}</td>
                      <td style={{ padding: "8px 10px", color: "#4caf50" }}>{fmtMoney(leg.gasCost)}</td>
                      <td style={{ padding: "8px 10px", color: "#888" }}>{(leg.miles / mpg).toFixed(1)}</td>
                    </tr>
                  ))}
                  {legs.length > 1 && (
                    <tr style={{ borderTop: "2px solid #333", background: "#0d0d0d" }}>
                      <td style={{ padding: "10px", color: "#c8922a", fontWeight: "bold" }} colSpan={2}>TOTALS</td>
                      <td style={{ padding: "10px", color: "#c8922a", fontWeight: "bold" }}>{totalMiles.toLocaleString()}</td>
                      <td style={{ padding: "10px", color: "#c8922a", fontWeight: "bold" }}>{fmtHours(totalDriveHours)}</td>
                      <td style={{ padding: "10px", color: "#4caf50", fontWeight: "bold" }}>{fmtMoney(totalGas)}</td>
                      <td style={{ padding: "10px", color: "#888" }}>{(totalMiles / mpg).toFixed(1)}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DETAILS TAB */}
        {activeTab === "details" && (
          <div>
            <div style={{ fontSize: 13, color: "#c8922a", letterSpacing: "0.2em", marginBottom: 20, textTransform: "uppercase" }}>
              ◆ Stop Details & Attractions
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {validStops.map((stop, i) => {
                const attractions = getAttractions(stop.city);
                const hotelMin = (parseInt(stop.nights) || 0) * hotelRange.min;
                const hotelMax = (parseInt(stop.nights) || 0) * hotelRange.max;
                const legIn = i > 0 ? legs[i - 1] : null;
                return (
                  <div key={stop.id} style={{
                    background: "#111",
                    border: "1px solid #333",
                    borderTop: "3px solid #c8922a",
                    borderRadius: 4, padding: 18,
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 16 }}>{(() => { const e = CITIES.find(c => c.name === stop.city); return e?.type === "park" ? "🌲" : "🏙️"; })()}</span>
                          <div style={{ fontSize: 16, color: "#c8922a", fontWeight: "bold" }}>
                            {i + 1}. {stop.city.split(",")[0].replace(" NP", "")}
                          </div>
                          {(() => { const e = CITIES.find(c => c.name === stop.city); return e?.type === "park" ? (
                            <span style={{ fontSize: 9, color: "#4caf50", background: "#1a2a1a", padding: "2px 6px", borderRadius: 3, border: "1px solid #2d4a2d", letterSpacing: "0.1em" }}>NATL PARK</span>
                          ) : null; })()}
                        </div>
                        <div style={{ fontSize: 10, color: "#666", marginTop: 2 }}>{stop.city}</div>
                      </div>
                      <div style={{ background: "#1a1a00", border: "1px solid #c8922a", borderRadius: 3, padding: "4px 8px", fontSize: 11, color: "#c8922a" }}>
                        {stop.nights} night{stop.nights !== 1 ? "s" : ""}
                      </div>
                    </div>

                    {legIn && (
                      <div style={{ background: "#0d0d0d", borderRadius: 3, padding: "8px 10px", marginBottom: 12, fontSize: 11 }}>
                        <div style={{ color: "#888", marginBottom: 4 }}>From {legIn.from.split(",")[0]}:</div>
                        <div style={{ display: "flex", gap: 16 }}>
                          <span>🛣️ <span style={{ color: "#c8922a" }}>{legIn.miles}</span> mi</span>
                          <span>⏱ <span style={{ color: "#e8e0d0" }}>{fmtHours(legIn.hours)}</span></span>
                          <span>⛽ <span style={{ color: "#4caf50" }}>{fmtMoney(legIn.gasCost)}</span></span>
                        </div>
                      </div>
                    )}

                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 10, color: "#666", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Top Attractions</div>
                      {attractions.map((a, idx) => (
                        <div key={idx} style={{ fontSize: 12, color: "#e8e0d0", padding: "3px 0", borderBottom: "1px solid #1a1a1a", display: "flex", gap: 6 }}>
                          <span style={{ color: "#c8922a" }}>›</span> {a}
                        </div>
                      ))}
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
                      <div style={{ background: "#0d0d0d", borderRadius: 3, padding: "8px 10px" }}>
                        <div style={{ fontSize: 9, color: "#666", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                          {(() => { const e = CITIES.find(c => c.name === stop.city); return e?.type === "park" ? "Lodging Est." : "Est. Hotel"; })()}
                        </div>
                        <div style={{ fontSize: 13, color: "#4caf50", marginTop: 3 }}>
                          {stop.nights > 0 ? `${fmtMoney(hotelMin)}–${fmtMoney(hotelMax)}` : "—"}
                        </div>
                        <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>
                          {(() => { const e = CITIES.find(c => c.name === stop.city); return e?.type === "park" ? "Lodge/Cabin/Hotel" : hotelRange.label.split("(")[0].trim(); })()}
                        </div>
                      </div>
                      {(() => {
                        const e = CITIES.find(c => c.name === stop.city);
                        if (e?.type === "park") return (
                          <div style={{ background: "#0a1a0a", borderRadius: 3, padding: "8px 10px", border: "1px solid #1a3a1a" }}>
                            <div style={{ fontSize: 9, color: "#4caf50", textTransform: "uppercase", letterSpacing: "0.1em" }}>🏕️ Camping Option</div>
                            <div style={{ fontSize: 13, color: "#4caf50", marginTop: 3 }}>
                              {stop.nights > 0 ? `${fmtMoney(stop.nights * 20)}–${fmtMoney(stop.nights * 35)}` : "—"}
                            </div>
                            <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>$20–35/night · Book early!</div>
                          </div>
                        );
                        return (
                          <div style={{ background: "#0d0d0d", borderRadius: 3, padding: "8px 10px" }}>
                            <div style={{ fontSize: 9, color: "#666", textTransform: "uppercase", letterSpacing: "0.1em" }}>Food Est.</div>
                            <div style={{ fontSize: 13, color: "#4caf50", marginTop: 3 }}>
                              {stop.nights > 0 ? `${fmtMoney(stop.nights * 40)}–${fmtMoney(stop.nights * 80)}` : "—"}
                            </div>
                            <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>per person</div>
                          </div>
                        );
                      })()}
                    </div>
                    {(() => {
                      const e = CITIES.find(c => c.name === stop.city);
                      if (e?.type === "park") return (
                        <div style={{ marginTop: 8, background: "#0a1a0a", borderRadius: 3, padding: "7px 10px", border: "1px solid #1a3a1a", fontSize: 11, color: "#4caf50" }}>
                          🎟️ NPS Annual Pass ($80) covers entrance to all national parks — great value if visiting 2+ parks!
                        </div>
                      );
                      return null;
                    })()}
                  </div>
                );
              })}
            </div>

            {/* Tips section */}
            <div style={{ marginTop: 28, background: "#111", border: "1px solid #333", borderLeft: "3px solid #4caf50", borderRadius: 4, padding: 20 }}>
              <div style={{ fontSize: 12, color: "#4caf50", letterSpacing: "0.2em", marginBottom: 14, textTransform: "uppercase" }}>💡 Road Trip Tips</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12 }}>
                {[
                  "Book hotels in advance for popular destinations, especially summer weekends",
                  "GasBuddy app helps find cheapest fuel along your route",
                  "Plan no more than 8–10 hours of driving per day to avoid fatigue",
                  "AAA membership ($70/yr) can save on hotels, food, and roadside help",
                  "Download offline Google Maps before you leave cell coverage areas",
                  "Bring a paper atlas as backup — some areas have no cell signal",
                  "Check road conditions & weather, especially mountain passes in spring",
                  "Keep an emergency kit: jumper cables, first aid, water, blanket, phone charger",
                  "🌲 America the Beautiful Pass ($80) covers entry to all national parks for 1 year",
                  "🌲 Reserve NPS campsites at recreation.gov — popular parks sell out months ahead",
                  "🌲 Visit national parks on weekdays or arrive before 9am to avoid crowds",
                  "🌲 Many parks require timed entry permits in summer — check nps.gov before you go",
                ].map((tip, i) => (
                  <div key={i} style={{ padding: "6px 0", color: "#888", borderBottom: "1px solid #1a1a1a", display: "flex", gap: 8 }}>
                    <span style={{ color: "#4caf50", flexShrink: 0 }}>✓</span> {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", padding: "20px", color: "#333", fontSize: 10, letterSpacing: "0.2em" }}>
        AMERICAN ROAD ATLAS · DISTANCES ARE ESTIMATES BASED ON ROAD FACTOR · GAS/HOTEL PRICES ARE APPROXIMATIONS
      </div>
    </div>
  );
}
