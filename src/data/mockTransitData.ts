import { City, Stop, Route, Bus, BusLocation } from '../types';

export const CITIES: City[] = [
  {
    id: 'indore',
    name: 'Indore',
    state: 'Madhya Pradesh',
    centerLat: 22.7196,
    centerLng: 75.8577,
    zoom: 13,
    transportAuthority: 'AICTSL (Atal Indore City Transport)',
    tagline: "India's Cleanest City Smart BRTS & City Bus Network",
    totalBuses: 142,
    activeRoutes: 24,
    onTimeRate: 94,
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    centerLat: 26.9124,
    centerLng: 75.7873,
    zoom: 13,
    transportAuthority: 'JCTSL (Jaipur City Transport Services)',
    tagline: 'Pink City Urban Mobility & Heritage Electric Corridors',
    totalBuses: 118,
    activeRoutes: 19,
    onTimeRate: 89,
  },
  {
    id: 'bhopal',
    name: 'Bhopal',
    state: 'Madhya Pradesh',
    centerLat: 23.2599,
    centerLng: 77.4126,
    zoom: 13,
    transportAuthority: 'BCLL (Bhopal City Link Limited / MyBus)',
    tagline: 'City of Lakes Low-Floor CNG & Electric Transit',
    totalBuses: 96,
    activeRoutes: 16,
    onTimeRate: 91,
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    state: 'Tamil Nadu',
    centerLat: 11.0168,
    centerLng: 76.9558,
    zoom: 13,
    transportAuthority: 'TNSTC (Coimbatore City Division)',
    tagline: 'Manchester of South India IT & Industrial Corridor Feeder',
    totalBuses: 110,
    activeRoutes: 22,
    onTimeRate: 93,
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    state: 'Uttar Pradesh',
    centerLat: 26.8467,
    centerLng: 80.9462,
    zoom: 13,
    transportAuthority: 'UPSRTC / LCTSL Urban Transport',
    tagline: 'Nawabi Heritage Corridor & Gomti Nagar Express Feeders',
    totalBuses: 135,
    activeRoutes: 21,
    onTimeRate: 88,
  }
];

