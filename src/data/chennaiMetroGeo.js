// Chennai Metro Rail Network GIS Geographic Data
// High-Precision WGS84 Coordinates matching Google Maps & CMRL Master Plan

export const METRO_LINES_GEO = {
  line1: {
    id: '01',
    name: 'Blue Line (Line 01)',
    color: '#2563eb',
    accentColor: '#1d4ed8',
    terminalStart: 'Wimco Nagar Depot',
    terminalEnd: 'Chennai International Airport',
    strokeWeight: 5,
    // High-precision road and viaduct alignment waypoints matching official GPS survey
    routeTrack: [
      [13.184418205777902, 80.30912468385881], // 1. Wimco Nagar Depot Metro
      [13.179393586082554, 80.30808398671859], // 2. Wimco Nagar Metro
      [13.172591330092848, 80.30543559794044], // 3. Thiruvotriyur Metro
      [13.160170952362527, 80.30288479366573], // 4. Thiruvotriyur Theradi Metro
      [13.151218488825101, 80.29968238628882], // 5. Kaladipet Metro
      [13.14373118156529, 80.2965716574539],   // 6. Tollgate Metro
      [13.135034590827527, 80.29338414949089], // 7. New Washermenpet Metro
      [13.123894776133076, 80.28868179366509], // 8. Tondiarpet Metro
      [13.11606, 80.2848],                     // Sir Theagaraya College Metro
      [13.108303998623798, 80.28098751238096], // 9. Washermenpet Metro
      [13.095312384863131, 80.2864070592976],  // 10. Mannadi Metro
      [13.08768659163772, 80.28539658997627],  // 11. High Court Metro
      [13.0845, 80.2790],                      // Central approach curve
      [13.081527011772575, 80.27284908692344], // 12. Puratchi Thalaivar Dr. M.G.R Central (Interchange)
      [13.0750, 80.2730],                      // Park Town / Anna Salai entry
      [13.069650634519684, 80.27273026726014], // 13. Government Estate Metro
      [13.06462769856435, 80.26644586298565],  // 14. LIC Metro
      [13.058564715042861, 80.25890363415077], // 15. Thousand Lights Metro
      [13.044692939256084, 80.24797925192036], // 16. AG-DMS Metro
      [13.03733207656281, 80.24667834606869],  // 17. Teynampet Metro
      [13.031984581685972, 80.24145121685753], // 18. Nandanam Metro
      [13.0237352187598, 80.22847469713926],   // 19. Saidapet Metro
      [13.014516520846234, 80.22381250758959], // 20. Little Mount Metro
      [13.009326478030003, 80.21307926629568], // 21. Guindy Metro
      [13.004236360880492, 80.20148595034188], // 22. Arignar Anna Alandur Metro (Interchange)
      [12.999934257145593, 80.19400572764813], // 23. OTA - Nanganallur Road Metro
      [12.9930, 80.1845],                      // GST Road viaduct
      [12.987751623754209, 80.17640109764017], // 24. Meenambakkam Metro
      [12.9840, 80.1700],                      // GST Road
      [12.980893574989697, 80.16415260608584]  // 25. Chennai International Airport Metro
    ],
    stations: [
      {
        id: 'SWD',
        name: 'Wimco Nagar Depot',
        lat: 13.184418205777902,
        lng: 80.30912468385881,
        type: 'elevated',
        parking: true,
        landmarks: ['CMRL Depot 2', 'Ennore Expressway', 'Tiruvottiyur High Road'],
        busConnections: ['Wimco Depot MTC Terminus (Routes 1A, 28B, 56D)']
      },
      {
        id: 'SWN',
        name: 'Wimco Nagar',
        lat: 13.179393586082554,
        lng: 80.30808398671859,
        type: 'elevated',
        parking: true,
        landmarks: ['Wimco Railway Station', 'WIMCO Matches Heritage Campus'],
        busConnections: ['Wimco Nagar Bus Stop (Routes 1, 6D, 28)']
      },
      {
        id: 'STV',
        name: 'Thiruvottiyur',
        lat: 13.172591330092848,
        lng: 80.30543559794044,
        type: 'elevated',
        parking: true,
        landmarks: ['Thyagaraja Swamy Temple', 'Thiruvottiyur Market'],
        busConnections: ['Thiruvottiyur Bus Stand (Routes 1C, 8B, 56C)']
      },
      {
        id: 'STT',
        name: 'Thiruvottiyur Theradi',
        lat: 13.160170952362527,
        lng: 80.30288479366573,
        type: 'elevated',
        parking: true,
        landmarks: ['Theradi Chariot Junction', 'Raja Kadai'],
        busConnections: ['Theradi Stop (Routes 1, 28A)']
      },
      {
        id: 'SKP',
        name: 'Kaladipet',
        lat: 13.151218488825101,
        lng: 80.29968238628882,
        type: 'elevated',
        parking: true,
        landmarks: ['Kaladipet Market', 'Thangal Lake Park'],
        busConnections: ['Kaladipet Bus Stop (Routes 6A, 8A)']
      },
      {
        id: 'STG',
        name: 'Tollgate',
        lat: 13.14373118156529,
        lng: 80.2965716574539,
        type: 'elevated',
        parking: true,
        landmarks: ['Old Tollgate Plaza', 'Kasimedu Fishery Harbour Access'],
        busConnections: ['Tollgate MTC Depot (Routes 1, 4, 10, 56)']
      },
      {
        id: 'SNW',
        name: 'New Washermenpet',
        lat: 13.135034590827527,
        lng: 80.29338414949089,
        type: 'elevated',
        parking: true,
        landmarks: ['Cross Road Junction', 'Stanley Hospital Annexe'],
        busConnections: ['New Washermenpet Bus Stop (Routes 28, 44)']
      },
      {
        id: 'STR',
        name: 'Tondiarpet',
        lat: 13.123894776133076,
        lng: 80.28868179366509,
        type: 'elevated',
        parking: true,
        landmarks: ['Tondiarpet Market', 'Apollo Hospital Tondiarpet'],
        busConnections: ['Tondiarpet Bus Stand (Routes 8B, 38, 56P)']
      },
      {
        id: 'STC',
        name: 'Sir Theagaraya College',
        lat: 13.11606,
        lng: 80.2848,
        type: 'elevated',
        parking: true,
        landmarks: ['Sir Theagaraya College Campus', 'Old Washermanpet Clock Tower'],
        busConnections: ['Theagaraya College Bus Stop (Routes 1A, 28)']
      },
      {
        id: 'SWA',
        name: 'Washermanpet',
        lat: 13.108303998623798,
        lng: 80.28098751238096,
        type: 'underground',
        parking: true,
        landmarks: ['Washermanpet Suburban Railway Station', 'Mint Clock Tower'],
        busConnections: ['Washermanpet Junction (Routes 1C, 33, 44, 57)']
      },
      {
        id: 'SMA',
        name: 'Mannadi',
        lat: 13.095312384863131,
        lng: 80.2864070592976,
        type: 'underground',
        parking: true,
        landmarks: ['Kachaleeswarar Temple', 'Armenian Street', 'Harbour Port Gate 1'],
        busConnections: ['Mannadi Post Office Stop (Routes 8, 21, 33)']
      },
      {
        id: 'SHC',
        name: 'High Court',
        lat: 13.08768659163772,
        lng: 80.28539658997627,
        type: 'underground',
        parking: true,
        landmarks: ['Madras High Court', 'Parrys Corner', 'Chennai Port Trust'],
        busConnections: ['Broadway MTC Bus Terminus (Major city feeder hub)']
      },
      {
        id: 'SCC1',
        name: 'Puratchi Thalaivar Dr. M.G. Ramachandran Central',
        lat: 13.081527011772575,
        lng: 80.27284908692344,
        type: 'underground',
        interchange: ['01', '02'],
        parking: true,
        hasEV: true,
        landmarks: ['Chennai Central Railway Station', 'Ripon Building (GCC HQ)', 'Park Town Station', 'Southern Railway HQ'],
        busConnections: ['Central Bus Stop (All primary routes including 11G, 18A, 21G, 27B, 40A)']
      },
      {
        id: 'SGE',
        name: 'Government Estate',
        lat: 13.069650634519684,
        lng: 80.27273026726014,
        type: 'underground',
        parking: true,
        landmarks: ['Omandurar Multi-Speciality Hospital', 'Tamil Nadu Assembly Annexe', 'Kalaivanar Arangam'],
        busConnections: ['Government Estate Bus Stop (Routes 2A, 18, 21, 22)']
      },
      {
        id: 'SLI',
        name: 'LIC',
        lat: 13.06462769856435,
        lng: 80.26644586298565,
        type: 'underground',
        parking: true,
        landmarks: ['Historic LIC Building', 'Higginbothams (Oldest Bookstore)', 'Spencer Plaza'],
        busConnections: ['LIC Mount Road Bus Stop (Major Anna Salai artery)']
      },
      {
        id: 'STL',
        name: 'Thousand Lights',
        lat: 13.058564715042861,
        lng: 80.25890363415077,
        type: 'underground',
        parking: true,
        landmarks: ['Thousand Lights Mosque', 'US Consulate General', 'Apollo Greams Road'],
        busConnections: ['Thousand Lights Bus Stop (Routes 11G, 18, 23C)']
      },
      {
        id: 'SGM',
        name: 'AG-DMS',
        lat: 13.044692939256084,
        lng: 80.24797925192036,
        type: 'underground',
        parking: true,
        landmarks: ['Directorate of Medical Services (DMS)', 'Auditor General Office', 'Semmozhi Poonga (Botanical Garden)'],
        busConnections: ['DMS Bus Stop (Routes 11, 18A, 23C, 29N)']
      },
      {
        id: 'STE',
        name: 'Teynampet',
        lat: 13.03733207656281,
        lng: 80.24667834606869,
        type: 'underground',
        parking: true,
        landmarks: ['SIET College for Women', 'Eldams Road Junction', 'Anna Arivalayam'],
        busConnections: ['Teynampet Signal Bus Stop (Routes 18, 21, 45B)']
      },
      {
        id: 'SCR',
        name: 'Nandanam',
        lat: 13.031984581685972,
        lng: 80.24145121685753,
        type: 'underground',
        parking: true,
        landmarks: ['YMCA Grounds (Chennai Book Fair)', 'Nandanam Arts College', 'TIDCO Tower'],
        busConnections: ['Nandanam Signal Bus Stop (Routes 18A, 23C, 51, 52)']
      },
      {
        id: 'SSA',
        name: 'Saidapet',
        lat: 13.0237352187598,
        lng: 80.22847469713926,
        type: 'underground',
        parking: true,
        landmarks: ['Saidapet Court', 'Saidapet Suburban Railway', 'Panagal Building'],
        busConnections: ['Saidapet Bus Terminus (Routes 5E, 18, 19, 29C)']
      },
      {
        id: 'SLM',
        name: 'Little Mount',
        lat: 13.014516520846234,
        lng: 80.22381250758959,
        type: 'elevated',
        parking: true,
        landmarks: ['Little Mount Shrine', 'Maraimalai Adigalar Bridge', 'Raj Bhavan Gate'],
        busConnections: ['Little Mount Bus Stop (Routes 19B, 21H, 47)']
      },
      {
        id: 'SGU',
        name: 'Guindy',
        lat: 13.009326478030003,
        lng: 80.21307926629568,
        type: 'elevated',
        parking: true,
        hasEV: true,
        landmarks: ['Guindy Railway Station', 'Guindy Industrial Estate', 'Guindy National Park', 'Race Course'],
        busConnections: ['Guindy Bus Stand & Railway Feeder (Key south transit node)']
      },
      {
        id: 'SAL1',
        name: 'Arignar Anna Alandur',
        lat: 13.004236360880492,
        lng: 80.20148595034188,
        type: 'elevated',
        interchange: ['01', '02'],
        parking: true,
        hasEV: true,
        landmarks: ['Kathipara Cloverleaf Flyover', 'St. Thomas Mount Cantonment', 'Hilton Chennai'],
        busConnections: ['Alandur Cement Road Stop & Kathipara Bus Bay']
      },
      {
        id: 'SOT',
        name: 'OTA - Nanganallur Road',
        lat: 12.999934257145593,
        lng: 80.19400572764813,
        type: 'elevated',
        parking: true,
        hasEV: true,
        landmarks: ['Officers Training Academy (OTA)', 'Anjaneyar Temple Nanganallur', 'Pazhavanthangal Station'],
        busConnections: ['OTA Bus Stop (Routes 18, 52, 70)']
      },
      {
        id: 'SME',
        name: 'Meenambakkam',
        lat: 12.987751623754209,
        lng: 80.17640109764017,
        type: 'elevated',
        parking: true,
        hasEV: true,
        landmarks: ['Meenambakkam Cargo Terminal', 'Airports Authority of India Regional HQ', 'Jain College'],
        busConnections: ['Meenambakkam Bus Stop (Routes 18A, 70, 114)']
      },
      {
        id: 'SAP',
        name: 'Chennai International Airport',
        lat: 12.980893574989697,
        lng: 80.16415260608584,
        type: 'elevated',
        parking: true,
        hasEV: true,
        landmarks: ['Terminal 1 (Domestic)', 'Terminal 2 (International)', 'TISHA Multi-Level Car Parking'],
        busConnections: ['Airport Bus Bay (Volvo B9R Express, Routes 18E, G18)']
      }
    ]
  },

  line2: {
    id: '02',
    name: 'Green Line (Line 02)',
    color: '#059669',
    accentColor: '#047857',
    terminalStart: 'Puratchi Thalaivar Central',
    terminalEnd: 'St. Thomas Mount',
    strokeWeight: 5,
    // Exact road and viaduct alignment waypoints along EVR Periyar Salai, 2nd Ave & 100 Feet Rd
    routeTrack: [
      [13.081527011772575, 80.27284908692344], // Puratchi Thalaivar Central (Interchange)
      [13.0805, 80.2680], // Gandhi-Irwin Rd junction
      [13.0791, 80.2611], // Egmore Metro
      [13.0788, 80.2501], // Nehru Park Metro
      [13.0775, 80.2429], // Kilpauk Medical College Metro
      [13.0755, 80.2329], // Pachaiyappa's College Metro
      [13.0772, 80.2280], // EVR High Rd / Shenoy entry
      [13.0788, 80.2251], // Shenoy Nagar Metro
      [13.0815, 80.2225], // 2nd Avenue curve
      [13.0846, 80.2194], // Anna Nagar East Metro (Roundtana)
      [13.0850, 80.2087], // Anna Nagar Tower Metro
      [13.0852, 80.2000], // Thirumangalam Metro (Turns 90° south onto 100 Feet Road)
      [13.0805, 80.1965], // 100 Feet Road
      [13.0736, 80.1948], // Koyambedu Metro (Market & Depot)
      [13.0700, 80.2010], // 100 Feet Road curve
      [13.0684, 80.2063], // Puratchi Thalaivi Dr. J. Jayalalithaa CMBT Metro
      [13.0622, 80.2117], // Arumbakkam Metro
      [13.0505, 80.2121], // Vadapalani Metro (Interchange with Corridor 04 on Arcot Rd)
      [13.0355, 80.2113], // Ashok Nagar Metro (Ashok Pillar)
      [13.0270, 80.2090], // 100 Feet Road / Kasi Bridge
      [13.0171, 80.2053], // Ekkattuthangal Metro (Olympia Tech Park)
      [13.0090, 80.2030], // Kathipara approach
      [13.004236360880492, 80.20148595034188], // Arignar Anna Alandur Metro (Interchange)
      [12.9985, 80.2005], // Medavakkam Main Rd viaduct approach
      [12.9960, 80.2008]  // St. Thomas Mount Metro (Terminal)
    ],
    stations: [
      {
        id: 'SCC2',
        name: 'Puratchi Thalaivar Dr. M.G. Ramachandran Central',
        lat: 13.081527011772575,
        lng: 80.27284908692344,
        type: 'underground',
        interchange: ['01', '02'],
        parking: true,
        hasEV: true,
        landmarks: ['Chennai Central Railway Station', 'Ripon Building', 'Government General Hospital'],
        busConnections: ['Central Bus Stop (Network-wide connectivity)']
      },
      {
        id: 'SEG',
        name: 'Egmore',
        lat: 13.0791,
        lng: 80.2611,
        type: 'underground',
        parking: true,
        landmarks: ['Chennai Egmore Terminus', 'Government Museum & Art Gallery', 'Connemara Public Library'],
        busConnections: ['Egmore Railway Station Bus Stand (Routes 17D, 27B, 29B)']
      },
      {
        id: 'SNP',
        name: 'Nehru Park',
        lat: 13.0788,
        lng: 80.2501,
        type: 'underground',
        parking: true,
        landmarks: ['Nehru Park Playground', 'Poonamallee High Road Medical Corridor', 'Sangam Cinemas'],
        busConnections: ['Nehru Park Bus Stop (Routes 15, 27C, 53)']
      },
      {
        id: 'SKM',
        name: 'Kilpauk Medical College',
        lat: 13.0775,
        lng: 80.2429,
        type: 'underground',
        parking: true,
        landmarks: ['Kilpauk Medical College (KMC)', 'Bhavan Rajaji Vidyashram', 'Ega Theatre'],
        busConnections: ['Kilpauk Medical College Bus Stop (Routes 15, 53, 59)']
      },
      {
        id: 'SPC',
        name: 'Pachaiyappas College',
        lat: 13.0755,
        lng: 80.2329,
        type: 'underground',
        parking: true,
        landmarks: ['Pachaiyappa College Campus', 'Ampa Skywalk Mall Access', 'Chetpet Eco Park'],
        busConnections: ['Pachaiyappa College Bus Stop (Routes 15, 27B, 53)']
      },
      {
        id: 'SSN',
        name: 'Shenoy Nagar',
        lat: 13.0788,
        lng: 80.2251,
        type: 'underground',
        parking: true,
        landmarks: ['Thiru Vi Ka Park (Large Urban Green Space)', 'Billroth Hospital'],
        busConnections: ['Shenoy Nagar Bus Stop (Routes 27C, 71E)']
      },
      {
        id: 'SAE',
        name: 'Anna Nagar East',
        lat: 13.0846,
        lng: 80.2194,
        type: 'underground',
        parking: true,
        landmarks: ['Roundtana Junction', 'Chintamani Supermarket', 'Anna Arch'],
        busConnections: ['Anna Nagar Roundtana Bus Stop (Routes 24C, 47, 70)']
      },
      {
        id: 'SAT',
        name: 'Anna Nagar Tower',
        lat: 13.0850,
        lng: 80.2087,
        type: 'underground',
        parking: true,
        landmarks: ['Dr. Visveswaraya Tower Park', 'Anna Nagar Shopping Precinct', 'Ayyappan Temple'],
        busConnections: ['Tower Park Bus Stop (Routes 24C, 47A, 70V)']
      },
      {
        id: 'STI',
        name: 'Thirumangalam',
        lat: 13.0852,
        lng: 80.2000,
        type: 'underground',
        parking: true,
        hasEV: true,
        landmarks: ['VR Chennai Mega Mall', 'Thirumangalam Junction Flyover', 'Ambattur Industrial Estate Link'],
        busConnections: ['Thirumangalam Junction Bus Stand (Primary junction for north-west MTC)']
      },
      {
        id: 'SKO',
        name: 'Koyambedu',
        lat: 13.0736,
        lng: 80.1948,
        type: 'elevated',
        parking: true,
        hasEV: true,
        landmarks: ['CMRL Central Depot 1', 'Koyambedu Wholesale Fruits & Veg Market', 'Omni Bus Terminus'],
        busConnections: ['Koyambedu Market Bus Bay (Routes 24C, 27B, 46, 70)']
      },
      {
        id: 'SCM',
        name: 'Puratchi Thalaivi Dr. J. Jayalalithaa CMBT',
        lat: 13.0684,
        lng: 80.2063,
        type: 'elevated',
        parking: true,
        landmarks: ['Chennai Mofussil Bus Terminus (Interstate & district bus hub)', 'Rohini Silver Screens'],
        busConnections: ['CMBT Inter-City Bus Terminus (Comprehensive long-distance and feeder buses)']
      },
      {
        id: 'SAR',
        name: 'Arumbakkam',
        lat: 13.0622,
        lng: 80.2117,
        type: 'elevated',
        parking: true,
        landmarks: ['DG Vaishnav College', 'Kasi Theatre', 'Inner Ring Road'],
        busConnections: ['Arumbakkam Bus Stop (Routes 27B, 70, 114)']
      },
      {
        id: 'SVA',
        name: 'Vadapalani',
        lat: 13.0505,
        lng: 80.2121,
        type: 'elevated',
        interchange: ['02', '04'],
        parking: true,
        hasEV: true,
        landmarks: ['Historic Vadapalani Murugan Temple', 'Nexus Vijaya Mall', 'AVM Studios', 'SIMS Hospital'],
        busConnections: ['Vadapalani MTC Bus Terminus (Routes 11G, 17D, 27B, 70, 570)']
      },
      {
        id: 'SAN',
        name: 'Ashok Nagar',
        lat: 13.0355,
        lng: 80.2113,
        type: 'elevated',
        parking: true,
        landmarks: ['Ashok Pillar Monument', 'ESI Hospital', 'Udhayam Theatre Complex'],
        busConnections: ['Ashok Pillar Bus Stop (Routes 11G, 18, 47, 88)']
      },
      {
        id: 'SSI',
        name: 'Ekkattuthangal',
        lat: 13.0171,
        lng: 80.2053,
        type: 'elevated',
        parking: true,
        landmarks: ['Olympia Tech Park', 'Guindy Industrial Estate Phase 2', 'Kasi Point'],
        busConnections: ['Ekkattuthangal Bus Stop (Routes 70, 70A, 88, 570)']
      },
      {
        id: 'SAL2',
        name: 'Arignar Anna Alandur',
        lat: 13.004236360880492,
        lng: 80.20148595034188,
        type: 'elevated',
        interchange: ['01', '02'],
        parking: true,
        hasEV: true,
        landmarks: ['Kathipara Cloverleaf Flyover', 'St. Thomas Mount Cantonment', 'Hilton Chennai'],
        busConnections: ['Alandur Bus Stop & Kathipara Junction Feeder']
      },
      {
        id: 'SMM',
        name: 'St. Thomas Mount',
        lat: 12.9960,
        lng: 80.2008,
        type: 'elevated',
        parking: true,
        hasEV: true,
        landmarks: ['St. Thomas Mount National Shrine', 'St. Thomas Mount Suburban Railway', 'Medavakkam High Road Link'],
        busConnections: ['St. Thomas Mount Railway Bus Terminus (Routes 51, 52, 70, 154)']
      }
    ]
  },

  line4: {
    id: '04',
    name: 'Yellow Line (Corridor 04)',
    color: '#d97706',
    accentColor: '#b45309',
    terminalStart: 'Porur Junction',
    terminalEnd: 'Poonamallee Bypass',
    strokeWeight: 5,
    // Exact road and viaduct alignment waypoints along Trunk Road, Mount-Poonamallee Rd & Arcot Rd
    routeTrack: [
      [13.048076943343666, 80.08217492371124], // Poonamallee Bypass Metro
      [13.051413648209527, 80.09540669458785], // Poonamallee Bus Stand Metro
      [13.049904363587874, 80.10144309606402], // Poonamallee Government Hospital Metro
      [13.046876274941717, 80.1108060164668],  // Karayanchavadi Metro
      [13.045135830336942, 80.11830743973891], // Kumananchavadi Metro
      [13.04236689191367, 80.12489835532185],  // Kattupakkam Metro
      [13.038235461571075, 80.13497825028057], // Iyyappanthangal Metro
      [13.037022305264049, 80.1417801426152],  // Thelliyaragaram Metro
      [13.03640407215789, 80.15036486857501],  // Porur Bypass Metro
      [13.035939886543488, 80.15658522439293], // Porur Junction Metro
      [13.0385, 80.1668], // Alapakkam (Arcot Road)
      [13.0410, 80.1745], // Karambakkam (Arcot Road)
      [13.0438, 80.1832], // Valasaravakkam (Arcot Road)
      [13.0465, 80.1915], // Alwarthirunagar (Arcot Road)
      [13.0485, 80.1985], // Virugambakkam (Arcot Road)
      [13.0500, 80.2052], // Saligramam (Arcot Road)
      [13.0505, 80.2121]  // Vadapalani Interchange (Arcot Rd meets 100 Feet Rd)
    ],
    stations: [
      {
        id: 'PRJ',
        name: 'Porur Junction',
        lat: 13.035939886543488,
        lng: 80.15658522439293,
        type: 'elevated',
        parking: true,
        landmarks: ["Porur Flyover Junction","Porur Lake Promenade","Saravana Stores Porur"],
        busConnections: ["Porur Junction Bus Terminus (Primary west-south convergence)"]
      },
      {
        id: 'PBP',
        name: 'Porur Bypass',
        lat: 13.03640407215789,
        lng: 80.15036486857501,
        type: 'elevated',
        parking: true,
        landmarks: ["Porur Toll Plaza Link","Kundrathur Main Road Link"],
        busConnections: ["Porur Bypass Bus Stop (Routes 54, 66, 166)"]
      },
      {
        id: 'THL',
        name: 'Thelliyaragaram',
        lat: 13.037022305264049,
        lng: 80.1417801426152,
        type: 'elevated',
        parking: true,
        landmarks: ["SRMC Medical College Gate","Thelliyaragaram Lake Park"],
        busConnections: ["Thelliyaragaram Stop (Routes 54, 88)"]
      },
      {
        id: 'IYP',
        name: 'Iyyappanthangal',
        lat: 13.038235461571075,
        lng: 80.13497825028057,
        type: 'elevated',
        parking: true,
        landmarks: ["Iyyappanthangal MTC Central Bus Depot","Sri Ramachandra Institute of Higher Education & Research (SRMC)"],
        busConnections: ["Iyyappanthangal Major Bus Depot (Over 40 direct MTC routes)"]
      },
      {
        id: 'KPM',
        name: 'Kattupakkam',
        lat: 13.04236689191367,
        lng: 80.12489835532185,
        type: 'elevated',
        parking: true,
        landmarks: ["Kattupakkam Bus Depot Link","Sri Ramachandra Hospital Annex"],
        busConnections: ["Kattupakkam Bus Stop (Routes 54, 88, 154)"]
      },
      {
        id: 'KUC',
        name: 'Kumananchavadi',
        lat: 13.045135830336942,
        lng: 80.11830743973891,
        type: 'elevated',
        parking: true,
        landmarks: ["Kumananchavadi Junction","Saveetha Dental College Link"],
        busConnections: ["Kumananchavadi Bus Stop (Routes 54, 54P, 154)"]
      },
      {
        id: 'KAC',
        name: 'Karayanchavadi',
        lat: 13.046876274941717,
        lng: 80.1108060164668,
        type: 'elevated',
        parking: true,
        landmarks: ["Karayanchavadi Signal","Sundar Hospital","Mangadu Link Junction"],
        busConnections: ["Karayanchavadi Stop (Routes 53, 54B, 154)"]
      },
      {
        id: 'PGH',
        name: 'Poonamallee Government Hospital',
        lat: 13.049904363587874,
        lng: 80.10144309606402,
        type: 'elevated',
        parking: true,
        landmarks: ["Poonamallee Government Taluk Hospital","Kakkan Street Market"],
        busConnections: ["GH Bus Stop (Routes 54, 153)"]
      },
      {
        id: 'POO',
        name: 'Poonamallee Bus Stand',
        lat: 13.051413648209527,
        lng: 80.09540669458785,
        type: 'elevated',
        parking: true,
        landmarks: ["Poonamallee Town Municipality","Varadaraja Perumal Temple"],
        busConnections: ["Poonamallee Municipal Bus Depot (MTC hub for west suburbs)"]
      },
      {
        id: 'POB',
        name: 'Poonamallee Bypass',
        lat: 13.048076943343666,
        lng: 80.08217492371124,
        type: 'elevated',
        parking: true,
        landmarks: ["Chennai Outer Ring Road (ORR) Interchange","Poonamallee Bus Terminus","Panimalar College Link"],
        busConnections: ["Poonamallee Bypass Bus Bay (Routes 53, 54, 153, 553)"]
      }
    ]
  }
};

