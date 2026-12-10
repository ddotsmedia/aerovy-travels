// Route landing-page data. Only facts that are stable and verifiable: airport names/locations,
// currency, time zone. No airlines, fares, schedules or direct-flight claims.
export type RouteGroup = "Kerala" | "North & East" | "South & West" | "International";

export type RouteInfo = {
  code: string; // destination IATA
  slug: string; // abu-dhabi-to-<slug>
  city: string; // display name used in titles/H1
  country: string;
  group: RouteGroup;
  lat: number;
  lon: number;
  airportName: string;
  tz: string; // time difference vs UAE (GST, UTC+4)
  currency: string;
  about: string; // factual airport blurb
  demand: string; // true, general demand-timing note for this destination
  visa?: string; // visa guide slug (country) when one exists
};

const R = (r: RouteInfo) => r;

export const routes: RouteInfo[] = [
  R({
    code: "DEL",
    slug: "delhi",
    city: "Delhi",
    country: "India",
    group: "North & East",
    lat: 28.5562,
    lon: 77.1,
    airportName: "Indira Gandhi International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Indira Gandhi International Airport serves Delhi and the wider National Capital Region and is one of India's busiest airports. Most international passengers use Terminal 3.",
    demand:
      "Diwali, Holi, Eid and the summer school break push demand up, and weddings in the winter season fill many flights.",
  }),
  R({
    code: "BOM",
    slug: "mumbai",
    city: "Mumbai",
    country: "India",
    group: "South & West",
    lat: 19.0896,
    lon: 72.8656,
    airportName: "Chhatrapati Shivaji Maharaj International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Chhatrapati Shivaji Maharaj International Airport serves Mumbai in Maharashtra. International flights use Terminal 2, so check your terminal before you leave for the airport.",
    demand:
      "Ganesh Chaturthi, Diwali and the UAE summer break are the busiest periods, and business travel keeps weekday flights in demand all year.",
  }),
  R({
    code: "COK",
    slug: "kochi",
    city: "Kochi",
    country: "India",
    group: "Kerala",
    lat: 10.152,
    lon: 76.4019,
    airportName: "Cochin International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Cochin International Airport is at Nedumbassery, north-east of Kochi city in Kerala. It is known for its solar power programme and is a main gateway for central Kerala.",
    demand:
      "Onam, Vishu, Christmas, Eid and the UAE summer school holidays are when Kerala flights fill first, so those dates need the earliest planning.",
  }),
  R({
    code: "MAA",
    slug: "chennai",
    city: "Chennai",
    country: "India",
    group: "South & West",
    lat: 12.9941,
    lon: 80.1709,
    airportName: "Chennai International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Chennai International Airport is at Meenambakkam in the south of Chennai, Tamil Nadu, and serves as the main gateway to the state's east coast.",
    demand:
      "Pongal in January, Diwali and the summer school break are the usual peaks for Tamil Nadu travel.",
  }),
  R({
    code: "HYD",
    slug: "hyderabad",
    city: "Hyderabad",
    country: "India",
    group: "South & West",
    lat: 17.2403,
    lon: 78.4294,
    airportName: "Rajiv Gandhi International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Rajiv Gandhi International Airport is at Shamshabad, south of Hyderabad in Telangana, and handles most of the city's international traffic.",
    demand:
      "Sankranti in January, Dasara, Diwali and Eid are busy for Hyderabad, as is the summer school break.",
  }),
  R({
    code: "CCU",
    slug: "kolkata",
    city: "Kolkata",
    country: "India",
    group: "North & East",
    lat: 22.6547,
    lon: 88.4467,
    airportName: "Netaji Subhas Chandra Bose International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Netaji Subhas Chandra Bose International Airport is at Dum Dum, north-east of Kolkata in West Bengal, and is the main gateway for eastern India.",
    demand:
      "Durga Puja in autumn is the biggest travel period for Kolkata, followed by Eid, Diwali and the summer break.",
  }),
  R({
    code: "TRV",
    slug: "thiruvananthapuram",
    city: "Thiruvananthapuram",
    country: "India",
    group: "Kerala",
    lat: 8.4821,
    lon: 76.9201,
    airportName: "Trivandrum International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Trivandrum International Airport serves Thiruvananthapuram, the capital of Kerala, and southern Kerala including the coast towards Kollam and Kanyakumari.",
    demand:
      "Onam, Christmas and the summer school holidays bring the heaviest demand for southern Kerala.",
  }),
  R({
    code: "PAT",
    slug: "patna",
    city: "Patna",
    country: "India",
    group: "North & East",
    lat: 25.5913,
    lon: 85.088,
    airportName: "Jay Prakash Narayan International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Jay Prakash Narayan International Airport serves Patna, the capital of Bihar, and is the main air gateway for the state.",
    demand:
      "Chhath Puja, Diwali and Holi are the peak family-travel periods for Bihar, and seats go quickly around them.",
  }),
  R({
    code: "TRZ",
    slug: "trichy",
    city: "Trichy",
    country: "India",
    group: "South & West",
    lat: 10.7654,
    lon: 78.7097,
    airportName: "Tiruchirappalli International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Tiruchirappalli International Airport serves Trichy (Tiruchirappalli) in central Tamil Nadu and the delta districts around it.",
    demand: "Pongal, Diwali and school holidays are the busy periods for central Tamil Nadu.",
  }),
  R({
    code: "CCJ",
    slug: "kozhikode",
    city: "Kozhikode",
    country: "India",
    group: "Kerala",
    lat: 11.1368,
    lon: 75.9553,
    airportName: "Calicut International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Calicut International Airport is at Karipur, south of Kozhikode, and serves the Malabar region of northern Kerala.",
    demand:
      "Eid, Onam and the summer school break are the peak times for Malabar families travelling home.",
  }),
  R({
    code: "LKO",
    slug: "lucknow",
    city: "Lucknow",
    country: "India",
    group: "North & East",
    lat: 26.7606,
    lon: 80.8893,
    airportName: "Chaudhary Charan Singh International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Chaudhary Charan Singh International Airport is at Amausi, south of Lucknow, the capital of Uttar Pradesh.",
    demand:
      "Eid, Diwali and Holi are the busiest periods for Uttar Pradesh, alongside the wedding season.",
  }),
  R({
    code: "IXE",
    slug: "mangalore",
    city: "Mangalore",
    country: "India",
    group: "South & West",
    lat: 12.9613,
    lon: 74.8901,
    airportName: "Mangaluru International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Mangaluru International Airport is at Bajpe, north of Mangalore on the coast of Karnataka, and also serves Udupi and parts of Kasaragod.",
    demand: "Eid, Christmas and the summer school break are the usual peaks for coastal Karnataka.",
  }),
  R({
    code: "AMD",
    slug: "ahmedabad",
    city: "Ahmedabad",
    country: "India",
    group: "South & West",
    lat: 23.0772,
    lon: 72.6347,
    airportName: "Sardar Vallabhbhai Patel International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Sardar Vallabhbhai Patel International Airport serves Ahmedabad, the largest city in Gujarat, and is the main gateway for the state.",
    demand:
      "Navratri, Diwali and the Uttarayan kite festival in January are the busiest periods for Gujarat.",
  }),
  R({
    code: "BLR",
    slug: "bangalore",
    city: "Bangalore",
    country: "India",
    group: "South & West",
    lat: 13.1979,
    lon: 77.7063,
    airportName: "Kempegowda International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Kempegowda International Airport is at Devanahalli, north of Bengaluru (Bangalore) in Karnataka, so allow extra time for the road transfer into the city.",
    demand:
      "Dasara, Diwali and the summer school break are busy, and year-round business travel keeps weekday demand steady.",
  }),
  R({
    code: "IXC",
    slug: "chandigarh",
    city: "Chandigarh",
    country: "India",
    group: "North & East",
    lat: 30.6735,
    lon: 76.7885,
    airportName: "Chandigarh International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Chandigarh International Airport serves Chandigarh and the neighbouring towns of Mohali and Panchkula, as well as parts of Punjab and Haryana.",
    demand:
      "Baisakhi, Diwali, Lohri and the winter wedding season are the peaks for Punjab and Haryana.",
  }),
  R({
    code: "GOP",
    slug: "gorakhpur",
    city: "Gorakhpur",
    country: "India",
    group: "North & East",
    lat: 26.7397,
    lon: 83.4497,
    airportName: "Gorakhpur Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Gorakhpur Airport serves Gorakhpur in eastern Uttar Pradesh and nearby districts, including travellers heading towards the Nepal border.",
    demand: "Chhath Puja, Diwali, Holi and Eid are the busiest periods for eastern Uttar Pradesh.",
  }),
  R({
    code: "JAI",
    slug: "jaipur",
    city: "Jaipur",
    country: "India",
    group: "North & East",
    lat: 26.8242,
    lon: 75.8122,
    airportName: "Jaipur International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Jaipur International Airport is at Sanganer, south of Jaipur, the capital of Rajasthan, which is also a tourism hub.",
    demand:
      "Diwali, Holi, Eid and the cooler winter months, when tourism to Rajasthan peaks, are the busiest times.",
  }),
  R({
    code: "CNN",
    slug: "kannur",
    city: "Kannur",
    country: "India",
    group: "Kerala",
    lat: 11.9186,
    lon: 75.5472,
    airportName: "Kannur International Airport",
    tz: "1 hour 30 minutes ahead of the UAE",
    currency: "Indian rupee (INR)",
    about:
      "Kannur International Airport is at Mattannur, inland from Kannur in northern Kerala, and opened in December 2018.",
    demand: "Onam, Vishu, Eid and the summer school break are the peaks for north Malabar.",
  }),
  R({
    code: "LHR",
    slug: "london",
    city: "London",
    country: "United Kingdom",
    group: "International",
    lat: 51.47,
    lon: -0.4543,
    airportName: "London Heathrow Airport",
    tz: "3 to 4 hours behind the UAE (varies with UK daylight saving)",
    currency: "Pound sterling (GBP)",
    about:
      "Heathrow is in west London and is the UK's largest international airport. London is also served by other airports such as Gatwick, which we can quote on request.",
    demand: "Summer, Christmas and the UAE school holidays are the busiest times for London.",
    visa: "uk",
  }),
  R({
    code: "IST",
    slug: "istanbul",
    city: "Istanbul",
    country: "Türkiye",
    group: "International",
    lat: 41.2753,
    lon: 28.7519,
    airportName: "Istanbul Airport",
    tz: "1 hour behind the UAE",
    currency: "Turkish lira (TRY)",
    about:
      "Istanbul Airport is on the European side of the city, north-west of the centre. The city's other main airport, Sabiha Gökçen, is on the Asian side.",
    demand:
      "Summer, Eid holidays and the spring and autumn shoulder seasons bring the most demand.",
    visa: "turkey",
  }),
  R({
    code: "TBS",
    slug: "tbilisi",
    city: "Tbilisi",
    country: "Georgia",
    group: "International",
    lat: 41.6692,
    lon: 44.9547,
    airportName: "Shota Rustaveli Tbilisi International Airport",
    tz: "same time as the UAE",
    currency: "Georgian lari (GEL)",
    about:
      "Shota Rustaveli Tbilisi International Airport serves Tbilisi, the capital of Georgia, and is the country's main international gateway.",
    demand: "Summer and the long UAE holiday weekends are the busiest times for Georgia.",
    visa: "georgia",
  }),
  R({
    code: "CAI",
    slug: "cairo",
    city: "Cairo",
    country: "Egypt",
    group: "International",
    lat: 30.1219,
    lon: 31.4056,
    airportName: "Cairo International Airport",
    tz: "1 to 2 hours behind the UAE (varies with Egypt's daylight saving)",
    currency: "Egyptian pound (EGP)",
    about:
      "Cairo International Airport is north-east of the city centre, in the Heliopolis area, and is Egypt's main international gateway.",
    demand: "Eid holidays, summer and the cooler winter months are the busiest times for Egypt.",
    visa: "egypt",
  }),
  R({
    code: "MNL",
    slug: "manila",
    city: "Manila",
    country: "Philippines",
    group: "International",
    lat: 14.5086,
    lon: 121.0194,
    airportName: "Ninoy Aquino International Airport",
    tz: "4 hours ahead of the UAE",
    currency: "Philippine peso (PHP)",
    about:
      "Ninoy Aquino International Airport serves Metro Manila and has several terminals, so confirm your terminal before you travel.",
    demand:
      "Christmas is the peak season for Philippines travel, with Holy Week and the summer school break also busy.",
  }),
  R({
    code: "DAC",
    slug: "dhaka",
    city: "Dhaka",
    country: "Bangladesh",
    group: "International",
    lat: 23.8433,
    lon: 90.3978,
    airportName: "Hazrat Shahjalal International Airport",
    tz: "2 hours ahead of the UAE",
    currency: "Bangladeshi taka (BDT)",
    about:
      "Hazrat Shahjalal International Airport is in the north of Dhaka and is Bangladesh's busiest airport.",
    demand:
      "Eid ul-Fitr and Eid ul-Adha create the sharpest demand spikes, so book those dates as early as you can.",
  }),
  R({
    code: "KHI",
    slug: "karachi",
    city: "Karachi",
    country: "Pakistan",
    group: "International",
    lat: 24.9065,
    lon: 67.1608,
    airportName: "Jinnah International Airport",
    tz: "1 hour ahead of the UAE",
    currency: "Pakistani rupee (PKR)",
    about:
      "Jinnah International Airport serves Karachi in Sindh and is Pakistan's busiest airport.",
    demand: "Eid holidays and the summer school break are the busiest times.",
  }),
];

export const routeBySlug = (slug: string) => routes.find((r) => r.slug === slug);
export const routePath = (r: RouteInfo) => `/flights/abu-dhabi-to-${r.slug}`;
export const routeSlugParam = (r: RouteInfo) => `abu-dhabi-to-${r.slug}`;
export const GROUP_ORDER: RouteGroup[] = [
  "Kerala",
  "North & East",
  "South & West",
  "International",
];
export const GROUP_LABEL: Record<RouteGroup, string> = {
  Kerala: "India – Kerala",
  "North & East": "India – North & East",
  "South & West": "India – South & West",
  International: "International",
};