export const STOPS: Stop[] = [
  // --- INDORE STOPS ---
  { id: 'ind-s1', cityId: 'indore', name: 'Rajwada Square', localName: 'राजवाड़ा चौक', lat: 22.7184, lng: 75.8550, zone: 'Central Heritage', amenities: ['Digital Display', 'Shelter', 'Ticket Counter'] },
  { id: 'ind-s2', cityId: 'indore', name: 'High Court / M.G. Road', localName: 'हाई कोर्ट / एम.जी. रोड', lat: 22.7210, lng: 75.8645, zone: 'Central Commercial', amenities: ['Digital Display', 'Shelter'] },
  { id: 'ind-s3', cityId: 'indore', name: 'Palasia Square', localName: 'पलासिया चौराहा', lat: 22.7245, lng: 75.8835, zone: 'East Zone', amenities: ['Digital Display', 'Shelter', 'CCTV', 'EV Charger'] },
  { id: 'ind-s4', cityId: 'indore', name: 'Industry House', localName: 'इंडस्ट्री हाउस', lat: 22.7330, lng: 75.8890, zone: 'East Zone', amenities: ['Shelter', 'Digital Display'] },
  { id: 'ind-s5', cityId: 'indore', name: 'LIG Square', localName: 'एल.आई.जी. चौराहा', lat: 22.7410, lng: 75.8915, zone: 'North-East Zone', amenities: ['Digital Display', 'Shelter', 'Wheelchair Ramp'] },
  { id: 'ind-s6', cityId: 'indore', name: 'Vijay Nagar Square', localName: 'विजय नगर चौराहा', lat: 22.7533, lng: 75.8937, zone: 'North Corridor Hub', amenities: ['BRTS Hub', 'Digital Display', 'Shelter', 'CCTV', 'Ticket Vending'] },
  { id: 'ind-s7', cityId: 'indore', name: 'Bhanwarkuan Tower', localName: 'भंवरकुआं टॉवर', lat: 22.6890, lng: 75.8640, zone: 'South University Hub', amenities: ['Shelter', 'Digital Display', 'Student Pass Counter'] },
  { id: 'ind-s8', cityId: 'indore', name: 'Navlakha Bus Terminal', localName: 'नवलखा टर्मिनल', lat: 22.7015, lng: 75.8750, zone: 'South-East Zone', amenities: ['Terminal Bay', 'Shelter', 'Digital Display'] },
  { id: 'ind-s9', cityId: 'indore', name: 'Geeta Bhawan Square', localName: 'गीता भवन चौराहा', lat: 22.7140, lng: 75.8810, zone: 'AB Road BRTS', amenities: ['BRTS Station', 'Automated Gates', 'Shelter'] },
  { id: 'ind-s10', cityId: 'indore', name: 'Indore Airport (Devi Ahilyabai)', localName: 'देवी अहिल्याबाई एयरपोर्ट', lat: 22.7225, lng: 75.8050, zone: 'West Aviation', amenities: ['AC Waiting Lounge', 'Luggage Assistance', 'Digital Display'] },
  { id: 'ind-s11', cityId: 'indore', name: 'Niranjanpur BRTS Depot', localName: 'निरंजनपुर बीआरटीएस डिपो', lat: 22.7780, lng: 75.8970, zone: 'North Terminal', amenities: ['Main BRTS Depot', 'EV Fast Charging', 'Shelter'] },
  { id: 'ind-s12', cityId: 'indore', name: 'Rajiv Gandhi Square', localName: 'राजीव गांधी चौराहा', lat: 22.6780, lng: 75.8620, zone: 'South BRTS Terminal', amenities: ['BRTS Terminal', 'Parking', 'Digital Display'] },

  // --- JAIPUR STOPS ---
  { id: 'jai-s1', cityId: 'jaipur', name: 'Mansarovar Metro Terminal', localName: 'मानसरोवर मेट्रो टर्मिनल', lat: 26.8580, lng: 75.7640, zone: 'South-West Hub', amenities: ['Metro Interchange', 'Digital Display', 'Shelter'] },
  { id: 'jai-s2', cityId: 'jaipur', name: 'Vaishali Nagar Circle', localName: 'वैशाली नगर सर्किल', lat: 26.8920, lng: 75.7480, zone: 'West Commercial', amenities: ['Shelter', 'Digital Display'] },
  { id: 'jai-s3', cityId: 'jaipur', name: 'Ajmeri Gate (M.I. Road)', localName: 'अजमेरी गेट (एम.आई. रोड)', lat: 26.9150, lng: 75.8180, zone: 'Heritage Wall City', amenities: ['Shelter', 'CCTV', 'Tourist Information'] },
  { id: 'jai-s4', cityId: 'jaipur', name: 'Badi Chaupar / Hawa Mahal', localName: 'बड़ी चौपड़ / हवा महल', lat: 26.9239, lng: 75.8267, zone: 'Heritage Core', amenities: ['Shelter', 'Digital Display', 'Metro Walkway'] },
  { id: 'jai-s5', cityId: 'jaipur', name: 'Jagatpura University Area', localName: 'जगतपुरा यूनिवर्सिटी', lat: 26.8320, lng: 75.8250, zone: 'South-East Zone', amenities: ['Digital Display', 'Shelter'] },
  { id: 'jai-s6', cityId: 'jaipur', name: 'Jaipur International Airport', localName: 'जयपुर इंटरनेशनल एयरपोर्ट', lat: 26.8289, lng: 75.8056, zone: 'Airport Sanganer', amenities: ['AC Lounge', 'Digital Display'] },
  { id: 'jai-s7', cityId: 'jaipur', name: 'Sitapura Industrial Area', localName: 'सीतापुरा इंडस्ट्रियल एरिया', lat: 26.7820, lng: 75.8450, zone: 'South Industrial Hub', amenities: ['Shelter', 'Digital Display'] },

  // --- BHOPAL STOPS ---
  { id: 'bho-s1', cityId: 'bhopal', name: 'Lalghati Square', localName: 'लालघाटी चौराहा', lat: 23.2840, lng: 77.3680, zone: 'North-West Entry', amenities: ['Shelter', 'Digital Display', 'CCTV'] },
  { id: 'bho-s2', cityId: 'bhopal', name: 'Bhopal Central Railway Station', localName: 'भोपाल सेंट्रल स्टेशन', lat: 23.2680, lng: 77.4100, zone: 'Old Bhopal Junction', amenities: ['Railway Interchange', 'Shelter', 'Digital Display'] },
  { id: 'bho-s3', cityId: 'bhopal', name: 'New Market (Roshanpura)', localName: 'न्यू मार्केट (रोशनपुरा)', lat: 23.2350, lng: 77.4010, zone: 'City Center Hub', amenities: ['Shopping Hub', 'Shelter', 'Digital Display'] },
  { id: 'bho-s4', cityId: 'bhopal', name: 'M.P. Nagar (Zone 1)', localName: 'एम.पी. नगर (जोन १)', lat: 23.2320, lng: 77.4330, zone: 'Commercial District', amenities: ['BRTS Corridor', 'Shelter', 'Digital Display'] },
  { id: 'bho-s5', cityId: 'bhopal', name: 'AIIMS Bhopal Hospital', localName: 'एम्स भोपाल हॉस्पिटल', lat: 23.2080, lng: 77.4580, zone: 'South-East Medical', amenities: ['Emergency Priority Stop', 'Shelter', 'Wheelchair Friendly'] },

  // --- COIMBATORE STOPS ---
  { id: 'cbe-s1', cityId: 'coimbatore', name: 'Gandhipuram Central Bus Stand', localName: 'காந்திபுரம் மத்திய பேருந்து நிலையம்', lat: 11.0175, lng: 76.9670, zone: 'Central Terminal', amenities: ['Multi-Bay Terminal', 'Digital Display', 'Shelter'] },
  { id: 'cbe-s2', cityId: 'coimbatore', name: 'RS Puram Head Post Office', localName: 'ஆர்.எஸ். புரம்', lat: 11.0110, lng: 76.9480, zone: 'West Commercial', amenities: ['Shelter', 'Digital Display'] },
  { id: 'cbe-s3', cityId: 'coimbatore', name: 'Peelamedu (PSG Tech)', localName: 'பீளமேடு (பிஎஸ்ஜி)', lat: 11.0280, lng: 77.0020, zone: 'Education Corridor', amenities: ['Student Hub', 'Digital Display', 'Shelter'] },
  { id: 'cbe-s4', cityId: 'coimbatore', name: 'Coimbatore Airport (CJB)', localName: 'கோயம்புத்தூர் விமான நிலையம்', lat: 11.0300, lng: 77.0430, zone: 'Aviation East', amenities: ['AC Lounge', 'Digital Display'] },
  { id: 'cbe-s5', cityId: 'coimbatore', name: 'Saravanampatti IT Park', localName: 'சரவணம்பட்டி ஐடி பார்க்', lat: 11.0820, lng: 76.9960, zone: 'North IT Hub', amenities: ['Tech Corridor Stop', 'Digital Display', 'Shelter'] },

  // --- LUCKNOW STOPS ---
  { id: 'lko-s1', cityId: 'lucknow', name: 'Charbagh Railway Station', localName: 'चारबाग रेलवे स्टेशन', lat: 26.8310, lng: 80.9220, zone: 'Transit Core', amenities: ['Railway & Metro Hub', 'Digital Display', 'Shelter'] },
  { id: 'lko-s2', cityId: 'lucknow', name: 'Hazratganj GPO Square', localName: 'हज़रतगंज जीपीओ', lat: 26.8520, lng: 80.9420, zone: 'Heritage Market', amenities: ['Heritage Shelter', 'Digital Display', 'CCTV'] },
  { id: 'lko-s3', cityId: 'lucknow', name: 'Gomti Nagar (Patrakar Puram)', localName: 'गोमती नगर (पत्रकार पुरम)', lat: 26.8580, lng: 80.9950, zone: 'East Modern Suburb', amenities: ['Shelter', 'Digital Display', 'Pass Counter'] },
  { id: 'lko-s4', cityId: 'lucknow', name: 'Polytechnic Crossing', localName: 'पॉलिटेक्निक चौराहा', lat: 26.8710, lng: 80.9850, zone: 'North-East Hub', amenities: ['Key Interchange', 'Shelter', 'Digital Display'] }
];