// Utility to calculate distance between two coordinates in kilometers (Haversine formula)
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Generate direct Google Maps directions URL for any station
export function getGoogleMapsDirectionsUrl(station) {
  return `https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}&destination_place_id=${encodeURIComponent(station.name + ' Metro Station Chennai')}`;
}

// Generate direct Google Street View panorama URL
export function getGoogleStreetViewUrl(station) {
  return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${station.lat},${station.lng}`;
}

// CMRL standard fare slabs by distance (in INR)
export function estimateCmrlFare(km) {
  if (km <= 2) return 10;
  if (km <= 5) return 20;
  if (km <= 12) return 30;
  if (km <= 21) return 40;
  return 50;
}

// Structured annual CMRL Public Holiday Registry (YYYY-MM-DD in IST) treated as Sunday/Holiday schedule.
// Fixed national & Tamil Nadu statutory holidays are pre-populated; lunar/variable festival dates
// should be synced annually against the official Tamil Nadu Government / CMRL Gazette notification.
export const CMRL_HOLIDAYS_BY_YEAR = {
  2026: [
    '2026-01-01', // New Year's Day
    '2026-01-14', // Bhogi / Pongal Eve
    '2026-01-15', // Pongal / Thiruvalluvar Day
    '2026-01-16', // Thiruvalluvar Day / Uzhavar Thirunal
    '2026-01-26', // Republic Day
    '2026-04-14', // Tamil New Year / Dr. Ambedkar Jayanti
    '2026-05-01', // May Day
    '2026-08-15', // Independence Day
    '2026-10-02', // Gandhi Jayanti
    '2026-12-25'  // Christmas Day
  ],
  2027: [
    '2027-01-01', // New Year's Day
    '2027-01-15', // Pongal
    '2027-01-26', // Republic Day
    '2027-04-14', // Tamil New Year / Dr. Ambedkar Jayanti
    '2027-05-01', // May Day
    '2027-08-15', // Independence Day
    '2027-10-02', // Gandhi Jayanti
    '2027-12-25'  // Christmas Day
  ]
};

export const CMRL_PUBLIC_HOLIDAYS = new Set(
  Object.values(CMRL_HOLIDAYS_BY_YEAR).flat()
);

export function isHolidayYearConfigured(year) {
  return Array.isArray(CMRL_HOLIDAYS_BY_YEAR[year]) && CMRL_HOLIDAYS_BY_YEAR[year].length > 0;
}

function toMinutes(hhmm) {
  const [h, m] = String(hhmm).split(':').map(Number);
  return h * 60 + m;
}

export function formatMinutes12h(totalMins) {
  const norm = ((totalMins % 1440) + 1440) % 1440;
  const h24 = Math.floor(norm / 60);
  const m = norm % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function getISTDateTimeParts(now = new Date()) {
  const dateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now);
  const weekdayShort = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short'
  }).format(now);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);
  const rawHour = Number(parts.find(p => p.type === 'hour')?.value || 0);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(parts.find(p => p.type === 'minute')?.value || 0);
  return {
    dateStr,
    weekdayShort,
    hour,
    minute,
    totalMinutes: hour * 60 + minute
  };
}

// Official CMRL Corridor First & Last Train Timings (Weekday, Saturday, Sunday/Holidays)
export const CORRIDOR_TIMINGS = [
  {
    id: '01',
    key: 'line1',
    name: 'Blue Line (Corridor 1)',
    shortName: 'Blue Line',
    route: 'Wimco Nagar Depot ↔ Airport',
    dirALabel: 'Wimco Depot → Airport',
    dirBLabel: 'Airport → Wimco Depot',
    dotClass: 'bg-blue-600',
    hex: '#1d4ed8',
    operatingWindow: '05:00 – 23:00',
    firstTrain: '04:51 AM',
    lastTrain: '11:00 PM',
    peakHeadway: '6 mins',
    estimatedEndToEndMins: 54,
    schedules: {
      weekday: {
        firstDirA: '04:56',
        lastDirA: '23:00',
        firstDirB: '04:51',
        lastDirB: '23:00',
        firstA: 'Wimco Depot 04:56',
        lastA: '23:00',
        firstB: 'Airport 04:51',
        lastB: '23:00',
        peak: '6 mins (3 mins Washermenpet–Alandur)',
        nonPeak: '7 mins',
        extended: '15 mins (22:00–23:00)',
        shortLoop: {
          available: true,
          section: 'Washermenpet ↔ Alandur',
          headwayMin: 3,
          startMin: 8 * 60,
          endMin: 11 * 60,
          eveningStartMin: 17 * 60,
          eveningEndMin: 20 * 60
        },
        periods: [
          { startMin: toMinutes('04:51'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 7, label: '7 mins' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 6, label: '6 mins (3m short-loop Washermenpet–Alandur)', shortLoopActive: true },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 7, label: '7 mins' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 6, label: '6 mins (3m short-loop Washermenpet–Alandur)', shortLoopActive: true },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 7, label: '7 mins' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:00'), phase: 'Extended', headwayMin: 15, label: '15 mins' }
        ]
      },
      saturday: {
        firstDirA: '04:56',
        lastDirA: '23:00',
        firstDirB: '04:51',
        lastDirB: '23:00',
        firstA: 'Wimco Depot 04:56',
        lastA: '23:00',
        firstB: 'Airport 04:51',
        lastB: '23:00',
        peak: '6 mins (No short loop)',
        nonPeak: '7 mins',
        extended: '15 mins (22:00–23:00)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('04:51'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 7, label: '7 mins' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 6, label: '6 mins' },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 7, label: '7 mins' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 6, label: '6 mins' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 7, label: '7 mins' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:00'), phase: 'Extended', headwayMin: 15, label: '15 mins' }
        ]
      },
      sunday: {
        firstDirA: '05:03',
        lastDirA: '23:00',
        firstDirB: '05:02',
        lastDirB: '23:00',
        firstA: 'Wimco Depot 05:03',
        lastA: '23:00',
        firstB: 'Airport 05:02',
        lastB: '23:00',
        peak: '7 mins (12:00–20:00)',
        nonPeak: '10 mins (05:00–12:00, 20:00–22:00)',
        extended: '15 mins (22:00–23:00)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('05:02'), endMin: toMinutes('12:00'), phase: 'Non-Peak', headwayMin: 10, label: '10 mins' },
          { startMin: toMinutes('12:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 7, label: '7 mins' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 10, label: '10 mins' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:00'), phase: 'Extended', headwayMin: 15, label: '15 mins' }
        ]
      }
    }
  },
  {
    id: '02',
    key: 'line2',
    name: 'Green Line (Corridor 2)',
    shortName: 'Green Line',
    route: 'Chennai Central ↔ St. Thomas Mount',
    dirALabel: 'Central → St. Thomas Mount',
    dirBLabel: 'St. Thomas Mount → Central',
    dotClass: 'bg-emerald-600',
    hex: '#059669',
    operatingWindow: '05:00 – 23:00',
    firstTrain: '04:51 AM',
    lastTrain: '11:00 PM',
    peakHeadway: '12 mins (6m Central–Alandur)',
    estimatedEndToEndMins: 38,
    schedules: {
      weekday: {
        firstDirA: '05:02',
        lastDirA: '23:00',
        firstDirB: '05:01',
        lastDirB: '23:00',
        firstA: 'Central 05:02',
        lastA: '23:00',
        firstB: 'St. Thomas Mt 05:01',
        lastB: '23:00',
        peak: '12 mins (6m Central–Alandur)',
        nonPeak: '14 mins (7m Central–Alandur)',
        extended: '30 mins (15m Central–Alandur)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('05:01'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 14, centralAlandurMin: 7, label: '14 mins (7m Central–Alandur)' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 12, centralAlandurMin: 6, label: '12 mins (6m Central–Alandur)' },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 14, centralAlandurMin: 7, label: '14 mins (7m Central–Alandur)' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 12, centralAlandurMin: 6, label: '12 mins (6m Central–Alandur)' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 14, centralAlandurMin: 7, label: '14 mins (7m Central–Alandur)' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:00'), phase: 'Extended', headwayMin: 30, centralAlandurMin: 15, label: '30 mins (15m Central–Alandur)' }
        ]
      },
      saturday: {
        // Current CMRL timetable (w.e.f. Nov 24, 2026): Green Line Saturday 12m peak / 14m non-peak / 30m extended;
        // Central<->Alandur combined frequency: 6m peak / 7m non-peak / 15m extended
        firstDirA: '05:02',
        lastDirA: '23:00',
        firstDirB: '05:01',
        lastDirB: '23:00',
        firstA: 'Central 05:02',
        lastA: '23:00',
        firstB: 'St. Thomas Mt 05:01',
        lastB: '23:00',
        peak: '12 mins (6m Central–Alandur)',
        nonPeak: '14 mins (7m Central–Alandur)',
        extended: '30 mins (15m Central–Alandur)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('05:01'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 14, centralAlandurMin: 7, label: '14 mins (7m Central–Alandur)' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 12, centralAlandurMin: 6, label: '12 mins (6m Central–Alandur)' },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 14, centralAlandurMin: 7, label: '14 mins (7m Central–Alandur)' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 12, centralAlandurMin: 6, label: '12 mins (6m Central–Alandur)' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 14, centralAlandurMin: 7, label: '14 mins (7m Central–Alandur)' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:00'), phase: 'Extended', headwayMin: 30, centralAlandurMin: 15, label: '30 mins (15m Central–Alandur)' }
        ]
      },
      sunday: {
        firstDirA: '04:51',
        lastDirA: '23:17',
        firstDirB: '04:51',
        lastDirB: '23:07',
        firstA: 'Central 04:51',
        lastA: '23:17',
        firstB: 'St. Thomas Mt 04:51',
        lastB: '23:07',
        peak: '14 mins (12:00–20:00 · 7m Central–Alandur)',
        nonPeak: '20 mins (10m Central–Alandur)',
        extended: '30 mins (15m Central–Alandur)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('04:51'), endMin: toMinutes('12:00'), phase: 'Non-Peak', headwayMin: 20, centralAlandurMin: 10, label: '20 mins (10m Central–Alandur)' },
          { startMin: toMinutes('12:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 14, centralAlandurMin: 7, label: '14 mins (7m Central–Alandur)' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 20, centralAlandurMin: 10, label: '20 mins (10m Central–Alandur)' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:17'), phase: 'Extended', headwayMin: 30, centralAlandurMin: 15, label: '30 mins (15m Central–Alandur)' }
        ]
      }
    }
  },
  {
    id: 'IC',
    key: 'intercorridor',
    name: 'Inter-Corridor',
    shortName: 'Inter-Corridor',
    route: 'Chennai Central ↔ Airport (via CMBT)',
    dirALabel: 'Central → Airport (via CMBT)',
    dirBLabel: 'Airport → Central (via CMBT)',
    dotClass: 'bg-teal-600',
    hex: '#0d9488',
    operatingWindow: '04:55 – 23:17',
    firstTrain: '04:55 AM',
    lastTrain: '11:17 PM',
    peakHeadway: '12 mins',
    estimatedEndToEndMins: 42,
    schedules: {
      weekday: {
        firstDirA: '04:55',
        lastDirA: '23:17',
        firstDirB: '05:02',
        lastDirB: '23:08',
        firstA: 'Central 04:55',
        lastA: '23:17',
        firstB: 'Airport 05:02',
        lastB: '23:08',
        peak: '12 mins',
        nonPeak: '14 mins',
        extended: '30 mins (22:00–23:17)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('04:55'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 14, label: '14 mins' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 12, label: '12 mins' },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 14, label: '14 mins' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 12, label: '12 mins' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 14, label: '14 mins' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:17'), phase: 'Extended', headwayMin: 30, label: '30 mins' }
        ]
      },
      saturday: {
        // Current CMRL timetable (w.e.f. Nov 24, 2026): Inter-Corridor Saturday 12m peak / 14m non-peak / 30m extended
        firstDirA: '04:55',
        lastDirA: '23:17',
        firstDirB: '05:02',
        lastDirB: '23:08',
        firstA: 'Central 04:55',
        lastA: '23:17',
        firstB: 'Airport 05:02',
        lastB: '23:08',
        peak: '12 mins',
        nonPeak: '14 mins',
        extended: '30 mins (22:00–23:17)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('04:55'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 14, label: '14 mins' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 12, label: '12 mins' },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 14, label: '14 mins' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 12, label: '12 mins' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 14, label: '14 mins' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:17'), phase: 'Extended', headwayMin: 30, label: '30 mins' }
        ]
      },
      sunday: {
        firstDirA: '05:01',
        lastDirA: '23:07',
        firstDirB: '04:55',
        lastDirB: '23:08',
        firstA: 'Central 05:01',
        lastA: '23:07',
        firstB: 'Airport 04:55',
        lastB: '23:08',
        peak: '14 mins (12:00–20:00)',
        nonPeak: '20 mins',
        extended: '30 mins (22:00–23:08)',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('04:55'), endMin: toMinutes('12:00'), phase: 'Non-Peak', headwayMin: 20, label: '20 mins' },
          { startMin: toMinutes('12:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 14, label: '14 mins' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('22:00'), phase: 'Non-Peak', headwayMin: 20, label: '20 mins' },
          { startMin: toMinutes('22:00'), endMin: toMinutes('23:08'), phase: 'Extended', headwayMin: 30, label: '30 mins' }
        ]
      }
    }
  },
  {
    id: '04',
    key: 'line4',
    name: 'Yellow Line (Corridor 4)',
    shortName: 'Yellow Line',
    route: 'Poonamallee Bypass ↔ Vadapalani',
    dirALabel: 'Poonamallee Bypass → Vadapalani',
    dirBLabel: 'Vadapalani → Poonamallee Bypass',
    dotClass: 'bg-amber-500',
    hex: '#d97706',
    operatingWindow: '07:00 – 21:00',
    firstTrain: '07:00 AM',
    lastTrain: '09:00 PM',
    peakHeadway: '10 mins',
    estimatedEndToEndMins: 26,
    schedules: {
      weekday: {
        firstDirA: '07:00',
        lastDirA: '21:00',
        firstDirB: '07:00',
        lastDirB: '21:00',
        firstA: 'Poonamallee 07:00',
        lastA: '21:00',
        firstB: 'Vadapalani 07:00',
        lastB: '21:00',
        peak: '10 mins',
        nonPeak: '15 mins',
        extended: 'Closed after 21:00',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('07:00'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 15, label: '15 mins' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 10, label: '10 mins' },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 15, label: '15 mins' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 10, label: '10 mins' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('21:00'), phase: 'Non-Peak', headwayMin: 15, label: '15 mins' }
        ]
      },
      saturday: {
        firstDirA: '07:00',
        lastDirA: '21:00',
        firstDirB: '07:00',
        lastDirB: '21:00',
        firstA: 'Poonamallee 07:00',
        lastA: '21:00',
        firstB: 'Vadapalani 07:00',
        lastB: '21:00',
        peak: '10 mins (08:00–11:00, 17:00–20:00)',
        nonPeak: '15 mins',
        extended: 'Closed after 21:00',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('07:00'), endMin: toMinutes('08:00'), phase: 'Non-Peak', headwayMin: 15, label: '15 mins' },
          { startMin: toMinutes('08:00'), endMin: toMinutes('11:00'), phase: 'Peak', headwayMin: 10, label: '10 mins' },
          { startMin: toMinutes('11:00'), endMin: toMinutes('17:00'), phase: 'Non-Peak', headwayMin: 15, label: '15 mins' },
          { startMin: toMinutes('17:00'), endMin: toMinutes('20:00'), phase: 'Peak', headwayMin: 10, label: '10 mins' },
          { startMin: toMinutes('20:00'), endMin: toMinutes('21:00'), phase: 'Non-Peak', headwayMin: 15, label: '15 mins' }
        ]
      },
      sunday: {
        firstDirA: '07:00',
        lastDirA: '21:00',
        firstDirB: '07:00',
        lastDirB: '21:00',
        firstA: 'Poonamallee 07:00',
        lastA: '21:00',
        firstB: 'Vadapalani 07:00',
        lastB: '21:00',
        peak: '15 mins (No peak-hour service)',
        nonPeak: '15 mins',
        extended: 'Closed after 21:00',
        shortLoop: { available: false },
        periods: [
          { startMin: toMinutes('07:00'), endMin: toMinutes('21:00'), phase: 'Non-Peak', headwayMin: 15, label: '15 mins' }
        ]
      }
    }
  }
];

function resolveCorridor(corridorOrKey) {
  if (!corridorOrKey) return CORRIDOR_TIMINGS[0];
  if (typeof corridorOrKey === 'object') return corridorOrKey;
  return (
    CORRIDOR_TIMINGS.find(
      c => c.key === corridorOrKey || c.id === corridorOrKey
    ) || CORRIDOR_TIMINGS[0]
  );
}

export function getISTScheduleDayType(now = new Date()) {
  const { dateStr, weekdayShort } = getISTDateTimeParts(now);
  if (CMRL_PUBLIC_HOLIDAYS.has(dateStr) || weekdayShort === 'Sun') return 'sunday';
  if (weekdayShort === 'Sat') return 'saturday';
  return 'weekday';
}

export function getFirstLastTrainTimes(corridorOrKey, dayTypeOverride = null, now = new Date()) {
  const corridor = resolveCorridor(corridorOrKey);
  const dayType = dayTypeOverride || getISTScheduleDayType(now);
  const sched = corridor.schedules?.[dayType] || corridor.schedules?.weekday;
  return {
    corridorId: corridor.id,
    corridorKey: corridor.key,
    dayType,
    dirALabel: corridor.dirALabel,
    dirBLabel: corridor.dirBLabel,
    firstDirA: sched.firstDirA,
    lastDirA: sched.lastDirA,
    firstDirB: sched.firstDirB,
    lastDirB: sched.lastDirB,
    firstA: sched.firstA,
    lastA: sched.lastA,
    firstB: sched.firstB,
    lastB: sched.lastB
  };
}

export function getCorridorFrequency(corridorOrKey, dayTypeOverride = null, now = new Date()) {
  const corridor = resolveCorridor(corridorOrKey);
  const dayType = dayTypeOverride || getISTScheduleDayType(now);
  const sched = corridor.schedules?.[dayType] || corridor.schedules?.weekday;
  const { totalMinutes } = getISTDateTimeParts(now);

  const matched = (sched.periods || []).find(
    p => totalMinutes >= p.startMin && totalMinutes < p.endMin
  );

  if (!matched) {
    return {
      isOpen: false,
      phase: 'Closed',
      headwayMin: null,
      centralAlandurMin: null,
      shortLoopActive: false,
      label: `Closed · Opens ${sched.firstDirA < sched.firstDirB ? sched.firstDirA : sched.firstDirB}`,
      dayType
    };
  }

  return {
    isOpen: true,
    phase: matched.phase,
    headwayMin: matched.headwayMin,
    centralAlandurMin: matched.centralAlandurMin || null,
    shortLoopActive: Boolean(matched.shortLoopActive && sched.shortLoop?.available),
    label: matched.label,
    dayType
  };
}

/**
 * Generate frequency-derived terminal departures (with exact published first & last departures always preserved).
 * Inter-Corridor departures are interleaved at half-headway from the Green Line grid so Central <-> Alandur
 * achieves the published combined headway (e.g. 6m peak / 7m non-peak / 15m extended).
 */
export function getCorridorDeparturesForDirection(corridorOrKey, direction = 'A', dayType = 'weekday') {
  const corridor = resolveCorridor(corridorOrKey);
  const sched = corridor.schedules?.[dayType] || corridor.schedules?.weekday;
  const firstMin = toMinutes(direction === 'B' ? sched.firstDirB : sched.firstDirA);
  const lastMin = toMinutes(direction === 'B' ? sched.lastDirB : sched.lastDirA);
  const periods = sched.periods || [];

  const makeEntry = (minVal) => {
    const period = periods.find(p => minVal >= p.startMin && minVal < p.endMin) || periods[periods.length - 1];
    const step = period?.headwayMin || 15;
    return {
      departureMin: minVal,
      time24: `${String(Math.floor(minVal / 60)).padStart(2, '0')}:${String(minVal % 60).padStart(2, '0')}`,
      time12: formatMinutes12h(minVal),
      phase: period?.phase || 'Non-Peak',
      headwayMin: step,
      isOfficialBoundary: minVal === firstMin || minVal === lastMin,
      isFrequencyDerived: !(minVal === firstMin || minVal === lastMin)
    };
  };

  if (corridor.key === 'intercorridor') {
    const greenDeps = getCorridorDeparturesForDirection('line2', direction, dayType);
    const seen = new Set([firstMin, lastMin]);
    const mins = [firstMin];

    greenDeps.forEach(gd => {
      const shifted = gd.departureMin + Math.round((gd.headwayMin || 14) / 2);
      if (shifted > firstMin && shifted < lastMin && !seen.has(shifted)) {
        seen.add(shifted);
        mins.push(shifted);
      }
    });

    if (!mins.includes(lastMin)) mins.push(lastMin);
    mins.sort((a, b) => a - b);
    return mins.map(makeEntry);
  }

  const departures = [];
  let t = firstMin;
  let guard = 0;

  while (t <= lastMin && guard < 400) {
    guard++;
    const entry = makeEntry(t);
    departures.push(entry);
    if (t === lastMin) break;
    const nextT = t + entry.headwayMin;
    // Always include the official published last departure even when final gap < headway
    if (nextT > lastMin) {
      t = lastMin;
    } else {
      t = nextT;
    }
  }

  return departures;
}

export function getNextTrainDeparture(corridorOrKey, direction = 'A', dayTypeOverride = null, now = new Date()) {
  const corridor = resolveCorridor(corridorOrKey);
  const dayType = dayTypeOverride || getISTScheduleDayType(now);
  const { totalMinutes } = getISTDateTimeParts(now);
  const departures = getCorridorDeparturesForDirection(corridor, direction, dayType);

  if (departures.length === 0) return null;

  const next = departures.find(d => d.departureMin >= totalMinutes);
  if (next) {
    return {
      ...next,
      inMinutes: next.departureMin - totalMinutes,
      isNextDay: false
    };
  }

  // Service ended for today -> next departure is first train tomorrow
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const nextDayType = dayTypeOverride || getISTScheduleDayType(tomorrow);
  const nextDayDeps = getCorridorDeparturesForDirection(corridor, direction, nextDayType);
  const firstTomorrow = nextDayDeps[0] || departures[0];

  return {
    ...firstTomorrow,
    inMinutes: 1440 - totalMinutes + firstTomorrow.departureMin,
    isNextDay: true
  };
}

export function getLiveCorridorStatus(corridorOrKey, dayTypeOverride = null, now = new Date()) {
  const corridor = resolveCorridor(corridorOrKey);
  const dayType = dayTypeOverride || getISTScheduleDayType(now);
  const sched = corridor.schedules?.[dayType] || corridor.schedules?.weekday;
  const freq = getCorridorFrequency(corridor, dayType, now);
  const nextA = getNextTrainDeparture(corridor, 'A', dayType, now);
  const nextB = getNextTrainDeparture(corridor, 'B', dayType, now);

  if (!freq.isOpen) {
    return {
      isOpen: false,
      phase: 'Closed',
      headwayMin: null,
      shortLoopActive: false,
      frequency: `Closed · Opens ${formatMinutes12h(toMinutes(sched.firstDirA))}`,
      nextDepartureA: nextA,
      nextDepartureB: nextB,
      badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
      dayType,
      sched
    };
  }

  const badgeClass =
    freq.phase === 'Peak'
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : freq.phase === 'Extended'
      ? 'bg-blue-50 text-blue-700 border-blue-200'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200';

  return {
    isOpen: true,
    phase: freq.phase,
    headwayMin: freq.headwayMin,
    centralAlandurMin: freq.centralAlandurMin,
    shortLoopActive: freq.shortLoopActive,
    frequency: freq.label,
    nextDepartureA: nextA,
    nextDepartureB: nextB,
    badgeClass,
    dayType,
    sched
  };
}