export const ROUTES: Route[] = [
  // --- INDORE ROUTES ---
  {
    id: 'route-ind-brts-1',
    routeNumber: 'iBus BRTS-1',
    cityId: 'indore',
    name: 'Niranjanpur ⇄ Rajiv Gandhi Square (Dedicated Corridor)',
    type: 'BRTS',
    originStopId: 'ind-s11',
    originName: 'Niranjanpur BRTS Depot',
    destinationStopId: 'ind-s12',
    destinationName: 'Rajiv Gandhi Square',
    frequencyMins: 5,
    operatingHours: '05:30 AM - 11:30 PM',
    fareRange: '₹10 - ₹35',
    isPopular: true,
    color: '#0284c7', // Sky Blue
    stops: [
      { stopId: 'ind-s11', name: 'Niranjanpur BRTS Depot', localName: 'निरंजनपुर डिपो', lat: 22.7780, lng: 75.8970, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'ind-s6', name: 'Vijay Nagar Square', localName: 'विजय नगर', lat: 22.7533, lng: 75.8937, order: 2, distanceKmFromStart: 2.8, typicalMinsFromPrev: 6 },
      { stopId: 'ind-s5', name: 'LIG Square', localName: 'एल.आई.जी. चौराहा', lat: 22.7410, lng: 75.8915, order: 3, distanceKmFromStart: 4.2, typicalMinsFromPrev: 4 },
      { stopId: 'ind-s4', name: 'Industry House', localName: 'इंडस्ट्री हाउस', lat: 22.7330, lng: 75.8890, order: 4, distanceKmFromStart: 5.3, typicalMinsFromPrev: 3 },
      { stopId: 'ind-s3', name: 'Palasia Square', localName: 'पलासिया चौराहा', lat: 22.7245, lng: 75.8835, order: 5, distanceKmFromStart: 6.6, typicalMinsFromPrev: 4 },
      { stopId: 'ind-s9', name: 'Geeta Bhawan Square', localName: 'गीता भवन', lat: 22.7140, lng: 75.8810, order: 6, distanceKmFromStart: 7.9, typicalMinsFromPrev: 3 },
      { stopId: 'ind-s8', name: 'Navlakha Bus Terminal', localName: 'नवलखा टर्मिनल', lat: 22.7015, lng: 75.8750, order: 7, distanceKmFromStart: 9.4, typicalMinsFromPrev: 4 },
      { stopId: 'ind-s7', name: 'Bhanwarkuan Tower', localName: 'भंवरकुआं टॉवर', lat: 22.6890, lng: 75.8640, order: 8, distanceKmFromStart: 11.2, typicalMinsFromPrev: 5 },
      { stopId: 'ind-s12', name: 'Rajiv Gandhi Square', localName: 'राजीव गांधी चौराहा', lat: 22.6780, lng: 75.8620, order: 9, distanceKmFromStart: 12.6, typicalMinsFromPrev: 4 }
    ],
    pathCoordinates: [
      [22.7780, 75.8970],
      [22.7660, 75.8950],
      [22.7533, 75.8937],
      [22.7470, 75.8925],
      [22.7410, 75.8915],
      [22.7330, 75.8890],
      [22.7245, 75.8835],
      [22.7140, 75.8810],
      [22.7015, 75.8750],
      [22.6890, 75.8640],
      [22.6780, 75.8620]
    ]
  },
  {
    id: 'route-ind-101a',
    routeNumber: '101-A',
    cityId: 'indore',
    name: 'Rajwada ⇄ Vijay Nagar (via High Court & Palasia)',
    type: 'City Regular',
    originStopId: 'ind-s1',
    originName: 'Rajwada Square',
    destinationStopId: 'ind-s6',
    destinationName: 'Vijay Nagar Square',
    frequencyMins: 8,
    operatingHours: '06:00 AM - 10:30 PM',
    fareRange: '₹10 - ₹25',
    isPopular: true,
    color: '#10b981', // Emerald Green
    stops: [
      { stopId: 'ind-s1', name: 'Rajwada Square', localName: 'राजवाड़ा', lat: 22.7184, lng: 75.8550, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'ind-s2', name: 'High Court / M.G. Road', localName: 'हाई कोर्ट', lat: 22.7210, lng: 75.8645, order: 2, distanceKmFromStart: 1.2, typicalMinsFromPrev: 4 },
      { stopId: 'ind-s3', name: 'Palasia Square', localName: 'पलासिया चौराहा', lat: 22.7245, lng: 75.8835, order: 3, distanceKmFromStart: 3.4, typicalMinsFromPrev: 6 },
      { stopId: 'ind-s4', name: 'Industry House', localName: 'इंडस्ट्री हाउस', lat: 22.7330, lng: 75.8890, order: 4, distanceKmFromStart: 4.6, typicalMinsFromPrev: 4 },
      { stopId: 'ind-s5', name: 'LIG Square', localName: 'एल.आई.जी.', lat: 22.7410, lng: 75.8915, order: 5, distanceKmFromStart: 5.7, typicalMinsFromPrev: 3 },
      { stopId: 'ind-s6', name: 'Vijay Nagar Square', localName: 'विजय नगर', lat: 22.7533, lng: 75.8937, order: 6, distanceKmFromStart: 7.2, typicalMinsFromPrev: 5 }
    ],
    pathCoordinates: [
      [22.7184, 75.8550],
      [22.7198, 75.8590],
      [22.7210, 75.8645],
      [22.7225, 75.8740],
      [22.7245, 75.8835],
      [22.7330, 75.8890],
      [22.7410, 75.8915],
      [22.7533, 75.8937]
    ]
  },
  {
    id: 'route-ind-ev-airport',
    routeNumber: 'EV-Airport Express',
    cityId: 'indore',
    name: 'Indore Airport ⇄ Vijay Nagar (via Rajwada & Palasia)',
    type: 'EV Express',
    originStopId: 'ind-s10',
    originName: 'Indore Airport (Devi Ahilyabai)',
    destinationStopId: 'ind-s6',
    destinationName: 'Vijay Nagar Square',
    frequencyMins: 15,
    operatingHours: '05:00 AM - 11:45 PM',
    fareRange: '₹30 - ₹60',
    isPopular: true,
    color: '#8b5cf6', // Purple
    stops: [
      { stopId: 'ind-s10', name: 'Indore Airport (Devi Ahilyabai)', localName: 'एयरपोर्ट', lat: 22.7225, lng: 75.8050, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'ind-s1', name: 'Rajwada Square', localName: 'राजवाड़ा', lat: 22.7184, lng: 75.8550, order: 2, distanceKmFromStart: 5.6, typicalMinsFromPrev: 14 },
      { stopId: 'ind-s3', name: 'Palasia Square', localName: 'पलासिया', lat: 22.7245, lng: 75.8835, order: 3, distanceKmFromStart: 9.0, typicalMinsFromPrev: 9 },
      { stopId: 'ind-s6', name: 'Vijay Nagar Square', localName: 'विजय नगर', lat: 22.7533, lng: 75.8937, order: 4, distanceKmFromStart: 12.8, typicalMinsFromPrev: 10 }
    ],
    pathCoordinates: [
      [22.7225, 75.8050],
      [22.7210, 75.8250],
      [22.7184, 75.8550],
      [22.7245, 75.8835],
      [22.7410, 75.8915],
      [22.7533, 75.8937]
    ]
  },

  // --- JAIPUR ROUTES ---
  {
    id: 'route-jai-9a',
    routeNumber: '9-A Express',
    cityId: 'jaipur',
    name: 'Mansarovar ⇄ Hawa Mahal (via M.I. Road)',
    type: 'City Regular',
    originStopId: 'jai-s1',
    originName: 'Mansarovar Metro Terminal',
    destinationStopId: 'jai-s4',
    destinationName: 'Badi Chaupar / Hawa Mahal',
    frequencyMins: 10,
    operatingHours: '06:00 AM - 10:30 PM',
    fareRange: '₹15 - ₹35',
    isPopular: true,
    color: '#ec4899', // Pink
    stops: [
      { stopId: 'jai-s1', name: 'Mansarovar Metro Terminal', localName: 'मानसरोवर', lat: 26.8580, lng: 75.7640, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'jai-s2', name: 'Vaishali Nagar Circle', localName: 'वैशाली नगर', lat: 26.8920, lng: 75.7480, order: 2, distanceKmFromStart: 4.8, typicalMinsFromPrev: 12 },
      { stopId: 'jai-s3', name: 'Ajmeri Gate (M.I. Road)', localName: 'अजमेरी गेट', lat: 26.9150, lng: 75.8180, order: 3, distanceKmFromStart: 10.4, typicalMinsFromPrev: 15 },
      { stopId: 'jai-s4', name: 'Badi Chaupar / Hawa Mahal', localName: 'हवा महल', lat: 26.9239, lng: 75.8267, order: 4, distanceKmFromStart: 12.1, typicalMinsFromPrev: 6 }
    ],
    pathCoordinates: [
      [26.8580, 75.7640],
      [26.8750, 75.7550],
      [26.8920, 75.7480],
      [26.9050, 75.7800],
      [26.9150, 75.8180],
      [26.9239, 75.8267]
    ]
  },
  {
    id: 'route-jai-ev-airport',
    routeNumber: 'AC-15 EV',
    cityId: 'jaipur',
    name: 'Jaipur Airport ⇄ Hawa Mahal (via Jagatpura)',
    type: 'EV Express',
    originStopId: 'jai-s6',
    originName: 'Jaipur International Airport',
    destinationStopId: 'jai-s4',
    destinationName: 'Badi Chaupar / Hawa Mahal',
    frequencyMins: 12,
    operatingHours: '05:30 AM - 11:00 PM',
    fareRange: '₹25 - ₹50',
    isPopular: true,
    color: '#06b6d4', // Cyan
    stops: [
      { stopId: 'jai-s6', name: 'Jaipur International Airport', localName: 'एयरपोर्ट', lat: 26.8289, lng: 75.8056, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'jai-s5', name: 'Jagatpura University Area', localName: 'जगतपुरा', lat: 26.8320, lng: 75.8250, order: 2, distanceKmFromStart: 3.2, typicalMinsFromPrev: 7 },
      { stopId: 'jai-s3', name: 'Ajmeri Gate (M.I. Road)', localName: 'अजमेरी गेट', lat: 26.9150, lng: 75.8180, order: 3, distanceKmFromStart: 11.5, typicalMinsFromPrev: 18 },
      { stopId: 'jai-s4', name: 'Badi Chaupar / Hawa Mahal', localName: 'हवा महल', lat: 26.9239, lng: 75.8267, order: 4, distanceKmFromStart: 13.2, typicalMinsFromPrev: 6 }
    ],
    pathCoordinates: [
      [26.8289, 75.8056],
      [26.8320, 75.8250],
      [26.8700, 75.8200],
      [26.9150, 75.8180],
      [26.9239, 75.8267]
    ]
  },

  // --- BHOPAL ROUTES ---
  {
    id: 'route-bho-tr1',
    routeNumber: 'TR-1 MyBus',
    cityId: 'bhopal',
    name: 'Lalghati ⇄ AIIMS Hospital (via M.P. Nagar)',
    type: 'BRTS',
    originStopId: 'bho-s1',
    originName: 'Lalghati Square',
    destinationStopId: 'bho-s5',
    destinationName: 'AIIMS Bhopal Hospital',
    frequencyMins: 7,
    operatingHours: '06:00 AM - 11:00 PM',
    fareRange: '₹12 - ₹35',
    isPopular: true,
    color: '#f59e0b', // Amber
    stops: [
      { stopId: 'bho-s1', name: 'Lalghati Square', localName: 'लालघाटी', lat: 23.2840, lng: 77.3680, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'bho-s2', name: 'Bhopal Central Railway Station', localName: 'भोपाल स्टेशन', lat: 23.2680, lng: 77.4100, order: 2, distanceKmFromStart: 5.1, typicalMinsFromPrev: 12 },
      { stopId: 'bho-s3', name: 'New Market (Roshanpura)', localName: 'न्यू मार्केट', lat: 23.2350, lng: 77.4010, order: 3, distanceKmFromStart: 9.3, typicalMinsFromPrev: 10 },
      { stopId: 'bho-s4', name: 'M.P. Nagar (Zone 1)', localName: 'एम.पी. नगर', lat: 23.2320, lng: 77.4330, order: 4, distanceKmFromStart: 12.8, typicalMinsFromPrev: 8 },
      { stopId: 'bho-s5', name: 'AIIMS Bhopal Hospital', localName: 'एम्स भोपाल', lat: 23.2080, lng: 77.4580, order: 5, distanceKmFromStart: 16.4, typicalMinsFromPrev: 10 }
    ],
    pathCoordinates: [
      [23.2840, 77.3680],
      [23.2750, 77.3900],
      [23.2680, 77.4100],
      [23.2480, 77.4050],
      [23.2350, 77.4010],
      [23.2320, 77.4330],
      [23.2200, 77.4450],
      [23.2080, 77.4580]
    ]
  },

  // --- COIMBATORE ROUTES ---
  {
    id: 'route-cbe-70',
    routeNumber: 'Route 70 Express',
    cityId: 'coimbatore',
    name: 'Gandhipuram ⇄ Coimbatore Airport (via Peelamedu)',
    type: 'City Regular',
    originStopId: 'cbe-s1',
    originName: 'Gandhipuram Central Bus Stand',
    destinationStopId: 'cbe-s4',
    destinationName: 'Coimbatore Airport (CJB)',
    frequencyMins: 9,
    operatingHours: '05:30 AM - 10:45 PM',
    fareRange: '₹10 - ₹30',
    isPopular: true,
    color: '#059669', // Emerald
    stops: [
      { stopId: 'cbe-s1', name: 'Gandhipuram Central Bus Stand', localName: 'காந்திபுரம்', lat: 11.0175, lng: 76.9670, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'cbe-s3', name: 'Peelamedu (PSG Tech)', localName: 'பீளமேடு', lat: 11.0280, lng: 77.0020, order: 2, distanceKmFromStart: 4.2, typicalMinsFromPrev: 11 },
      { stopId: 'cbe-s4', name: 'Coimbatore Airport (CJB)', localName: 'விமான நிலையம்', lat: 11.0300, lng: 77.0430, order: 3, distanceKmFromStart: 9.1, typicalMinsFromPrev: 13 }
    ],
    pathCoordinates: [
      [11.0175, 76.9670],
      [11.0210, 76.9850],
      [11.0280, 77.0020],
      [11.0290, 77.0250],
      [11.0300, 77.0430]
    ]
  },

  // --- LUCKNOW ROUTES ---
  {
    id: 'route-lko-104',
    routeNumber: '104 Gomti Express',
    cityId: 'lucknow',
    name: 'Charbagh Station ⇄ Gomti Nagar (via Hazratganj)',
    type: 'City Regular',
    originStopId: 'lko-s1',
    originName: 'Charbagh Railway Station',
    destinationStopId: 'lko-s3',
    destinationName: 'Gomti Nagar (Patrakar Puram)',
    frequencyMins: 8,
    operatingHours: '06:00 AM - 11:00 PM',
    fareRange: '₹15 - ₹35',
    isPopular: true,
    color: '#6366f1', // Indigo
    stops: [
      { stopId: 'lko-s1', name: 'Charbagh Railway Station', localName: 'चारबाग स्टेशन', lat: 26.8310, lng: 80.9220, order: 1, distanceKmFromStart: 0, typicalMinsFromPrev: 0 },
      { stopId: 'lko-s2', name: 'Hazratganj GPO Square', localName: 'हज़रतगंज', lat: 26.8520, lng: 80.9420, order: 2, distanceKmFromStart: 3.5, typicalMinsFromPrev: 9 },
      { stopId: 'lko-s4', name: 'Polytechnic Crossing', localName: 'पॉलिटेक्निक', lat: 26.8710, lng: 80.9850, order: 3, distanceKmFromStart: 8.8, typicalMinsFromPrev: 14 },
      { stopId: 'lko-s3', name: 'Gomti Nagar (Patrakar Puram)', localName: 'गोमती नगर', lat: 26.8580, lng: 80.9950, order: 4, distanceKmFromStart: 11.2, typicalMinsFromPrev: 7 }
    ],
    pathCoordinates: [
      [26.8310, 80.9220],
      [26.8420, 80.9310],
      [26.8520, 80.9420],
      [26.8650, 80.9650],
      [26.8710, 80.9850],
      [26.8580, 80.9950]
    ]
  }
];

export const INITIAL_BUSES: Bus[] = [
  // --- INDORE BRTS FLEET ---
  {
    id: 'bus-ind-brts-01',
    busNumber: 'MP-09-FA-2024',
    displayNumber: 'iBus BRTS-1',
    routeId: 'route-ind-brts-1',
    cityId: 'indore',
    vehicleType: 'AC Electric',
    capacity: 65,
    currentOccupancy: 'Medium (Standing)',
    occupancyPercent: 54,
    status: 'in_transit',
    delayMinutes: 0,
    driverName: 'Rajesh Sharma',
    driverContact: '+91 98260 11234',
    direction: 'forward',
    isAc: true,
    baseFare: 10,
    lastUpdated: Date.now() - 3000
  },
  {
    id: 'bus-ind-brts-02',
    busNumber: 'MP-09-FA-2029',
    displayNumber: 'iBus BRTS-1',
    routeId: 'route-ind-brts-1',
    cityId: 'indore',
    vehicleType: 'AC Electric',
    capacity: 65,
    currentOccupancy: 'Low (Seats Avail)',
    occupancyPercent: 32,
    status: 'approaching_stop',
    delayMinutes: 2,
    driverName: 'Vikram Yadav',
    driverContact: '+91 94250 88712',
    direction: 'forward',
    isAc: true,
    baseFare: 10,
    lastUpdated: Date.now() - 1500
  },
  {
    id: 'bus-ind-101a-01',
    busNumber: 'MP-09-TR-4501',
    displayNumber: '101-A',
    routeId: 'route-ind-101a',
    cityId: 'indore',
    vehicleType: 'CNG Low-Floor',
    capacity: 45,
    currentOccupancy: 'High (Crowded)',
    occupancyPercent: 88,
    status: 'in_transit',
    delayMinutes: 4,
    driverName: 'Suresh Chouhan',
    driverContact: '+91 97520 33419',
    direction: 'forward',
    isAc: false,
    baseFare: 10,
    lastUpdated: Date.now() - 2000
  },
  {
    id: 'bus-ind-101a-02',
    busNumber: 'MP-09-TR-4518',
    displayNumber: '101-A',
    routeId: 'route-ind-101a',
    cityId: 'indore',
    vehicleType: 'CNG Low-Floor',
    capacity: 45,
    currentOccupancy: 'Low (Seats Avail)',
    occupancyPercent: 24,
    status: 'on_time',
    delayMinutes: 0,
    driverName: 'Anand Patel',
    driverContact: '+91 98930 45678',
    direction: 'forward',
    isAc: false,
    baseFare: 10,
    lastUpdated: Date.now() - 4000
  },
  {
    id: 'bus-ind-ev-airport-01',
    busNumber: 'MP-09-EV-8800',
    displayNumber: 'EV-Airport',
    routeId: 'route-ind-ev-airport',
    cityId: 'indore',
    vehicleType: 'AC Electric',
    capacity: 40,
    currentOccupancy: 'Low (Seats Avail)',
    occupancyPercent: 38,
    status: 'on_time',
    delayMinutes: 0,
    driverName: 'Dharmendra Joshi',
    driverContact: '+91 91110 54321',
    direction: 'forward',
    isAc: true,
    baseFare: 30,
    lastUpdated: Date.now() - 1000
  },

  // --- JAIPUR FLEET ---
  {
    id: 'bus-jai-9a-01',
    busNumber: 'RJ-14-PC-1902',
    displayNumber: '9-A',
    routeId: 'route-jai-9a',
    cityId: 'jaipur',
    vehicleType: 'Diesel Standard',
    capacity: 50,
    currentOccupancy: 'High (Crowded)',
    occupancyPercent: 82,
    status: 'delayed',
    delayMinutes: 6,
    driverName: 'Gopal Singh Rathore',
    driverContact: '+91 94140 22910',
    direction: 'forward',
    isAc: false,
    baseFare: 15,
    lastUpdated: Date.now() - 2500
  },
  {
    id: 'bus-jai-ev-01',
    busNumber: 'RJ-14-EV-0404',
    displayNumber: 'AC-15 EV',
    routeId: 'route-jai-ev-airport',
    cityId: 'jaipur',
    vehicleType: 'AC Electric',
    capacity: 42,
    currentOccupancy: 'Medium (Standing)',
    occupancyPercent: 60,
    status: 'on_time',
    delayMinutes: 1,
    driverName: 'Mohan Lal Meena',
    driverContact: '+91 98290 87654',
    direction: 'forward',
    isAc: true,
    baseFare: 25,
    lastUpdated: Date.now() - 3200
  },

  // --- BHOPAL FLEET ---
  {
    id: 'bus-bho-tr1-01',
    busNumber: 'MP-04-HE-7012',
    displayNumber: 'TR-1',
    routeId: 'route-bho-tr1',
    cityId: 'bhopal',
    vehicleType: 'CNG Low-Floor',
    capacity: 55,
    currentOccupancy: 'Medium (Standing)',
    occupancyPercent: 68,
    status: 'in_transit',
    delayMinutes: 0,
    driverName: 'Amit Saxena',
    driverContact: '+91 98270 65432',
    direction: 'forward',
    isAc: true,
    baseFare: 12,
    lastUpdated: Date.now() - 1800
  },

  // --- COIMBATORE FLEET ---
  {
    id: 'bus-cbe-70-01',
    busNumber: 'TN-38-N-3401',
    displayNumber: 'Route 70',
    routeId: 'route-cbe-70',
    cityId: 'coimbatore',
    vehicleType: 'Diesel Standard',
    capacity: 52,
    currentOccupancy: 'Low (Seats Avail)',
    occupancyPercent: 40,
    status: 'on_time',
    delayMinutes: 0,
    driverName: 'K. Murugesan',
    driverContact: '+91 94430 19283',
    direction: 'forward',
    isAc: false,
    baseFare: 10,
    lastUpdated: Date.now() - 2200
  },

  // --- LUCKNOW FLEET ---
  {
    id: 'bus-lko-104-01',
    busNumber: 'UP-32-BN-8991',
    displayNumber: '104 Gomti',
    routeId: 'route-lko-104',
    cityId: 'lucknow',
    vehicleType: 'AC Electric',
    capacity: 48,
    currentOccupancy: 'Medium (Standing)',
    occupancyPercent: 55,
    status: 'on_time',
    delayMinutes: 2,
    driverName: 'Rameshwar Pandey',
    driverContact: '+91 99190 44556',
    direction: 'forward',
    isAc: true,
    baseFare: 15,
    lastUpdated: Date.now() - 1900
  }
];

export const INITIAL_BUS_LOCATIONS: Record<string, BusLocation> = {
  'bus-ind-brts-01': {
    id: 'loc-ind-brts-01',
    busId: 'bus-ind-brts-01',
    lat: 22.7330,
    lng: 75.8890,
    bearing: 195,
    speedKmh: 34,
    timestamp: Date.now(),
    nextStopId: 'ind-s3',
    nextStopName: 'Palasia Square',
    nextStopIndex: 4,
    etaNextStopSeconds: 145,
    stopsRemaining: 5,
    currentStopIndex: 3,
    distanceToNextStopMeters: 1300,
    progressBetweenStops: 0.45,
    simulated: true
  },
  'bus-ind-brts-02': {
    id: 'loc-ind-brts-02',
    busId: 'bus-ind-brts-02',
    lat: 22.7710,
    lng: 75.8958,
    bearing: 185,
    speedKmh: 28,
    timestamp: Date.now(),
    nextStopId: 'ind-s6',
    nextStopName: 'Vijay Nagar Square',
    nextStopIndex: 1,
    etaNextStopSeconds: 85,
    stopsRemaining: 8,
    currentStopIndex: 0,
    distanceToNextStopMeters: 750,
    progressBetweenStops: 0.72,
    simulated: true
  },
  'bus-ind-101a-01': {
    id: 'loc-ind-101a-01',
    busId: 'bus-ind-101a-01',
    lat: 22.7230,
    lng: 75.8770,
    bearing: 78,
    speedKmh: 22,
    timestamp: Date.now(),
    nextStopId: 'ind-s3',
    nextStopName: 'Palasia Square',
    nextStopIndex: 2,
    etaNextStopSeconds: 190,
    stopsRemaining: 4,
    currentStopIndex: 1,
    distanceToNextStopMeters: 800,
    progressBetweenStops: 0.65,
    simulated: true
  },
  'bus-ind-101a-02': {
    id: 'loc-ind-101a-02',
    busId: 'bus-ind-101a-02',
    lat: 22.7188,
    lng: 75.8565,
    bearing: 65,
    speedKmh: 18,
    timestamp: Date.now(),
    nextStopId: 'ind-s2',
    nextStopName: 'High Court / M.G. Road',
    nextStopIndex: 1,
    etaNextStopSeconds: 230,
    stopsRemaining: 5,
    currentStopIndex: 0,
    distanceToNextStopMeters: 1050,
    progressBetweenStops: 0.15,
    simulated: true
  },
  'bus-ind-ev-airport-01': {
    id: 'loc-ind-ev-airport-01',
    busId: 'bus-ind-ev-airport-01',
    lat: 22.7218,
    lng: 75.8350,
    bearing: 92,
    speedKmh: 42,
    timestamp: Date.now(),
    nextStopId: 'ind-s1',
    nextStopName: 'Rajwada Square',
    nextStopIndex: 1,
    etaNextStopSeconds: 310,
    stopsRemaining: 3,
    currentStopIndex: 0,
    distanceToNextStopMeters: 2200,
    progressBetweenStops: 0.48,
    simulated: true
  },

  // JAIPUR
  'bus-jai-9a-01': {
    id: 'loc-jai-9a-01',
    busId: 'bus-jai-9a-01',
    lat: 26.8990,
    lng: 75.7680,
    bearing: 60,
    speedKmh: 24,
    timestamp: Date.now(),
    nextStopId: 'jai-s3',
    nextStopName: 'Ajmeri Gate (M.I. Road)',
    nextStopIndex: 2,
    etaNextStopSeconds: 420,
    stopsRemaining: 2,
    currentStopIndex: 1,
    distanceToNextStopMeters: 4500,
    progressBetweenStops: 0.35,
    simulated: true
  },
  'bus-jai-ev-01': {
    id: 'loc-jai-ev-01',
    busId: 'bus-jai-ev-01',
    lat: 26.8500,
    lng: 75.8220,
    bearing: 355,
    speedKmh: 36,
    timestamp: Date.now(),
    nextStopId: 'jai-s3',
    nextStopName: 'Ajmeri Gate (M.I. Road)',
    nextStopIndex: 2,
    etaNextStopSeconds: 360,
    stopsRemaining: 2,
    currentStopIndex: 1,
    distanceToNextStopMeters: 6200,
    progressBetweenStops: 0.30,
    simulated: true
  },

  // BHOPAL
  'bus-bho-tr1-01': {
    id: 'loc-bho-tr1-01',
    busId: 'bus-bho-tr1-01',
    lat: 23.2420,
    lng: 77.4180,
    bearing: 120,
    speedKmh: 31,
    timestamp: Date.now(),
    nextStopId: 'bho-s4',
    nextStopName: 'M.P. Nagar (Zone 1)',
    nextStopIndex: 3,
    etaNextStopSeconds: 160,
    stopsRemaining: 2,
    currentStopIndex: 2,
    distanceToNextStopMeters: 1800,
    progressBetweenStops: 0.52,
    simulated: true
  },

  // COIMBATORE
  'bus-cbe-70-01': {
    id: 'loc-cbe-70-01',
    busId: 'bus-cbe-70-01',
    lat: 11.0250,
    lng: 76.9940,
    bearing: 68,
    speedKmh: 38,
    timestamp: Date.now(),
    nextStopId: 'cbe-s3',
    nextStopName: 'Peelamedu (PSG Tech)',
    nextStopIndex: 1,
    etaNextStopSeconds: 110,
    stopsRemaining: 2,
    currentStopIndex: 0,
    distanceToNextStopMeters: 900,
    progressBetweenStops: 0.80,
    simulated: true
  },

  // LUCKNOW
  'bus-lko-104-01': {
    id: 'loc-lko-104-01',
    busId: 'bus-lko-104-01',
    lat: 26.8590,
    lng: 80.9630,
    bearing: 45,
    speedKmh: 27,
    timestamp: Date.now(),
    nextStopId: 'lko-s4',
    nextStopName: 'Polytechnic Crossing',
    nextStopIndex: 2,
    etaNextStopSeconds: 290,
    stopsRemaining: 2,
    currentStopIndex: 1,
    distanceToNextStopMeters: 2900,
    progressBetweenStops: 0.40,
    simulated: true
  }
};
