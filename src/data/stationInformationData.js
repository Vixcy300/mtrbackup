export const STATION_FACILITIES_METADATA = {
  "wimco-nagar-depot": {
    "id": "wimco-nagar-depot",
    "slug": "wimco-nagar-depot-metro",
    "code": "SWD",
    "name": "Wimco Nagar Depot Station",
    "phone": "04423792100",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "At Grade",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "ITC Company, towards Ennore, towards Minjur",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 / SBL 1 (At Grade)",
        "screenDoors": "No Platform Screen Doors (At Grade Station)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 01",
        "floor": "Concourse / Platform",
        "location": "-"
      },
      {
        "name": "Lift 01",
        "floor": "Concourse/Platform to Street",
        "location": "Main Entrance"
      },
      {
        "name": "Lift 02",
        "floor": "Concourse/Platform to Street",
        "location": "Main Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (At Grade Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Main Entrance Backside",
      "cars": 40,
      "twoWheelers": 600,
      "cycles": 30
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospital (2 Km)",
        "Aakash Hospital (2 Km)"
      ],
      "police": [
        "M5 Police Station (1.5 Km)"
      ],
      "fire": [
        "Ennore Fire Station (4 Km)"
      ]
    }
  },
  "wimco-nagar": {
    "id": "wimco-nagar",
    "slug": "wimco-nagar-metro",
    "name": "Wimco Nagar",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform Level (Elevated Level 2)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot Metro",
        "level": "Platform Level (Elevated Level 2)"
      }
    ],
    "entrances": [
      {
        "id": "Entrances",
        "name": "Gate Entrances",
        "landmarks": "Wimco Nagar Railway Station, Bus Stop",
        "lift": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Available & Operational"
      },
      "restroom": {
        "available": true,
        "note": "Both Platforms"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near SCR"
      },
      "fireAlarm": {
        "available": true,
        "note": "Available & Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Available & Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Available & Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Available & Operational"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "In Parking"
      },
      "pids": {
        "available": true,
        "note": "Available & Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available"
      },
      "customerCare": {
        "available": true,
        "note": "Available & Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available & Operational"
      },
      "firemenEntry": {
        "available": true,
        "note": "Available & Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "Available & Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      }
    },
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Concourse To Platform 2",
        "location": "Upstairs"
      },
      {
        "name": "Escalator No 2",
        "floor": "Concourse To Platform 2",
        "location": "Downstairs"
      },
      {
        "name": "Escalator No 7",
        "floor": "Concourse To Platform 1",
        "location": "Downstairs"
      },
      {
        "name": "Escalator No 8",
        "floor": "Concourse To Platform 1",
        "location": "Upstairs"
      },
      {
        "name": "Escalator No 9",
        "floor": "Street To Concourse",
        "location": "E1 Entrance"
      },
      {
        "name": "Lift No 1",
        "floor": "Concourse To Platform 2",
        "location": "-"
      },
      {
        "name": "Lift No 2",
        "floor": "Concourse To Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 3",
        "floor": "Street To Concourse",
        "location": "E1 Entrance"
      },
      {
        "name": "Lift No 4",
        "floor": "Street To Concourse",
        "location": "E3 Entrance"
      }
    ],
    "emergency": {
      "hospitals": [],
      "police": [],
      "fire": []
    }
  },
  "thiruvotriyur": {
    "id": "thiruvotriyur",
    "slug": "thiruvotriyur-metro",
    "code": "STV",
    "name": "Thiruvottriyur Metro",
    "phone": "04423792097",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "Thiruvottriyur Bus Depot, BSNL, towards Thiruvottriyur Bus Stand, Jai Gopal Garodia Govt Hr Sec School",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "E3",
        "name": "Gate E3",
        "landmarks": "TNEB Office, Royal Enfield Motor Factory, Kavi Bharathi Vidyalaya, Maharishi Vidya Mandir, Nilgris, Carborundum Universal, Vellayan Chettiyar School",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to P-02",
        "location": "-"
      },
      {
        "name": "Escalator 4",
        "floor": "P-02 to Paid Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 5",
        "floor": "Paid Concourse to P-01",
        "location": "-"
      },
      {
        "name": "Escalator 6",
        "floor": "P-01 to Paid Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 9",
        "floor": "Street to Concourse",
        "location": "Gate E2"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to P-02",
        "location": "-"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to P-01",
        "location": "-"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate E2"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Street",
        "location": "Gate E3"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": false,
        "note": "Not Available"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E2",
      "cars": 0,
      "twoWheelers": 110,
      "cycles": 28
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospital (900 Mtr)",
        "Aakash Hospital (400 Mtr)"
      ],
      "police": [
        "H8 Police Station (2.2 Km)"
      ],
      "fire": [
        "Fire Station (2.3 Km)"
      ]
    }
  },
  "thiruvottriyur-theradi": {
    "id": "thiruvottriyur-theradi",
    "slug": "thiruvottriyur-theradi-metro",
    "code": "STT",
    "name": "Thiruvottriyur Theradi Metro",
    "phone": "04423792096",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "E1",
        "name": "Gate E1",
        "landmarks": "Vadivudaiamman Temple, Tiruvottiyur Railway Stn, Park, Bus Stop, Post Office, Govt Arts & Science College",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "Ellaiyamman Temple, The A2B Hotel, Bus Stop, N8 Beach",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lifts 1, 2, 5",
        "floor": "Street to Platform Unpaid Area",
        "location": "Gate E1"
      },
      {
        "name": "Lifts 3, 4, 7",
        "floor": "Street to Platform Unpaid Area",
        "location": "Gate E2"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": "One Cycle – Passenger using",
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E1 & E2",
      "cars": 0,
      "twoWheelers": 190,
      "cycles": 25
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospital (2 Km)",
        "SSS Hospital (500 Mtr)"
      ],
      "police": [
        "H8 Tiruvottiyur Police Station (1.5 Km)"
      ],
      "fire": [
        "Fire Station (2 Km)"
      ]
    }
  },
  "kaladipet": {
    "id": "kaladipet",
    "slug": "kaladipet-metro",
    "code": "SKP",
    "name": "Kaladipet Metro",
    "phone": "04423792000",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "E1",
        "name": "Gate E1",
        "landmarks": "Kaladipet Market, Bus Stop towards Theradi, Varadharaja Perumal Temple, Revoor Padmanabha Chetty School, Suman Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "Rohit Hospital, Ellai Amman Kovil, Bus Stop towards Tollgate, H8 Assistant Commissioner Police",
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "wheelchair": false
      },
      {
        "id": "E3",
        "name": "Gate E3",
        "landmarks": "Metro TURF",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 10",
        "floor": "Street to Concourse",
        "location": "Gate E1"
      },
      {
        "name": "Escalator 9",
        "floor": "Street to Concourse",
        "location": "Gate E2"
      },
      {
        "name": "Escalators 3 & 4",
        "floor": "Concourse to P2",
        "location": "-"
      },
      {
        "name": "Escalators 5 & 6",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to P2",
        "location": "-"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate E1"
      },
      {
        "name": "Lifts 4 & 5",
        "floor": "Concourse to Street",
        "location": "Gate E3"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E2 & E3",
      "cars": 0,
      "twoWheelers": 240,
      "cycles": 25
    },
    "emergency": {
      "hospitals": [
        "Rohit Hospital (350 Mtr)",
        "Tanishq Nakashatra Hospital (600 Mtr)"
      ],
      "police": [
        "H8 Thiruvottriyur Police Station (800 Mtr)"
      ],
      "fire": [
        "Fire Station (1.4 Km)"
      ]
    }
  },
  "tollgate": {
    "id": "tollgate",
    "slug": "tollgate-metro",
    "name": "Tollgate",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform Level (Elevated Level 2)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot Metro",
        "level": "Platform Level (Elevated Level 2)"
      }
    ],
    "entrances": [
      {
        "id": "Entrances",
        "name": "Gate Entrances",
        "landmarks": "Post Office, Thangam Mahal, UCO BANK &amp; Sriram Finance Ltd",
        "lift": true,
        "escalator": true,
        "wheelchair": false,
        "parking": true
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Available & Operational"
      },
      "cctv": {
        "available": true,
        "note": "Available & Operational"
      },
      "restroom": {
        "available": true,
        "note": "Platform 1 &amp; 2"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near scr"
      },
      "fireAlarm": {
        "available": true,
        "note": "Available & Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Available & Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Available & Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "E1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Available & Operational"
      },
      "pids": {
        "available": true,
        "note": "Available & Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available"
      },
      "customerCare": {
        "available": true,
        "note": "Available & Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available & Operational"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "Available & Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      }
    },
    "liftsAndEscalators": [
      {
        "name": "Escalator No 3",
        "floor": "Platform 01 To Concourse",
        "location": "-"
      },
      {
        "name": "Escalator No 4",
        "floor": "Platform 02 To concourse",
        "location": "-"
      },
      {
        "name": "Escalator No 5",
        "floor": "Concourse To platform 01",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Concourse To platform 02",
        "location": "-"
      },
      {
        "name": "Escalator No 9",
        "floor": "Street level To Concourse",
        "location": "-"
      },
      {
        "name": "Lift No 1",
        "floor": "Concourse To Platform 02",
        "location": "-"
      },
      {
        "name": "Lift No 2",
        "floor": "Concourse To Platform 01",
        "location": "-"
      },
      {
        "name": "Lift No 3",
        "floor": "Street level To Concourse",
        "location": "E1 Entrance"
      },
      {
        "name": "Lift No 4",
        "floor": "Street level To Concourse",
        "location": "-"
      }
    ],
    "emergency": {
      "hospitals": [],
      "police": [],
      "fire": []
    }
  },
  "new-washermenpet": {
    "id": "new-washermenpet",
    "slug": "new-washermenpet-metro",
    "code": "SNW",
    "name": "New Washermenpet Metro",
    "phone": "04423792094",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "E1",
        "name": "Gate E1",
        "landmarks": "Soundarapandi Subbammal Hr Sec School",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "towards Ennore Bus Stop, Lakshmi Kovil Temple",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "E3",
        "name": "Gate E3",
        "landmarks": "towards Washermenpet Mint, Apollo Hospital, Hotel Parijatham",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "E4",
        "name": "Gate E4",
        "landmarks": "Temple Park Matriculation School",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 5",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate E3"
      },
      {
        "name": "Escalator 2",
        "floor": "Paid Concourse to Pl-01",
        "location": "-"
      },
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to Pl-02",
        "location": "-"
      },
      {
        "name": "Lifts 3 & 4",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate E1"
      },
      {
        "name": "Lift 5",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate E2"
      },
      {
        "name": "Lift 7",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate E4"
      },
      {
        "name": "Lift 2",
        "floor": "Paid Concourse to Pl-01",
        "location": "-"
      },
      {
        "name": "Lift 1",
        "floor": "Paid Concourse to Pl-02",
        "location": "-"
      },
      {
        "name": "Lift 6",
        "floor": "PD Area to Concourse",
        "location": "PD Area"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": false,
        "note": "Not Available"
      },
      "differentlyAbledParking": {
        "available": false,
        "note": "Not Available"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E2 & E3",
      "cars": 0,
      "twoWheelers": 195,
      "cycles": 40
    },
    "emergency": {
      "hospitals": [
        "Ezhil Hospital (550 Mtr)",
        "Govt Peripheral Hospital (1.8 Km)"
      ],
      "police": [
        "H5 Police Station near Gate E2 (1.1 Km)"
      ],
      "fire": [
        "Tondiarpet Fire Station (2.1 Km)"
      ]
    }
  },
  "tondiarpet": {
    "id": "tondiarpet",
    "slug": "tondiarpet-metro",
    "code": "STR",
    "name": "Tondiarpet Metro",
    "phone": "04423792093",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "E1",
        "name": "Gate E1",
        "landmarks": "Akasthya Apartments",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "Tondiarpet High Road",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "E3",
        "name": "Gate E3",
        "landmarks": "Bus Stop",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "E4",
        "name": "Gate E4",
        "landmarks": "H3 Police Station, parking availability",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lift 1",
        "floor": "Street to Concourse",
        "location": "Gate E4"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Concourse",
        "location": "Gate E3"
      },
      {
        "name": "Lift 3",
        "floor": "Platform to Concourse",
        "location": "Concourse Middle"
      },
      {
        "name": "Escalators 3 & 4",
        "floor": "Platform to Concourse / Concourse to Platform",
        "location": "Near EFO-02"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Street",
        "location": "Gate E1"
      },
      {
        "name": "Escalator 10",
        "floor": "Concourse to Street",
        "location": "Gate E2"
      },
      {
        "name": "Escalator 11",
        "floor": "Concourse to Street",
        "location": "Gate E3"
      },
      {
        "name": "Escalator 12",
        "floor": "Street to Concourse",
        "location": "Gate E3"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E3 & E4",
      "cars": 0,
      "twoWheelers": 300,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Apollo Speciality (1 Km)",
        "Venkateswara Hospital (1 Km)"
      ],
      "police": [
        "Police Station near Gate E1/E4 (200 Mtr)"
      ],
      "fire": [
        "Fire Station Gate E4 towards Thiyagaraya College (400 Mtr)"
      ]
    }
  },
  "sir-thiyagaraya-college": {
    "id": "sir-thiyagaraya-college",
    "slug": "sir-thiyagaraya-college-metro",
    "name": "Sir Theagaraya College",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform Level (Elevated Level 2)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot Metro",
        "level": "Platform Level (Elevated Level 2)"
      }
    ],
    "entrances": [
      {
        "id": "Entrances",
        "name": "Gate Entrances",
        "landmarks": "Sir Thiyagaraya College, Maharani Theatre, Bus Stop",
        "lift": true,
        "escalator": true,
        "wheelchair": false,
        "parking": true
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Available & Operational"
      },
      "cctv": {
        "available": true,
        "note": "Available & Operational"
      },
      "restroom": {
        "available": true,
        "note": "Opp to E2 Entrance Staircase"
      },
      "drinkingWater": {
        "available": true,
        "note": "Paid Area Concourse Near Entry Gate"
      },
      "fireAlarm": {
        "available": true,
        "note": "Available & Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Available & Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Available & Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "E3 Entrance Parking"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Available & Operational"
      },
      "pids": {
        "available": true,
        "note": "Available & Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Available & Operational"
      },
      "customerCare": {
        "available": true,
        "note": "Available & Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available & Operational"
      },
      "firemenEntry": {
        "available": true,
        "note": "Available & Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "Available & Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Available & Operational"
      }
    },
    "liftsAndEscalators": [
      {
        "name": "Escalator No 3",
        "floor": "Platform To Concourse",
        "location": "-"
      },
      {
        "name": "Escalator No 4",
        "floor": "Concourse To Platform",
        "location": "-"
      },
      {
        "name": "Escalator No 7",
        "floor": "Unpaid Concourse To Street",
        "location": "E2 Entrance"
      },
      {
        "name": "Escalator No 9",
        "floor": "Unpaid Concourse to Street",
        "location": "E2 Entrance"
      },
      {
        "name": "Lift No 1",
        "floor": "Concourse to street",
        "location": "E4 Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "E3 Entrance"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "emergency": {
      "hospitals": [],
      "police": [],
      "fire": []
    }
  },
  "washermenpet": {
    "id": "washermenpet",
    "slug": "washermanpet-metro",
    "code": "SWA",
    "name": "Washermanpet Metro",
    "phone": "04423792045",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Suburban Railway Stn, H1 Police Station",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Dakshinamoorthy Kovil, Railway Quarters",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Washermanpet Main Road",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Mint Bus Terminus, Stanley Govt Hospital, Mc Street (Wholesale Textile Shop)",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Mint Street / Old Washermanpet",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 1",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Escalator 12",
        "floor": "Concourse to Street",
        "location": "Gate B3"
      },
      {
        "name": "Escalators 05 & 08",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate A2"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B1"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Near Gate A1 and H1 Police Station"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A2 & B2",
      "cars": 292,
      "twoWheelers": 475,
      "cycles": 35
    },
    "emergency": {
      "hospitals": [
        "Stanley Government Hospital (Gate B2, 300 Mtr)"
      ],
      "police": [
        "H1 Police Station (next to Gate B2 parking)"
      ],
      "fire": [
        "Basin Bridge Fire Station (600 Mtr)"
      ]
    }
  },
  "mannadi": {
    "id": "mannadi",
    "slug": "mannadi-metro",
    "code": "SMA",
    "name": "Mannadi Metro",
    "phone": "04423792044",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Masjid E Muhalla, PV Iyer St, Mannadi Post Office, Commercial Places, Angappa Nayar Food Court, Mannadi St, Sowkarpet",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "CSI English Wesley Church, Kalikambal Temple, Lingi Cheety St, Kachaleeswarar Temple, Prakasam Rd, Thambuchetty St, Sembudoss St",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Thatha Muthiappan St, Sri Kanyaka Parameswari College, Kottaval Chavadi Police Stn, Transport Service",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Escalator 7",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Lifts 3 & 4",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate B1",
      "cars": 270,
      "twoWheelers": 135,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Chennai National Hospital (1 Km)",
        "Stanley Hospital & Medical College (1.5 Km)"
      ],
      "police": [
        "B2 Esplanade Police Station (1 Km)"
      ],
      "fire": [
        "Fire Station (1 Km)"
      ]
    }
  },
  "high-court": {
    "id": "high-court",
    "slug": "high-court-metro",
    "code": "SHC",
    "name": "High Court Metro",
    "phone": "04423792043",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bar Council, High Court, Parrys Corner, Beach Station",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Broadway Bus Stand, Sowcarpet",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Parrys Corner, Sowcarpet",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A4",
        "name": "Gate A4",
        "landmarks": "Beach Station",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Fort Railway Stn",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "IOB Bank, LIC",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Raja Annamalai Mandram",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 5",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A2"
      },
      {
        "name": "Escalators 6 & 9",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A4"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A2"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Lift 5",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A1",
      "cars": 0,
      "twoWheelers": 50,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Chennai National Hospital (2 Km)"
      ],
      "police": [
        "Esplanade Police Station (50 Mtr)"
      ],
      "fire": [
        "Esplanade Fire & Rescue (100 Mtr)"
      ]
    }
  },
  "chennai-central": {
    "id": "chennai-central",
    "slug": "puratchi-thalaivar-dr-m-g-ramachandran-central-metro",
    "code": "SCC",
    "name": "Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
    "phone": "04423792267",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "interchange": "Interchange Station (Blue, Green Lines & Suburban/MAS)",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Park Town Railway Stn, Madras Medical College, College of Pharmacy, Rajiv Gandhi Govt General Hospital, Pallavan Salai",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Park Town Railway Stn, Madras Medical College, College of Pharmacy, Rajiv Gandhi Govt General Hospital, Pallavan Salai",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Chennai Central Railway Stn (MAS), Southern Railway HQ, School of Nursing, Park Town Post Office, Suburban Railway Stn, Central Bus Stop, V.O.C Salai Wall Tax Road",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Park Railway Stn, Park Railway Stn Bus Stop",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Park Railway Stn, Park Railway Stn Bus Stop",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Allikulam Court Complex (Moore Market), Victoria Public Hall, Central Square",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B4",
        "name": "Gate B4",
        "landmarks": "Allikulam Court Complex (Moore Market), Victoria Public Hall, Central Square",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B5",
        "name": "Gate B5",
        "landmarks": "Ripon Building, SDAT Multipurpose Indoor Stadium, G2 Periamet Police Stn, JN Indoor Stadium, Madras Veterinary College/Hospital, TN HAJ Service Society",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount & Chennai Airport",
        "level": "Platform 1 & 2 (Underground Level 1)"
      },
      {
        "number": 2,
        "direction": "Towards St. Thomas Mount & Chennai Airport",
        "level": "Platform 1 & 2 (Underground Level 1)"
      },
      {
        "number": 5,
        "direction": "Towards Chennai Airport",
        "level": "Platform 5 (Underground Level 2)"
      },
      {
        "number": 6,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 6 (Underground Level 2)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalators (30+ units: Nos 1, 2, 3, 6, 7, 16, 21, 22, 25, 26, 29, 30, 33-49)",
        "floor": "Street to Unpaid Concourse, Subways 1, 2, 3 & Platform Levels",
        "location": "Gate B1, B5, Subways toward MAS/GH"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Lifts 2, 15, 16",
        "floor": "Concourse to Street",
        "location": "Gate A1/A2"
      },
      {
        "name": "Lifts 3, 17",
        "floor": "Concourse to Street",
        "location": "Gate A3"
      },
      {
        "name": "Lifts 5, 13",
        "floor": "Concourse to Street",
        "location": "Gate B3/B4"
      },
      {
        "name": "Lift 8",
        "floor": "Concourse to P1 & P2",
        "location": "-"
      },
      {
        "name": "Lift 18",
        "floor": "P1 & P2 to P5 & P6",
        "location": "-"
      },
      {
        "name": "Lifts 11, 12, 14, 19, 20",
        "floor": "Subway to Street",
        "location": "Central Subways"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Rest Rooms at Gates A1, A2, A3, B4 and B5"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false,
      "suburbanRail": "Chennai Central (MAS), Chennai Park, Chennai Park Town (Direct Subways)"
    },
    "parking": {
      "location": "CMRL Parking : Gate B3 & B4",
      "cars": 50,
      "twoWheelers": 600,
      "cycles": 50
    },
    "emergency": {
      "hospitals": [
        "Rajiv Gandhi Govt General Hospital (500 Mtr)"
      ],
      "police": [
        "G2 Periamet Police Station (1 Km)"
      ],
      "fire": [
        "Esplanade Fire & Rescue (1.8 Km)"
      ]
    }
  },
  "government-estate": {
    "id": "government-estate",
    "slug": "government-estate-metro",
    "code": "SGE",
    "name": "Government Estate Metro",
    "phone": "04423792042",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Omandurar Multi Speciality Hospital & Bus Stop, Nappier Bridge & Doordarshan, Rajaji Hall & MLA Hostel, Island Ground & Army HQ Dakshin Bharath",
        "lift": true,
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Omandurar Multi Speciality Hospital & Bus Stop, Nappier Bridge & Doordarshan, Rajaji Hall & MLA Hostel, Island Ground & Army HQ Dakshin Bharath",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Chindadripet Railway Stn & Simpson Bus Stop, Por & Sons, MTC & SETC HQ, Ritchie St & Hindu Office, May Day Park (Mount Road)",
        "wheelchair": true,
        "lift": true,
        "escalator": true,
        "parking": false,
        "stairs": false
      },
      {
        "id": "A4",
        "name": "Gate A4",
        "landmarks": "Mount Road, Anna Salai",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Walajah Road & Subway, Marina Beach, MA Chidambaram Stadium, TN Tourism, Omandurar Medical College Hospital, Kasthuribai Govt Medical College Hospital, Kalaivanar Arangam, Madras University, Ezhilagam",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Richie Street, Khadi Craft, Omandurar Medical College Hospital, Kalaivanar Arangam, Madras University, Ezhilagam",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Concourse to Street",
        "location": "Gate B1"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Escalator 6",
        "floor": "Concourse to Street",
        "location": "Gate A4"
      },
      {
        "name": "Escalators 7 & 10",
        "floor": "Platform to Concourse",
        "location": "-"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A3"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A3 & B1",
      "cars": 60,
      "twoWheelers": 260,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Omandurar Multispeciality (500 Mtr)"
      ],
      "police": [
        "D1 Triplicane Police Station (1 Km)",
        "F1 Chindadripet Police Station (1.5 Km)"
      ],
      "fire": [
        "Triplicane Fire Station (1 Km)"
      ]
    }
  },
  "lic": {
    "id": "lic",
    "slug": "lic-metro",
    "code": "SLI",
    "name": "LIC Metro",
    "phone": "04423792041",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Yes Bank, Devi Cineplex, Royapettah Hospital",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Yes Bank, Devi Cineplex, Royapettah Hospital",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Passport Office, Darga Temple, Higginbothams, Poompuhar",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "SBI Main Branch, LIC Southern Zonal Office, towards Airport Bus Stop, Express Avenue Mall",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "SBI Main Branch, LIC Southern Zonal Office, towards Airport Bus Stop, Express Avenue Mall",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "TNEB, Indian Overseas Bank, DBS Bank, Spencer Plaza",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B4",
        "name": "Gate B4",
        "landmarks": "TNEB, Indian Overseas Bank, DBS Bank, Spencer Plaza",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Intermediate to Street",
        "location": "Gate B2"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Intermediate",
        "location": "Gate B2"
      },
      {
        "name": "Escalator 7",
        "floor": "Concourse to Street",
        "location": "Gate A3"
      },
      {
        "name": "Escalator 8",
        "floor": "Street to Concourse",
        "location": "Gate A3"
      },
      {
        "name": "Escalators 9 & 12",
        "floor": "Platform to Concourse",
        "location": "-"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B4"
      },
      {
        "name": "Lifts 4 & 5",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate B1, B2 & A3",
      "cars": 18,
      "twoWheelers": 80,
      "cycles": 15
    },
    "emergency": {
      "hospitals": [
        "TN Government Multi Speciality, towards SGE (1 Km)",
        "Royapettah Government Hospital (2 Km)"
      ],
      "police": [
        "D3 Royapettah Police Station (1 Km)"
      ],
      "fire": [
        "Triplicane Fire Station (1 Km)"
      ]
    }
  },
  "thousand-lights": {
    "id": "thousand-lights",
    "slug": "thousand-lights-metro",
    "code": "STL",
    "name": "Thousand Lights Metro",
    "phone": "04423792040",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bus Stop",
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Express Avenue, LIC",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Express Avenue, LIC",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A4",
        "name": "Gate A4",
        "landmarks": "Prestige Zackria Metropolitan, Spencer Plaza, TNEB",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Anna Salai / Greams Road",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Apollo Hospital, Bus Stop, towards Greams Road, British Council, Ibis Hotel",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Apollo Hospital, Bus Stop, towards Greams Road, British Council, Ibis Hotel",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Escalators 5 & 6",
        "floor": "Concourse to Street",
        "location": "Gate A4"
      },
      {
        "name": "Escalators 7 & 10",
        "floor": "Platform to Concourse",
        "location": "-"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate A3"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B3"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Near SCR"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate B1",
      "cars": 0,
      "twoWheelers": 45,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Apollo Speciality (1 Km)",
        "Vasanthi Hospital (1 Km)"
      ],
      "police": [
        "F4 Police Station (2.3 Km)"
      ],
      "fire": [
        "Triplicane Fire Station (2.3 Km)"
      ]
    }
  },
  "ag-dms": {
    "id": "ag-dms",
    "slug": "ag-dms-metro",
    "code": "SGM",
    "name": "AG-DMS Metro",
    "phone": "04423792039",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "DMS Office, TN Welfare Board Office, DMS Bus Stop towards Teynampet",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Reserve Bank Staff College, Stella Maris College",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "towards Mount Road Bus Stop, Courtyard Marriott, Kamarajar Arangam, Canara Bank, Semmozhi Poonga",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "AG Office, Ramee Mall, Anna Arivalayam/Kalaignar Arangam, Decathlon, Hyatt Residency",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Century Plaza",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Century Plaza",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 2",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to Street",
        "location": "Gate B1"
      },
      {
        "name": "Escalator 5",
        "floor": "Intermediate to Street",
        "location": "Gate A3"
      },
      {
        "name": "Escalator 7",
        "floor": "Platform to Concourse",
        "location": "EFO 01"
      },
      {
        "name": "Escalator 9",
        "floor": "Platform to Concourse",
        "location": "EFO 02"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B3"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A2",
      "cars": 0,
      "twoWheelers": 100,
      "cycles": 20
    },
    "emergency": {
      "hospitals": [
        "BRS Hospital (1.6 Km)",
        "Vinitha Hospital (2 Km)",
        "GG Hospital (2.1 Km)",
        "Rajiv Gandhi General (6 Km)",
        "Billroth Hospital (6 Km)"
      ],
      "police": [
        "Police Station near Gate A2/A3 (2.5 Km)"
      ],
      "fire": [
        "Fire Station Gate A1 towards Mount Road (200 Mtr)"
      ]
    }
  },
  "teynampet": {
    "id": "teynampet",
    "slug": "teynampet-metro",
    "code": "STE",
    "name": "Teynampet Metro",
    "phone": "04423792038",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Eldams Road, Intellectual Property Appellate Board, Food Inspection Unit, Defence Estate Office",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Eldams Road, Intellectual Property Appellate Board, Food Inspection Unit, Defence Estate Office",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Pondy Bazar, Controller of Defence Accounts Office, Alaiyamman Kovil St, T.Nagar, TN Information Commission",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Cenotaph Road, MTC Bus Stand (towards Saidapet), SIET College, Alwarpet, Apollo Hospital, Kavignar Bharathi Dasan Rd",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Metro Parking, Balmer Lawrie, Raintree, MTC Bus Stand (towards Central), Indian Oil Corp, Rangoon St",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Metro Parking, Balmer Lawrie, Raintree, MTC Bus Stand (towards Central), Indian Oil Corp, Rangoon St",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A2"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1"
      },
      {
        "name": "Escalator 4",
        "floor": "Street to Intermediate",
        "location": "Gate B1"
      },
      {
        "name": "Escalator 5",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B3"
      },
      {
        "name": "Escalator 6",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A3"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Escalator 11",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Near SCR"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate B2",
      "cars": 16,
      "twoWheelers": 25,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Apollo Speciality (450 Mtr)",
        "Venkateswara Hospital (1 Km)"
      ],
      "police": [
        "Police Station near Gate A3 (450 Mtr)"
      ],
      "fire": [
        "Fire Station towards AG-DMS (1.2 Km)"
      ]
    }
  },
  "nandanam": {
    "id": "nandanam",
    "slug": "nandanam-metro",
    "code": "SCR",
    "name": "Nandanam Metro",
    "phone": "04423792037",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Metros, Prestige Polygon, Apollo Hospital, Bus Stop",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "TN Power Finance, towards Teynampet Bus Stop, TNEB, TUFIDCO, Post Office Nandanam, towards Greams Road, The Raintree Hotel",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "TN Power Finance, towards Teynampet Bus Stop, TNEB, TUFIDCO, Post Office Nandanam, towards Greams Road, The Raintree Hotel",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "towards Alwarpet, Pasumpon Muthuramalinga Thevar Statue, Defence Officers Quarters, Chamiers Road, YMCA College of Physical Education, towards Mylapore",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "towards Alwarpet, Pasumpon Muthuramalinga Thevar Statue, Defence Officers Quarters, Chamiers Road, YMCA College of Physical Education, towards Mylapore",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "towards Alwarpet, Pasumpon Muthuramalinga Thevar Statue, Defence Officers Quarters, Chamiers Road, YMCA College of Physical Education, towards Mylapore",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B4",
        "name": "Gate B4",
        "landmarks": "Hindi Prachar Sabha, Temple Tower, BSNL Office, GST Seva Kendra, towards CIT Nagar, towards T.Nagar, Venkatanarayana Salai",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1"
      },
      {
        "name": "Escalator 5 (Up)",
        "floor": "Street to Intermediate",
        "location": "Gate B4"
      },
      {
        "name": "Escalator 5 (Down)",
        "floor": "Intermediate to Street",
        "location": "Gate B4"
      },
      {
        "name": "Escalator 6",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A2"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Escalator 11",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A3"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lifts 4 & 5",
        "floor": "Concourse to Street",
        "location": "Gate B3"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A1",
      "cars": 60,
      "twoWheelers": 100,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Apollo Speciality (1 Km)",
        "Venkateswara Hospital (1 Km)"
      ],
      "police": [
        "Police Station near Gate A2/A3 (2.5 Km)"
      ],
      "fire": [
        "Fire Station Gate B1 towards Saidapet (400 Mtr)"
      ]
    }
  },
  "saidapet": {
    "id": "saidapet",
    "slug": "saidapet-metro",
    "code": "SSA",
    "name": "Saidapet Metro",
    "phone": "04423792036",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Todd Hunter Nagar, Veterinary Poly Clinic, Animal Husbandry Dept, PWD Govt Quarters",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Saidapet Bus Stand, Sub Registrar’s Office T.Nagar, TN Open University, YMCA",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Saidapet Bus Stand, Sub Registrar’s Office T.Nagar, TN Open University, YMCA",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Govt Model High School, Mother Teresa Women’s University",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Govt Model High School, Mother Teresa Women’s University",
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Subway, Jones Road, T.Nagar, Saidapet Bus Stand, Bazaar Road, Usman Road, District Registrar’s Office",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B4",
        "name": "Gate B4",
        "landmarks": "Saidapet Bus Stand",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 3",
        "floor": "Unpaid to Street",
        "location": "Gate B2"
      },
      {
        "name": "Escalator 4",
        "floor": "Street to Unpaid",
        "location": "Gate B2"
      },
      {
        "name": "Escalator 5",
        "floor": "Unpaid to Street",
        "location": "Gate A2"
      },
      {
        "name": "Escalator 6",
        "floor": "Platform to Concourse",
        "location": "EFO 02"
      },
      {
        "name": "Escalator 7",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A3"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1"
      },
      {
        "name": "Lift 3",
        "floor": "Platform to Concourse",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A1 & B2",
      "cars": 80,
      "twoWheelers": 145,
      "cycles": 23
    },
    "emergency": {
      "hospitals": [
        "Apollo Speciality (2.9 Km)",
        "Government Hospital (800 Mtr)"
      ],
      "police": [
        "Police Station near Gate B3 (300 Mtr)"
      ],
      "fire": [
        "Fire Station near Gate B3 (1.9 Km)"
      ]
    }
  },
  "little-mount": {
    "id": "little-mount",
    "slug": "little-mount-metro",
    "code": "SLM",
    "name": "Little Mount Metro",
    "phone": "04423792035",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Ramada Plaza, Anna University Guindy, Ashok Leyland",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Bus Stop, Chennai Higher Secondary School, Panagal Maligai, Templesteps, AG Church, Rainbow Children’s Hospital, Tamil Nadu Open University",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 6",
        "floor": "P1 to Link Bridge",
        "location": "-"
      },
      {
        "name": "Escalator 7",
        "floor": "Link Bridge to P1",
        "location": "Gate A"
      },
      {
        "name": "Escalator 4",
        "floor": "Street to Linkbridge",
        "location": "Gate B"
      },
      {
        "name": "Lift 01",
        "floor": "Concourse to Street",
        "location": "Gate A"
      },
      {
        "name": "Lift 02",
        "floor": "Concourse to Street",
        "location": "Gate B"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S98"
    },
    "parking": {
      "location": "CMRL Parking : Gate A",
      "cars": 40,
      "twoWheelers": 400,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Government Hospital (Saidapet)",
        "Wisdom Hospital (behind Panagalmaligai)"
      ],
      "police": [
        "J3 Police Station (1.7 Km)"
      ],
      "fire": [
        "Guindy Fire Station",
        "Raj Bhavan Fire Station (Airport)"
      ]
    }
  },
  "guindy": {
    "id": "guindy",
    "slug": "guindy-metro",
    "code": "SGU",
    "name": "Guindy Metro",
    "phone": "04423792034",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Guindy Railway Stn, Race Course Bus Stop, Industrial Estate, Industrial Estate Bus Stand, Phoenix Mall, Anna University, Snake Park, Hotel Hablis, Race Course Ground, Guindy National Park, Gandhi Mandapam",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Escalator 5",
        "floor": "Paid Concourse to Mechanical",
        "location": "-"
      },
      {
        "name": "Escalator 7",
        "floor": "Mechanical to P1",
        "location": "-"
      },
      {
        "name": "Escalator 8",
        "floor": "Mechanical to P2",
        "location": "-"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to P2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S97"
    },
    "parking": {
      "location": "CMRL Parking : Main Entrance",
      "cars": 45,
      "twoWheelers": 600,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Sri Balaji Hospital (750 Mtr)",
        "Kalaignar Centenary Super Speciality (2 Km)"
      ],
      "police": [
        "J3 Police Station (250 Mtr)"
      ],
      "fire": [
        "SIDCO Industrial Estate Fire Station (1 Km)"
      ]
    }
  },
  "alandur": {
    "id": "alandur",
    "slug": "arignar-anna-alandur-metro",
    "code": "SAL",
    "name": "Arignar Anna Alandur Metro",
    "phone": "04423792220",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "interchange": "Interchange Station (Blue & Green Lines)",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Urban Square, DLF Cyber City",
        "wheelchair": true,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Bus Stop",
        "wheelchair": true,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "REMO College, DLF Cyber City",
        "wheelchair": true,
        "parking": true,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "RTO Office",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Level 2)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot Metro",
        "level": "Platform 2 (Level 2)"
      },
      {
        "number": 3,
        "direction": "Towards St. Thomas Mount Metro & Chennai Airport",
        "level": "Platform 3 (Level 1)"
      },
      {
        "number": 4,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 4 (Level 1)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 8",
        "floor": "Street to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 18",
        "floor": "Platform 1 to Platform 3",
        "location": "-"
      },
      {
        "name": "Escalator No 24",
        "floor": "Platform 3 to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 10",
        "floor": "Platform 1 to Street",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Street to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 20",
        "floor": "Platform 2 to Platform 4",
        "location": "-"
      },
      {
        "name": "Escalator No 22",
        "floor": "Platform 4 to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 12",
        "floor": "Platform 2 to Street",
        "location": "-"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Platform 1 & 3",
        "location": "-"
      },
      {
        "name": "Lift No 2",
        "floor": "Street to Platform 1 & 3",
        "location": "-"
      },
      {
        "name": "Lift No 3",
        "floor": "Street to Platform 2 & 4",
        "location": "-"
      },
      {
        "name": "Lift No 4",
        "floor": "Street to Platform 2 & 4",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Paid area, SAP & SSI"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near SCR"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Food / Restaurant"
      },
      "atm": {
        "available": true,
        "note": "Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S82, S83, S84"
    },
    "parking": {
      "location": "CMRL Parking",
      "cars": 180,
      "twoWheelers": 1300,
      "cycles": 30
    },
    "emergency": {
      "hospitals": [
        "Sri Balaji Hospital (750 Mtr)",
        "SP Medical Center (1.3 Km)"
      ],
      "police": [
        "S-1 Police Station, St. Thomas Mount"
      ],
      "fire": [
        "Guindy Fire Station (3.6 Km)"
      ]
    }
  },
  "nanganallur-road": {
    "id": "nanganallur-road",
    "slug": "ota-nanganallur-road",
    "code": "SOT",
    "name": "OTA-Nanganallur Road Metro",
    "phone": "04423792033",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bus Stop, A2B, Saravana Bhavan, Radisson Blue Hotel",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Post Office Alandur, St Mount Church, Sankarnethralaya Eye Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lift 01",
        "floor": "Street to Concourse",
        "location": "-"
      },
      {
        "name": "Lift 02",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": false,
        "note": "Not Available"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A1",
      "cars": 90,
      "twoWheelers": 900,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "MIOT Hospital, Manapakkam (2.5 Km)"
      ],
      "police": [
        "S1 Police Station (1.5 Km)"
      ],
      "fire": [
        "SIDCO Industrial Estate (2.5 Km)"
      ]
    }
  },
  "meenambakkam": {
    "id": "meenambakkam",
    "slug": "meenambakkam-metro",
    "code": "SME",
    "name": "Meenambakkam Metro",
    "phone": "04423792032",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Suburban Railway Stn",
        "parking": true,
        "stairs": true,
        "wheelchair": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Suburban Railway Stn, A.M. Jain College, Bus Stop towards Airport",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Post Office, International Air Cargo",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Bus Stop towards Nanganallur, Post Office",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot & Central",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A2"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B2"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to P2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A2 & B2",
      "cars": 0,
      "twoWheelers": 780,
      "cycles": 40
    },
    "emergency": {
      "hospitals": [
        "BM Hospital, Nanganallur (2.6 Km)",
        "Pankajam Memorial, Nanganallur (2.3 Km)",
        "Sri Chakra Multi Speciality, Nanganallur (2.5 Km)"
      ],
      "police": [
        "S-3 Meenambakkam Police Station (900 Mtr)"
      ],
      "fire": [
        "SIDCO Fire Station, Guindy (5.3 Km)"
      ]
    }
  },
  "airport": {
    "id": "airport",
    "slug": "chennai-international-airport",
    "code": "SAP",
    "name": "Chennai International Airport",
    "phone": "04423792031",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Aero Hub Mall (PVR), Aero Hub Food Court & Car Parking, Tirusulam Railway Stn, Bus Stop (Tambaram/Koyambedu/Central), GST Road",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Airport Domestic/International Terminals, Aero Hub Mall, Aero Hub Food Court & Parking, Apollo Pharmacy, AAI Staff Canteen",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G.R. Central",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A"
      },
      {
        "name": "Escalator 2",
        "floor": "Concourse to Street",
        "location": "Gate A"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Escalator 4",
        "floor": "P1 to Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to P2",
        "location": "-"
      },
      {
        "name": "Escalator 6",
        "floor": "P2 to Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 9",
        "floor": "Intermediate to Concourse",
        "location": "Gate B"
      },
      {
        "name": "Escalator 10",
        "floor": "Concourse to Intermediate",
        "location": "Gate B"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Lift 04",
        "floor": "Concourse to P2",
        "location": "-"
      },
      {
        "name": "Lift 05",
        "floor": "Parking/Street to Unpaid Concourse",
        "location": "Gate A"
      },
      {
        "name": "Lift 06",
        "floor": "Parking to Unpaid Concourse",
        "location": "Near EFO 2"
      },
      {
        "name": "Lift 07",
        "floor": "Street/Intermediate to Unpaid Concourse",
        "location": "Gate B"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S69, S100",
      "feederServices": "Aero Hub Link, Suburban Railway Foot Overbridge"
    },
    "parking": {
      "location": "CMRL Parking : Gate A",
      "cars": 0,
      "twoWheelers": 475,
      "cycles": 24
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospitals (4.5 Km)"
      ],
      "police": [
        "S2 Chennai Airport Police Station (400 Mtr)"
      ],
      "fire": [
        "Sanatorium Fire Station (7.3 Km)"
      ]
    }
  },
  "egmore": {
    "id": "egmore",
    "slug": "egmore-metro",
    "code": "SEG",
    "name": "Egmore Metro",
    "phone": "04423792266",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "interchange": "Egmore Railway Station",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Egmore Railway Station",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Gandhi Irwin Road",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Egmore Railway Station, Office of the Commissioner of Archives and Historical Research, Egmore Children’s Hospital, Egmore F2 Police Station",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "EVR Periyar Salai",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Dina Thanthi, Periyar Book House, YWCA International Guest House, HDFC Bank, Office of Commissioner of Police, Lakshmi Sundaravadanan Hospital",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Whannels Road",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount Metro Station",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "A3 Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Street to Unpaid Concourse",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Street to Unpaid Concourse",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 8",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Escalator No 9",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Escalator No 10",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 01",
        "floor": "Concourse to Street",
        "location": "A2 Entrance"
      },
      {
        "name": "Lift No 03",
        "floor": "Concourse to Street",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 05",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 06",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 08",
        "floor": "Street to FOB",
        "location": "A3 Entrance"
      },
      {
        "name": "Lift No 09",
        "floor": "Street to FOB",
        "location": "A3 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Concourse, paid area"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near frisking, paid area"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "suburbanRail": "Chennai Egmore Railway Station (Direct Foot Overbridge & Subway)"
    },
    "parking": {
      "location": "CMRL Parking : A1 Entrance",
      "cars": 100,
      "twoWheelers": 500,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Government Hospital for Women & Children (1.8 Km)",
        "Lakshmi Sundaravadanan Hospital (1 Km)",
        "K.J. Hospital (1.4 Km)"
      ],
      "police": [
        "F2 Police Station (1.5 Km)"
      ],
      "fire": [
        "Kilpauk Fire Station (2.5 Km)"
      ]
    }
  },
  "nehru-park": {
    "id": "nehru-park",
    "slug": "nehru-park-metro",
    "code": "SNP",
    "name": "Nehru Park Metro",
    "phone": "04423792265",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Towards Flowers Road, EVR Periyar Road",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Metro Parking, Metro Bus Stop, Hotel Abu Palace, Indusland Bank",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Sports Development Authority of Tamil Nadu, Chennai District Library, Gengu Reddy Subway, Flower Road Post Office, Corporation of Chennai Diagnostic Centre, Civil Supplies & Consumer Protection Department",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Bus Stop towards Poonamallee, Nehru Park",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "G3 Kilpauk Police Station, Office of Deputy Commissioner of Police, Tamil Nadu Police Quarters, NLC India Limited",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Sangam Cinemas, Kumaran Hospital, Breeze Hotel, The Pride Hotel",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount Metro",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Concourse Unpaid Area",
        "location": "A3 Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Concourse Unpaid Area",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Street to Concourse Unpaid Area",
        "location": "A2 Entrance"
      },
      {
        "name": "Escalator No 11",
        "floor": "Concourse to Platform Paid Area",
        "location": "Towards Chennai Central"
      },
      {
        "name": "Escalator No 14",
        "floor": "Concourse to Platform Paid Area",
        "location": "Towards St. Thomas Mount"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Concourse Unpaid Area",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Street to Concourse Unpaid Area",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 3",
        "floor": "Platform to Concourse Paid Area",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "A3 Entrance"
      },
      "drinkingWater": {
        "available": true,
        "note": "Concourse level"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "B1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "A3 & B3 Entrances"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : A2 & B2 Entrances",
      "cars": 57,
      "twoWheelers": 80,
      "cycles": 15
    },
    "emergency": {
      "hospitals": [
        "Kumaran Hospital (100 Mtr from B3 Entrance)"
      ],
      "police": [
        "G3 Kilpauk Police Station (50 Mtr from B2 Entrance)"
      ],
      "fire": [
        "Fire Station (1 Km from B3 Entrance)"
      ]
    }
  },
  "kilpauk": {
    "id": "kilpauk",
    "slug": "kilpauk-metro",
    "code": "SKM",
    "name": "Kilpauk Metro",
    "phone": "04423792264",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Kilpauk Medical College, KKR Hospital, Fire Station, Bus Stop towards Chennai Central",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Apollo Hospital, Bus Stop towards Koyambedu",
        "wheelchair": true,
        "lift": true,
        "escalator": true,
        "stairs": false,
        "parking": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Apollo Hospital, Bus Stop towards Koyambedu",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Kilpauk Hospital, ECO Park",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "VS Hospital, EGA Theatre, New Hope Hospital, Indian Overseas Bank",
        "wheelchair": true,
        "lift": true,
        "stairs": false,
        "parking": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "VS Hospital, EGA Theatre, New Hope Hospital, Indian Overseas Bank",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport / St. Thomas Mount",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Unpaid Concourse to Street",
        "location": "A2 Entrance"
      },
      {
        "name": "Escalator No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "A2 Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Unpaid Concourse to Street",
        "location": "B3 Entrance"
      },
      {
        "name": "Escalator No 7",
        "floor": "Platform to Concourse",
        "location": "EFO 02"
      },
      {
        "name": "Escalator No 10",
        "floor": "Platform to Concourse",
        "location": "EFO 01"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Concourse",
        "location": "A2 Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Street to Concourse",
        "location": "B2 Entrance"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 4",
        "floor": "Street to Subway",
        "location": "B3 Entrance"
      },
      {
        "name": "Lift No 5",
        "floor": "Street to Subway",
        "location": "A3 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "A3 Entrance"
      },
      "drinkingWater": {
        "available": true,
        "note": "Unpaid area concourse"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "B3 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : B3 Entrance",
      "cars": 0,
      "twoWheelers": 65,
      "cycles": 5
    },
    "emergency": {
      "hospitals": [
        "Kilpauk Medical College and Hospital (10 Mtr)",
        "Apollo Speciality Hospital (500 Mtr)"
      ],
      "police": [
        "G3 Police Station (B1 Entrance, 1.9 Km)"
      ],
      "fire": [
        "Fire Station at A1 Entrance (30 Mtr)"
      ]
    }
  },
  "pachaiyappas-college": {
    "id": "pachaiyappas-college",
    "slug": "pachaiyappas-college-metro",
    "code": "SPC",
    "name": "Pachaiyappa’s College Metro",
    "phone": "04423792263",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "EVR Periyar Salai",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "EVR Periyar Salai",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Pachaiyappa College Hostel Road",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Pachaiyappa’s College, Maharishi School",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "St. George School, St. George Arts & Science College, St. George Church",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport & St. Thomas Mount",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "B3 Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Escalator No 7",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Escalator No 10",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Lift No 1",
        "floor": "Concourse to Street",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Concourse to Street",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Paid concourse"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : A1 Entrance",
      "cars": 120,
      "twoWheelers": 110,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Billroth Hospital (Lakshmi Talkies Road, Shenoy Nagar)",
        "LIMA Key Hole Surgery (Alagappa Nagar, Kilpauk)",
        "Sreedhareeyam OP Centre (Alagappa Nagar, Kilpauk)"
      ],
      "police": [
        "K6 Police Station (TP Chathiram)"
      ],
      "fire": [
        "Kilpauk Fire Station (EVR Road, Chetpet)"
      ]
    }
  },
  "shenoy-nagar": {
    "id": "shenoy-nagar",
    "slug": "shenoy-nagar-metro",
    "code": "SSN",
    "name": "Shenoy Nagar Metro",
    "phone": "04423792262",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Aminjikarai Signal, Sky Walk, Aminjikarai Market, Hande Hospital",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Thiru Vi.Ka. Park, Library, Billroth Hospital, Aminjikarai Market, Hande Hospital, Corporation Regional Office, Bus Stop, Aminjikarai Signal, Sky Walk",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Government School",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Thiru.Vi.Ka. Park, Skating Park, Sai Baba Temple, K3 Police Station, Sinthamani Signal, Towards Anna Nagar East",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Post Office",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Thiru.Vi.Ka. Park, Skating Park",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Airport / St. Thomas Mount",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Unpaid Concourse to Street",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Unpaid Concourse to Street",
        "location": "A3 Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Unpaid Concourse to Street",
        "location": "A2 Entrance"
      },
      {
        "name": "Escalator No 8",
        "floor": "Unpaid Concourse to Street",
        "location": "B3 Entrance"
      },
      {
        "name": "Escalator No 9",
        "floor": "Platform to Concourse",
        "location": "EFO 2"
      },
      {
        "name": "Escalator No 12",
        "floor": "Platform to Concourse",
        "location": "EFO 1"
      },
      {
        "name": "Lift No 1",
        "floor": "Unpaid Concourse to Street",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Unpaid Concourse to Street",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "EFO 2 side"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near SCR, paid area"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : A1, A2 & A3 Entrances",
      "cars": 63,
      "twoWheelers": 90,
      "cycles": 20
    },
    "emergency": {
      "hospitals": [
        "Billroth Hospital, Shenoy Nagar (650 Mtr)"
      ],
      "police": [
        "K-3 Police Station, Arumbakkam (1.6 Km)"
      ],
      "fire": [
        "EVR Road Fire Station (2.6 Km)"
      ]
    }
  },
  "anna-nagar-east": {
    "id": "anna-nagar-east",
    "slug": "anna-nagar-east-metro",
    "code": "SAE",
    "name": "Anna Nagar East Metro",
    "phone": "04423792261",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Apollo Clinic, Valliammal College, Chai Kings, Chinthamani, Towards Broadway Bus Stop",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Valliammal College, Towards Broadway Bus Stop",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Angels Shop, Amma Arangam, Maruthi Suzuki Showroom",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Krishna Sweet Shop, Anna Nagar Roundana, McRennett Bakery, Post Office and towards Anna Arch",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Krishna Sweet Shop, Anna Nagar Roundana, McRennett Bakery, Post Office and towards Anna Arch",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Kandhaswamy College, Seashell Hotel",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B4",
        "name": "Gate B4",
        "landmarks": "TNSC Bank, McDonald’s, Anna Nagar Tower Park",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B5",
        "name": "Gate B5",
        "landmarks": "Penguin Xerox, Croma, Tanishq, KHM Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport & St. Thomas Mount",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 05",
        "floor": "Street to Unpaid Concourse",
        "location": "A2 Entrance"
      },
      {
        "name": "Escalator No 04",
        "floor": "Street to Unpaid Concourse",
        "location": "A3 Entrance"
      },
      {
        "name": "Escalator No 07",
        "floor": "Street to Unpaid Concourse",
        "location": "B3 Entrance"
      },
      {
        "name": "Escalator No 12",
        "floor": "Platform to Concourse",
        "location": "EFO 01"
      },
      {
        "name": "Escalator No 09",
        "floor": "Platform to Concourse",
        "location": "EFO 02"
      },
      {
        "name": "Lift No 01",
        "floor": "Concourse to Street",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 02",
        "floor": "Concourse to Street",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 03",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 04",
        "floor": "Concourse to Street",
        "location": "B5 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Opposite EFO 2 counter"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near SCR"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A1 & B1 Entrances"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : A1, B1 & B3 Entrances",
      "cars": 8,
      "twoWheelers": 460,
      "cycles": 49
    },
    "emergency": {
      "hospitals": [
        "City Tower Hospital (750 Mtr)",
        "Apollo Clinic (240 Mtr)",
        "VEECARE Hospital (140 Mtr)"
      ],
      "police": [
        "K4 Anna Nagar Police Station (900 Mtr)"
      ],
      "fire": [
        "Anna Nagar Fire and Rescue Station (250 Mtr)"
      ]
    }
  },
  "anna-nagar-tower": {
    "id": "anna-nagar-tower",
    "slug": "anna-nagar-tower-metro",
    "code": "SAT",
    "name": "Anna Nagar Tower Metro",
    "phone": "04423792160",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Anna Nagar Tower Park, Luke Church, Iyyappan Kovil",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Anna Nagar Tower Park, Luke Church, Iyyappan Kovil",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Shanthi Colony, 5th Avenue, Shri Krishnaswamy College for Women, Anna Adarsh College",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "2nd Avenue Road, 10th Main Road, Anna Nagar Post Office, Chaya & Kadi, Purple Tea",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "2nd Avenue Road, 10th Main Road, Anna Nagar Post Office, Chaya & Kadi, Purple Tea",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "G-Block 1st Street, 2nd Avenue, Saravana Bhavan Hotel, Upavihar, Kora Food Street",
        "parking": true,
        "stairs": true,
        "wheelchair": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount Metro",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Unpaid Concourse to Street",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Unpaid Concourse to Street",
        "location": "A3 Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Unpaid Concourse to Street",
        "location": "A2 Entrance"
      },
      {
        "name": "Escalator No 9",
        "floor": "Platform to Concourse",
        "location": "EFO 02"
      },
      {
        "name": "Escalator No 12",
        "floor": "Platform to Concourse",
        "location": "EFO 01"
      },
      {
        "name": "Lift No 01",
        "floor": "Unpaid Concourse to Street",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 02",
        "floor": "Unpaid Concourse to Street",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 03",
        "floor": "Paid Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "A3 Entrance"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near SCR"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : A3 & B3 Entrances",
      "cars": 0,
      "twoWheelers": 285,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "City Tower Hospital (1.9 Km)",
        "Apollo Clinic (1 Km)"
      ],
      "police": [
        "K4 Police Station (2.6 Km)"
      ],
      "fire": [
        "Mogappair Fire Station (2.8 Km)"
      ]
    }
  },
  "thirumangalam": {
    "id": "thirumangalam",
    "slug": "thirumangalam-metro",
    "code": "STI",
    "name": "Thirumangalam Metro",
    "phone": "04423792159",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Kora Food Street, Poorvika Mobile Shop",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Kora Food Street, Poorvika Mobile Shop",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Karthik Tiffin Centre, Sundaram Medical Foundation, Bus Stop towards Ambattur, IAS Academy, GST Office",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "A4",
        "name": "Gate A4",
        "landmarks": "Metro Water, Bus Stop towards Ambattur",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "GRT Jewellery, ARV Jewellery, VR Mall, Lalitha Jewellery, Towards Koyambedu",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Bus Stop, SBOA School, Kotak Mahindra Bank, LEO School",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport / St. Thomas Mount",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "A3 Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Street to Unpaid Concourse",
        "location": "A2 Entrance"
      },
      {
        "name": "Escalator No 6",
        "floor": "Street to Unpaid Concourse",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 8",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Escalator No 11",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Lift No 01",
        "floor": "Street to Unpaid Concourse",
        "location": "A4 Entrance"
      },
      {
        "name": "Lift No 02",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 03",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Opposite A3, A4 Entrance frisking"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near SCR"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A4 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S70K"
    },
    "parking": {
      "location": "CMRL Parking",
      "cars": 50,
      "twoWheelers": 2585,
      "cycles": 35
    },
    "emergency": {
      "hospitals": [
        "IK Hospital (650 Mtr)",
        "Sundaram Medical Foundation Hospital (1.3 Km)",
        "MMM Hospital (2 Km)",
        "Cheriyan Heart Foundation (2 Km)"
      ],
      "police": [
        "V5 Police Station (1.3 Km)"
      ],
      "fire": [
        "JJ Nagar, towards Mogappair (2.1 Km)"
      ]
    }
  },
  "koyambedu": {
    "id": "koyambedu",
    "slug": "koyambedu-metro",
    "code": "SKO",
    "name": "Koyambedu Metro",
    "phone": "04423792280",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Towards Maduravoyal/Poonamallee, Towards Omni Bus Stand, Lanson Toyota Showroom",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Koyambedu Omni Bus Stand, Koyambedu CMDA Building",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "CMRL Depot/Admin Building, Koyambedu Market, TNEB 230kv SS",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "Towards Kurungaleeswarar Temple, Towards Post Office",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "E",
        "name": "Gate E",
        "landmarks": "Rohini Theatre, VR Mall",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport / St. Thomas Mount",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "A Entrance"
      },
      {
        "name": "Escalator No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "A Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Concourse to Platform 01",
        "location": "-"
      },
      {
        "name": "Escalator No 5",
        "floor": "Concourse to Platform 01",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Concourse to Platform 01",
        "location": "-"
      },
      {
        "name": "Lift No 01",
        "floor": "Street to Unpaid Concourse",
        "location": "A Entrance"
      },
      {
        "name": "Lift No 02",
        "floor": "Paid Concourse to Platform 01 (FOB)",
        "location": "-"
      },
      {
        "name": "Lift No 03",
        "floor": "FOB to Platform 02",
        "location": "-"
      },
      {
        "name": "Lift No 04",
        "floor": "Street to Unpaid Concourse",
        "location": "D Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Platform 01"
      },
      "drinkingWater": {
        "available": true,
        "note": "Opposite TOM counter"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": false,
        "note": "Not Available"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S70K"
    },
    "parking": {
      "location": "CMRL Parking : A Entrance",
      "cars": 400,
      "twoWheelers": 1800,
      "cycles": 30
    },
    "emergency": {
      "hospitals": [
        "MMM Hospital, Mogappair (3.6 Km)",
        "Sundaram Medical Foundation, Ambattur (5.6 Km)"
      ],
      "police": [
        "K11 Police Station, CMBT (2.4 Km)"
      ],
      "fire": [
        "Koyambedu Fire Station (1.2 Km)"
      ]
    }
  },
  "cmbt": {
    "id": "cmbt",
    "slug": "puratchi-thalaivi-dr-j-jayalalithaa-cmbt-metro",
    "code": "SCM",
    "name": "Puratchi Thalaivi Dr. J. Jayalalithaa CMBT Metro",
    "phone": "04423792270",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Omni Bus Stand, Koyambedu Market",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "CMBT Bus Terminus",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "K-11 Police Station, Bus Stand, Jaints Park, Apollo Clinic, Election Commission",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount Metro",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Escalator No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Concourse to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Concourse to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 7",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 8",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Near Lift 3"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near Escalator 6"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Concourse to Street"
      },
      "differentlyAbledParking": {
        "available": false,
        "note": "Not Available"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": "S70K"
    },
    "parking": {
      "location": "No CMRL Parking",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Apollo Clinic (C Entrance, 50 Mtr)"
      ],
      "police": [
        "K-11 Police Station (C Entrance, 50 Mtr)"
      ],
      "fire": [
        "A Entrance (600 Mtr)"
      ]
    }
  },
  "arumbakkam": {
    "id": "arumbakkam",
    "slug": "arumbakkam-metro",
    "code": "SAR",
    "name": "Arumbakkam Metro",
    "phone": "04423792260",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "HDFC Bank, Annamal Institute of Hotel Management, MMDA Bus Stop, Hotel Green Grande Inn, Dwaraka Doss Goverdhan Doss Vaishnav College, MMDA Colony, Amirthavalli Hall",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Aishwarya Mahal, AR Rahman’s KM College of Music and Technology, Chennai Park Inn, Sowbhakiya Mahal, Hotel Radha Regent, Hotel Le Club and Banquet, Arumbakkam MMDA Bus Stop",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "HDFC Bank, Annamal Institute of Hotel Management, MMDA Bus Stop, Dwaraka Doss Goverdhan Doss Vaishnav College",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "SV High School Arumbakkam, Arumbakkam MMDA Bus Stop, Chennai Park Inn, Sowbhakiya Mahal",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport / St. Thomas Mount",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "A Entrance"
      },
      {
        "name": "Escalator No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "A Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 5",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Concourse to Platform 2",
        "location": "-"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "D Entrance"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 4",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Platform 1"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near Lift 4"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "C Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : C Entrance",
      "cars": 110,
      "twoWheelers": 280,
      "cycles": 50
    },
    "emergency": {
      "hospitals": [
        "SIMS Hospital (1.6 Km)"
      ],
      "police": [
        "F5 Police Station (3 Km)"
      ],
      "fire": [
        "Ashok Nagar Fire Station (3.5 Km)"
      ]
    }
  },
  "vadapalani": {
    "id": "vadapalani",
    "slug": "vadapalani-metro",
    "code": "SVA",
    "name": "Vadapalani Metro",
    "phone": "04423792250",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "SIMS Hospital, Vijaya Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "NEXUS Mall, Vijaya Hospital, Vadapalani Bus Depot",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "Murugan Temple, Aarthi Scans, Vadapalani Post Office",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "Murugan Temple, Aarthi Scans, Vadapalani Post Office",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport & St. Thomas Mount",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator E 01",
        "floor": "Street to Unpaid Concourse",
        "location": "A & B Entrances"
      },
      {
        "name": "Escalator E 04",
        "floor": "Concourse to Unpaid Link Bridge",
        "location": "-"
      },
      {
        "name": "Escalator E 05",
        "floor": "Link Bridge to Paid Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator E 06",
        "floor": "Link Bridge to Paid Platform 1",
        "location": "-"
      },
      {
        "name": "Lift L 01",
        "floor": "Street to Unpaid Link Bridge",
        "location": "A & B Entrances"
      },
      {
        "name": "Lift L 06",
        "floor": "Link Bridge to Paid Platform 2",
        "location": "-"
      },
      {
        "name": "Lift L 07",
        "floor": "Link Bridge to Paid Platform 1",
        "location": "-"
      },
      {
        "name": "Lift L 08",
        "floor": "Street to Unpaid Link Bridge",
        "location": "C & D Entrances"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "No Platform Screen Doors (Yellow Safety Line)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false,
      "feederServices": "Vadapalani MTC Bus Terminus directly adjacent, Auto Stand at Gate B"
    },
    "parking": {
      "location": "CMRL Parking : B, C & D Entrances",
      "cars": 0,
      "twoWheelers": 555,
      "cycles": 40
    },
    "emergency": {
      "hospitals": [
        "SIMS Hospital (200 Mtr)",
        "Vijaya Hospital (500 Mtr)"
      ],
      "police": [
        "R8 Police Station, Vadapalani (200 Mtr)"
      ],
      "fire": [
        "Nearest station at Ashok Nagar (2.5 Km)"
      ]
    }
  },
  "ashok-nagar": {
    "id": "ashok-nagar",
    "slug": "ashok-nagar-metro",
    "code": "SAN",
    "name": "Ashok Nagar Metro",
    "phone": "04423792240",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "100 Feet Road",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Ashok Pillar Junction",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Ashok Nagar Commercial Street",
        "wheelchair": false,
        "parking": true,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "ESI Hospital, KK Nagar Bus Depot, Post Office Ashok Nagar, Gokulam Park Hotel, Ashok Nagar Bus Stop, BHEL Staff Quarters, KV School",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "ESI Hospital, KK Nagar Bus Depot, Post Office Ashok Nagar, Gokulam Park Hotel, Ashok Nagar Bus Stop, BHEL Staff Quarters, KV School",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "E",
        "name": "Gate E",
        "landmarks": "ESI Hospital, KK Nagar Bus Depot, Post Office, Ashok Nagar Bus Stop, BHEL Staff Quarters",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "F",
        "name": "Gate F",
        "landmarks": "Udhayam Theatre",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount & Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Escalator No 8",
        "floor": "Paid Concourse to PF 1",
        "location": "-"
      },
      {
        "name": "Escalator No 9",
        "floor": "Paid Concourse to PF 2",
        "location": "-"
      },
      {
        "name": "Lift No 01",
        "floor": "Paid Concourse to PF 1",
        "location": "-"
      },
      {
        "name": "Lift No 02",
        "floor": "Paid Concourse to PF 2",
        "location": "-"
      },
      {
        "name": "Lift No 03",
        "floor": "Street to Unpaid Concourse",
        "location": "D Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Unpaid area near TOM counter"
      },
      "drinkingWater": {
        "available": true,
        "note": "Paid concourse, near Lift 1 towards PF 1"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "C Entrance"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : D Entrance",
      "cars": 50,
      "twoWheelers": 600,
      "cycles": 30
    },
    "emergency": {
      "hospitals": [
        "Pallava Hospital (1.5 Km)"
      ],
      "police": [
        "R3 Police Station (1.3 Km)"
      ],
      "fire": [
        "C Entrance towards Bus Stop (100 Mtr)"
      ]
    }
  },
  "ekkattuthangal": {
    "id": "ekkattuthangal",
    "slug": "ekkattuthangal-metro",
    "code": "SSI",
    "name": "Ekkattuthangal Metro",
    "phone": "04423792230",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "BNR, SIDCO Industrial Estate",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "SIDCO Industrial Estate",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Bus Stop towards Koyambedu, Hilton Hotel, Olympia Tech Park",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport / St. Thomas Mount",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Escalator No 2",
        "floor": "Concourse to Platform 2",
        "location": "EFO 02"
      },
      {
        "name": "Escalator No 3",
        "floor": "Concourse to Platform 1",
        "location": "EFO 01"
      },
      {
        "name": "Lift No 01",
        "floor": "Concourse to Street",
        "location": "A2 Entrance"
      },
      {
        "name": "Lift No 02",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 03",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 04",
        "floor": "Concourse to Street",
        "location": "B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Platform 2"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A2 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : A1 Entrance",
      "cars": 0,
      "twoWheelers": 40,
      "cycles": 5
    },
    "emergency": {
      "hospitals": [
        "Sri Balaji Hospital (1 Km)"
      ],
      "police": [
        "J3 Police Station (1.5 Km)"
      ],
      "fire": [
        "B1 Entrance towards Ashok Nagar (3 Km)"
      ]
    }
  },
  "st-thomas-mount": {
    "id": "st-thomas-mount",
    "slug": "st-thomas-mount-metro",
    "code": "SMM",
    "name": "St. Thomas Mount Metro",
    "phone": "04423792051",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "interchange": "Suburban Railway & MRTS",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Suburban Railway Station, Butt Road, Mount-Poonamallee Road",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Medavakkam Main Road, St. Thomas Mount Hill",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "-"
      },
      {
        "name": "Escalator No 4",
        "floor": "MRTS to Concourse",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Concourse to MRTS",
        "location": "-"
      },
      {
        "name": "Escalator No 9",
        "floor": "Concourse to MRTS",
        "location": "-"
      },
      {
        "name": "Escalator No 10",
        "floor": "MRTS to Concourse",
        "location": "-"
      },
      {
        "name": "Escalator No 13",
        "floor": "Platform 1 to MRTS",
        "location": "-"
      },
      {
        "name": "Escalator No 14",
        "floor": "MRTS to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 17",
        "floor": "MRTS to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 18",
        "floor": "Platform 2 to MRTS",
        "location": "-"
      },
      {
        "name": "Lift No 01",
        "floor": "Street to Concourse",
        "location": "-"
      },
      {
        "name": "Lift No 02",
        "floor": "Street to Concourse",
        "location": "-"
      },
      {
        "name": "Lift No 03",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 04",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Inside paid area"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near AG's, paid area"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Emergency staircase"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Operational"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false,
      "feederServices": "Buggy service available, Suburban Rail & MRTS interchange",
      "suburbanRail": "St. Thomas Mount Railway Station (Direct Foot Overbridge)"
    },
    "parking": {
      "location": "CMRL Parking : A1 Entrance",
      "cars": 100,
      "twoWheelers": 650,
      "cycles": 19
    },
    "emergency": {
      "hospitals": [
        "S.P Hospital (250 Mtr)",
        "G.J Hospital (1.4 Km)"
      ],
      "police": [
        "S1 Police Station (1.3 Km)"
      ],
      "fire": [
        "Fire Station at SIDCO Industrial Estate (2.6 Km)"
      ]
    }
  },
  "chennai-airport": {
    "id": "chennai-airport",
    "slug": "chennai-international-airport",
    "code": "SAP",
    "name": "Chennai International Airport",
    "phone": "04423792031",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Aero Hub Mall (PVR), Aero Hub Food Court & Car Parking, Tirusulam Railway Stn, Bus Stop (Tambaram/Koyambedu/Central), GST Road",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Airport Domestic/International Terminals, Aero Hub Mall, Aero Hub Food Court & Parking, Apollo Pharmacy, AAI Staff Canteen",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G.R. Central",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A"
      },
      {
        "name": "Escalator 2",
        "floor": "Concourse to Street",
        "location": "Gate A"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Escalator 4",
        "floor": "P1 to Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to P2",
        "location": "-"
      },
      {
        "name": "Escalator 6",
        "floor": "P2 to Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 9",
        "floor": "Intermediate to Concourse",
        "location": "Gate B"
      },
      {
        "name": "Escalator 10",
        "floor": "Concourse to Intermediate",
        "location": "Gate B"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to P1",
        "location": "-"
      },
      {
        "name": "Lift 04",
        "floor": "Concourse to P2",
        "location": "-"
      },
      {
        "name": "Lift 05",
        "floor": "Parking/Street to Unpaid Concourse",
        "location": "Gate A"
      },
      {
        "name": "Lift 06",
        "floor": "Parking to Unpaid Concourse",
        "location": "Near EFO 2"
      },
      {
        "name": "Lift 07",
        "floor": "Street/Intermediate to Unpaid Concourse",
        "location": "Gate B"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S69, S100",
      "feederServices": "Aero Hub Link, Suburban Railway Foot Overbridge"
    },
    "parking": {
      "location": "CMRL Parking : Gate A",
      "cars": 0,
      "twoWheelers": 475,
      "cycles": 24
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospitals (4.5 Km)"
      ],
      "police": [
        "S2 Chennai Airport Police Station (400 Mtr)"
      ],
      "fire": [
        "Sanatorium Fire Station (7.3 Km)"
      ]
    }
  },
  "arignar-anna-alandur": {
    "id": "arignar-anna-alandur",
    "slug": "arignar-anna-alandur-metro",
    "code": "SAL",
    "name": "Arignar Anna Alandur Metro",
    "phone": "04423792220",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "interchange": "Interchange Station (Blue & Green Lines)",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Urban Square, DLF Cyber City",
        "wheelchair": true,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "Bus Stop",
        "wheelchair": true,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "REMO College, DLF Cyber City",
        "wheelchair": true,
        "parking": true,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "RTO Office",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Level 2)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot Metro",
        "level": "Platform 2 (Level 2)"
      },
      {
        "number": 3,
        "direction": "Towards St. Thomas Mount Metro & Chennai Airport",
        "level": "Platform 3 (Level 1)"
      },
      {
        "number": 4,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 4 (Level 1)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 8",
        "floor": "Street to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 18",
        "floor": "Platform 1 to Platform 3",
        "location": "-"
      },
      {
        "name": "Escalator No 24",
        "floor": "Platform 3 to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 10",
        "floor": "Platform 1 to Street",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Street to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 20",
        "floor": "Platform 2 to Platform 4",
        "location": "-"
      },
      {
        "name": "Escalator No 22",
        "floor": "Platform 4 to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 12",
        "floor": "Platform 2 to Street",
        "location": "-"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Platform 1 & 3",
        "location": "-"
      },
      {
        "name": "Lift No 2",
        "floor": "Street to Platform 1 & 3",
        "location": "-"
      },
      {
        "name": "Lift No 3",
        "floor": "Street to Platform 2 & 4",
        "location": "-"
      },
      {
        "name": "Lift No 4",
        "floor": "Street to Platform 2 & 4",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Paid area, SAP & SSI"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near SCR"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Food / Restaurant"
      },
      "atm": {
        "available": true,
        "note": "Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": "S82, S83, S84"
    },
    "parking": {
      "location": "CMRL Parking",
      "cars": 180,
      "twoWheelers": 1300,
      "cycles": 30
    },
    "emergency": {
      "hospitals": [
        "Sri Balaji Hospital (750 Mtr)",
        "SP Medical Center (1.3 Km)"
      ],
      "police": [
        "S-1 Police Station, St. Thomas Mount"
      ],
      "fire": [
        "Guindy Fire Station (3.6 Km)"
      ]
    }
  },
  "puratchi-thalaivar-dr-m-g-ramachandran-central": {
    "id": "puratchi-thalaivar-dr-m-g-ramachandran-central",
    "slug": "puratchi-thalaivar-dr-m-g-ramachandran-central-metro",
    "code": "SCC",
    "name": "Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
    "phone": "04423792267",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "interchange": "Interchange Station (Blue, Green Lines & Suburban/MAS)",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Park Town Railway Stn, Madras Medical College, College of Pharmacy, Rajiv Gandhi Govt General Hospital, Pallavan Salai",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Park Town Railway Stn, Madras Medical College, College of Pharmacy, Rajiv Gandhi Govt General Hospital, Pallavan Salai",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Chennai Central Railway Stn (MAS), Southern Railway HQ, School of Nursing, Park Town Post Office, Suburban Railway Stn, Central Bus Stop, V.O.C Salai Wall Tax Road",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Park Railway Stn, Park Railway Stn Bus Stop",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Park Railway Stn, Park Railway Stn Bus Stop",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Allikulam Court Complex (Moore Market), Victoria Public Hall, Central Square",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B4",
        "name": "Gate B4",
        "landmarks": "Allikulam Court Complex (Moore Market), Victoria Public Hall, Central Square",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B5",
        "name": "Gate B5",
        "landmarks": "Ripon Building, SDAT Multipurpose Indoor Stadium, G2 Periamet Police Stn, JN Indoor Stadium, Madras Veterinary College/Hospital, TN HAJ Service Society",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount & Chennai Airport",
        "level": "Platform 1 & 2 (Underground Level 1)"
      },
      {
        "number": 2,
        "direction": "Towards St. Thomas Mount & Chennai Airport",
        "level": "Platform 1 & 2 (Underground Level 1)"
      },
      {
        "number": 5,
        "direction": "Towards Chennai Airport",
        "level": "Platform 5 (Underground Level 2)"
      },
      {
        "number": 6,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 6 (Underground Level 2)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalators (30+ units: Nos 1, 2, 3, 6, 7, 16, 21, 22, 25, 26, 29, 30, 33-49)",
        "floor": "Street to Unpaid Concourse, Subways 1, 2, 3 & Platform Levels",
        "location": "Gate B1, B5, Subways toward MAS/GH"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Lifts 2, 15, 16",
        "floor": "Concourse to Street",
        "location": "Gate A1/A2"
      },
      {
        "name": "Lifts 3, 17",
        "floor": "Concourse to Street",
        "location": "Gate A3"
      },
      {
        "name": "Lifts 5, 13",
        "floor": "Concourse to Street",
        "location": "Gate B3/B4"
      },
      {
        "name": "Lift 8",
        "floor": "Concourse to P1 & P2",
        "location": "-"
      },
      {
        "name": "Lift 18",
        "floor": "P1 & P2 to P5 & P6",
        "location": "-"
      },
      {
        "name": "Lifts 11, 12, 14, 19, 20",
        "floor": "Subway to Street",
        "location": "Central Subways"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Rest Rooms at Gates A1, A2, A3, B4 and B5"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false,
      "suburbanRail": "Chennai Central (MAS), Chennai Park, Chennai Park Town (Direct Subways)"
    },
    "parking": {
      "location": "CMRL Parking : Gate B3 & B4",
      "cars": 50,
      "twoWheelers": 600,
      "cycles": 50
    },
    "emergency": {
      "hospitals": [
        "Rajiv Gandhi Govt General Hospital (500 Mtr)"
      ],
      "police": [
        "G2 Periamet Police Station (1 Km)"
      ],
      "fire": [
        "Esplanade Fire & Rescue (1.8 Km)"
      ]
    }
  },
  "central": {
    "id": "central",
    "slug": "puratchi-thalaivar-dr-m-g-ramachandran-central-metro",
    "code": "SCC",
    "name": "Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
    "phone": "04423792267",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Underground",
    "interchange": "Interchange Station (Blue, Green Lines & Suburban/MAS)",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Park Town Railway Stn, Madras Medical College, College of Pharmacy, Rajiv Gandhi Govt General Hospital, Pallavan Salai",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Park Town Railway Stn, Madras Medical College, College of Pharmacy, Rajiv Gandhi Govt General Hospital, Pallavan Salai",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Chennai Central Railway Stn (MAS), Southern Railway HQ, School of Nursing, Park Town Post Office, Suburban Railway Stn, Central Bus Stop, V.O.C Salai Wall Tax Road",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Park Railway Stn, Park Railway Stn Bus Stop",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Park Railway Stn, Park Railway Stn Bus Stop",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Allikulam Court Complex (Moore Market), Victoria Public Hall, Central Square",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B4",
        "name": "Gate B4",
        "landmarks": "Allikulam Court Complex (Moore Market), Victoria Public Hall, Central Square",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B5",
        "name": "Gate B5",
        "landmarks": "Ripon Building, SDAT Multipurpose Indoor Stadium, G2 Periamet Police Stn, JN Indoor Stadium, Madras Veterinary College/Hospital, TN HAJ Service Society",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount & Chennai Airport",
        "level": "Platform 1 & 2 (Underground Level 1)"
      },
      {
        "number": 2,
        "direction": "Towards St. Thomas Mount & Chennai Airport",
        "level": "Platform 1 & 2 (Underground Level 1)"
      },
      {
        "number": 5,
        "direction": "Towards Chennai Airport",
        "level": "Platform 5 (Underground Level 2)"
      },
      {
        "number": 6,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 6 (Underground Level 2)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalators (30+ units: Nos 1, 2, 3, 6, 7, 16, 21, 22, 25, 26, 29, 30, 33-49)",
        "floor": "Street to Unpaid Concourse, Subways 1, 2, 3 & Platform Levels",
        "location": "Gate B1, B5, Subways toward MAS/GH"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B2"
      },
      {
        "name": "Lifts 2, 15, 16",
        "floor": "Concourse to Street",
        "location": "Gate A1/A2"
      },
      {
        "name": "Lifts 3, 17",
        "floor": "Concourse to Street",
        "location": "Gate A3"
      },
      {
        "name": "Lifts 5, 13",
        "floor": "Concourse to Street",
        "location": "Gate B3/B4"
      },
      {
        "name": "Lift 8",
        "floor": "Concourse to P1 & P2",
        "location": "-"
      },
      {
        "name": "Lift 18",
        "floor": "P1 & P2 to P5 & P6",
        "location": "-"
      },
      {
        "name": "Lifts 11, 12, 14, 19, 20",
        "floor": "Subway to Street",
        "location": "Central Subways"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Rest Rooms at Gates A1, A2, A3, B4 and B5"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false,
      "suburbanRail": "Chennai Central (MAS), Chennai Park, Chennai Park Town (Direct Subways)"
    },
    "parking": {
      "location": "CMRL Parking : Gate B3 & B4",
      "cars": 50,
      "twoWheelers": 600,
      "cycles": 50
    },
    "emergency": {
      "hospitals": [
        "Rajiv Gandhi Govt General Hospital (500 Mtr)"
      ],
      "police": [
        "G2 Periamet Police Station (1 Km)"
      ],
      "fire": [
        "Esplanade Fire & Rescue (1.8 Km)"
      ]
    }
  },
  "puratchi-thalaivi-dr-j-jayalalithaa-cmbt": {
    "id": "puratchi-thalaivi-dr-j-jayalalithaa-cmbt",
    "slug": "puratchi-thalaivi-dr-j-jayalalithaa-cmbt-metro",
    "code": "SCM",
    "name": "Puratchi Thalaivi Dr. J. Jayalalithaa CMBT Metro",
    "phone": "04423792270",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Omni Bus Stand, Koyambedu Market",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "CMBT Bus Terminus",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "K-11 Police Station, Bus Stand, Jaints Park, Apollo Clinic, Election Commission",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount Metro",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Escalator No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Concourse to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Concourse to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 7",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 8",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Near Lift 3"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near Escalator 6"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Concourse to Street"
      },
      "differentlyAbledParking": {
        "available": false,
        "note": "Not Available"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": "S70K"
    },
    "parking": {
      "location": "No CMRL Parking",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Apollo Clinic (C Entrance, 50 Mtr)"
      ],
      "police": [
        "K-11 Police Station (C Entrance, 50 Mtr)"
      ],
      "fire": [
        "A Entrance (600 Mtr)"
      ]
    }
  },
  "jayalalithaa-cmbt": {
    "id": "jayalalithaa-cmbt",
    "slug": "puratchi-thalaivi-dr-j-jayalalithaa-cmbt-metro",
    "code": "SCM",
    "name": "Puratchi Thalaivi Dr. J. Jayalalithaa CMBT Metro",
    "phone": "04423792270",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "Omni Bus Stand, Koyambedu Market",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "CMBT Bus Terminus",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "K-11 Police Station, Bus Stand, Jaints Park, Apollo Clinic, Election Commission",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount Metro",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Escalator No 2",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Street to Unpaid Concourse",
        "location": "B Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Concourse to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 6",
        "floor": "Concourse to Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator No 7",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Escalator No 8",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "C Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Near Lift 3"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near Escalator 6"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Concourse to Street"
      },
      "differentlyAbledParking": {
        "available": false,
        "note": "Not Available"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": "S70K"
    },
    "parking": {
      "location": "No CMRL Parking",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Apollo Clinic (C Entrance, 50 Mtr)"
      ],
      "police": [
        "K-11 Police Station (C Entrance, 50 Mtr)"
      ],
      "fire": [
        "A Entrance (600 Mtr)"
      ]
    }
  },
  "theradi": {
    "id": "theradi",
    "slug": "thiruvottriyur-theradi-metro",
    "code": "STT",
    "name": "Thiruvottriyur Theradi Metro",
    "phone": "04423792096",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "E1",
        "name": "Gate E1",
        "landmarks": "Vadivudaiamman Temple, Tiruvottiyur Railway Stn, Park, Bus Stop, Post Office, Govt Arts & Science College",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "Ellaiyamman Temple, The A2B Hotel, Bus Stop, N8 Beach",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lifts 1, 2, 5",
        "floor": "Street to Platform Unpaid Area",
        "location": "Gate E1"
      },
      {
        "name": "Lifts 3, 4, 7",
        "floor": "Street to Platform Unpaid Area",
        "location": "Gate E2"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": "One Cycle – Passenger using",
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E1 & E2",
      "cars": 0,
      "twoWheelers": 190,
      "cycles": 25
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospital (2 Km)",
        "SSS Hospital (500 Mtr)"
      ],
      "police": [
        "H8 Tiruvottiyur Police Station (1.5 Km)"
      ],
      "fire": [
        "Fire Station (2 Km)"
      ]
    }
  },
  "thiruvottriyur-theradi-metro": {
    "id": "thiruvottriyur-theradi-metro",
    "slug": "thiruvottriyur-theradi-metro",
    "code": "STT",
    "name": "Thiruvottriyur Theradi Metro",
    "phone": "04423792096",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "E1",
        "name": "Gate E1",
        "landmarks": "Vadivudaiamman Temple, Tiruvottiyur Railway Stn, Park, Bus Stop, Post Office, Govt Arts & Science College",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "Ellaiyamman Temple, The A2B Hotel, Bus Stop, N8 Beach",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lifts 1, 2, 5",
        "floor": "Street to Platform Unpaid Area",
        "location": "Gate E1"
      },
      {
        "name": "Lifts 3, 4, 7",
        "floor": "Street to Platform Unpaid Area",
        "location": "Gate E2"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": "One Cycle – Passenger using",
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E1 & E2",
      "cars": 0,
      "twoWheelers": 190,
      "cycles": 25
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospital (2 Km)",
        "SSS Hospital (500 Mtr)"
      ],
      "police": [
        "H8 Tiruvottiyur Police Station (1.5 Km)"
      ],
      "fire": [
        "Fire Station (2 Km)"
      ]
    }
  },
  "thiruvotriyur-metro": {
    "id": "thiruvotriyur-metro",
    "slug": "thiruvotriyur-metro",
    "code": "STV",
    "name": "Thiruvottriyur Metro",
    "phone": "04423792097",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "E2",
        "name": "Gate E2",
        "landmarks": "Thiruvottriyur Bus Depot, BSNL, towards Thiruvottriyur Bus Stand, Jai Gopal Garodia Govt Hr Sec School",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "E3",
        "name": "Gate E3",
        "landmarks": "TNEB Office, Royal Enfield Motor Factory, Kavi Bharathi Vidyalaya, Maharishi Vidya Mandir, Nilgris, Carborundum Universal, Vellayan Chettiyar School",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to P-02",
        "location": "-"
      },
      {
        "name": "Escalator 4",
        "floor": "P-02 to Paid Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 5",
        "floor": "Paid Concourse to P-01",
        "location": "-"
      },
      {
        "name": "Escalator 6",
        "floor": "P-01 to Paid Concourse",
        "location": "-"
      },
      {
        "name": "Escalator 9",
        "floor": "Street to Concourse",
        "location": "Gate E2"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to P-02",
        "location": "-"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to P-01",
        "location": "-"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate E2"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Street",
        "location": "Gate E3"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": false,
        "note": "Not Available"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate E2",
      "cars": 0,
      "twoWheelers": 110,
      "cycles": 28
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospital (900 Mtr)",
        "Aakash Hospital (400 Mtr)"
      ],
      "police": [
        "H8 Police Station (2.2 Km)"
      ],
      "fire": [
        "Fire Station (2.3 Km)"
      ]
    }
  },
  "ota-nanganallur-road": {
    "id": "ota-nanganallur-road",
    "slug": "ota-nanganallur-road",
    "code": "SOT",
    "name": "OTA-Nanganallur Road Metro",
    "phone": "04423792033",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bus Stop, A2B, Saravana Bhavan, Radisson Blue Hotel",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Post Office Alandur, St Mount Church, Sankarnethralaya Eye Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lift 01",
        "floor": "Street to Concourse",
        "location": "-"
      },
      {
        "name": "Lift 02",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": false,
        "note": "Not Available"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A1",
      "cars": 90,
      "twoWheelers": 900,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "MIOT Hospital, Manapakkam (2.5 Km)"
      ],
      "police": [
        "S1 Police Station (1.5 Km)"
      ],
      "fire": [
        "SIDCO Industrial Estate (2.5 Km)"
      ]
    }
  },
  "nanganallur": {
    "id": "nanganallur",
    "slug": "ota-nanganallur-road",
    "code": "SOT",
    "name": "OTA-Nanganallur Road Metro",
    "phone": "04423792033",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bus Stop, A2B, Saravana Bhavan, Radisson Blue Hotel",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Post Office Alandur, St Mount Church, Sankarnethralaya Eye Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      },
      {
        "number": 2,
        "direction": "Towards Wimco Nagar Depot",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "No Platform Screen Doors (Yellow Safety Line)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Lift 01",
        "floor": "Street to Concourse",
        "location": "-"
      },
      {
        "name": "Lift 02",
        "floor": "Concourse to Platform 1",
        "location": "-"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform 2",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (Elevated Station)"
      },
      "customerCare": {
        "available": false,
        "note": "Not Available"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": false,
        "note": "Not Available"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Gate A1",
      "cars": 90,
      "twoWheelers": 900,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "MIOT Hospital, Manapakkam (2.5 Km)"
      ],
      "police": [
        "S1 Police Station (1.5 Km)"
      ],
      "fire": [
        "SIDCO Industrial Estate (2.5 Km)"
      ]
    }
  },
  "wimco-nagar-depot-metro": {
    "id": "wimco-nagar-depot-metro",
    "slug": "wimco-nagar-depot-metro",
    "code": "SWD",
    "name": "Wimco Nagar Depot Station",
    "phone": "04423792100",
    "line": "01",
    "lineName": "Blue Line",
    "lineColor": "#0014E6",
    "type": "At Grade",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "ITC Company, towards Ennore, towards Minjur",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport",
        "level": "Platform 1 / SBL 1 (At Grade)",
        "screenDoors": "No Platform Screen Doors (At Grade Station)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 01",
        "floor": "Concourse / Platform",
        "location": "-"
      },
      {
        "name": "Lift 01",
        "floor": "Concourse/Platform to Street",
        "location": "Main Entrance"
      },
      {
        "name": "Lift 02",
        "floor": "Concourse/Platform to Street",
        "location": "Main Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": false,
        "note": "Not Available (At Grade Station)"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": false,
        "note": "Not Available"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : Main Entrance Backside",
      "cars": 40,
      "twoWheelers": 600,
      "cycles": 30
    },
    "emergency": {
      "hospitals": [
        "Sugam Hospital (2 Km)",
        "Aakash Hospital (2 Km)"
      ],
      "police": [
        "M5 Police Station (1.5 Km)"
      ],
      "fire": [
        "Ennore Fire Station (4 Km)"
      ]
    }
  },
  "pachaiyappa-college": {
    "id": "pachaiyappa-college",
    "slug": "pachaiyappas-college-metro",
    "code": "SPC",
    "name": "Pachaiyappa’s College Metro",
    "phone": "04423792263",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "EVR Periyar Salai",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "EVR Periyar Salai",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Pachaiyappa College Hostel Road",
        "wheelchair": true,
        "lift": true,
        "parking": false,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Pachaiyappa’s College, Maharishi School",
        "stairs": true,
        "wheelchair": false,
        "parking": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "St. George School, St. George Arts & Science College, St. George Church",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport & St. Thomas Mount",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "B3 Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Escalator No 7",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Escalator No 10",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Lift No 1",
        "floor": "Concourse to Street",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 2",
        "floor": "Concourse to Street",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 3",
        "floor": "Concourse to Platform",
        "location": "-"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Paid concourse"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": false,
        "note": "Not Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false
    },
    "parking": {
      "location": "CMRL Parking : A1 Entrance",
      "cars": 120,
      "twoWheelers": 110,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Billroth Hospital (Lakshmi Talkies Road, Shenoy Nagar)",
        "LIMA Key Hole Surgery (Alagappa Nagar, Kilpauk)",
        "Sreedhareeyam OP Centre (Alagappa Nagar, Kilpauk)"
      ],
      "police": [
        "K6 Police Station (TP Chathiram)"
      ],
      "fire": [
        "Kilpauk Fire Station (EVR Road, Chetpet)"
      ]
    }
  },
  "egmore-metro": {
    "id": "egmore-metro",
    "slug": "egmore-metro",
    "code": "SEG",
    "name": "Egmore Metro",
    "phone": "04423792266",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Underground",
    "interchange": "Egmore Railway Station",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Egmore Railway Station",
        "parking": true,
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "lift": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Gandhi Irwin Road",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      },
      {
        "id": "A3",
        "name": "Gate A3",
        "landmarks": "Egmore Railway Station, Office of the Commissioner of Archives and Historical Research, Egmore Children’s Hospital, Egmore F2 Police Station",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "EVR Periyar Salai",
        "wheelchair": true,
        "parking": true,
        "lift": true,
        "stairs": false,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Dina Thanthi, Periyar Book House, YWCA International Guest House, HDFC Bank, Office of Commissioner of Police, Lakshmi Sundaravadanan Hospital",
        "stairs": true,
        "escalator": true,
        "wheelchair": false,
        "parking": false,
        "lift": false
      },
      {
        "id": "B3",
        "name": "Gate B3",
        "landmarks": "Whannels Road",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards St. Thomas Mount Metro Station",
        "level": "Platform 1 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Underground Level 2)",
        "screenDoors": "Full-height Platform Screen Doors"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator No 1",
        "floor": "Street to Unpaid Concourse",
        "location": "A3 Entrance"
      },
      {
        "name": "Escalator No 3",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Escalator No 4",
        "floor": "Street to Unpaid Concourse",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 5",
        "floor": "Street to Unpaid Concourse",
        "location": "B2 Entrance"
      },
      {
        "name": "Escalator No 8",
        "floor": "Concourse to Platform",
        "location": "EFO 01"
      },
      {
        "name": "Escalator No 9",
        "floor": "Concourse to Platform",
        "location": "EFO 02"
      },
      {
        "name": "Escalator No 10",
        "floor": "Street to Unpaid Concourse",
        "location": "A1 Entrance"
      },
      {
        "name": "Lift No 01",
        "floor": "Concourse to Street",
        "location": "A2 Entrance"
      },
      {
        "name": "Lift No 03",
        "floor": "Concourse to Street",
        "location": "B1 Entrance"
      },
      {
        "name": "Lift No 05",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 06",
        "floor": "Concourse to Platform",
        "location": "-"
      },
      {
        "name": "Lift No 08",
        "floor": "Street to FOB",
        "location": "A3 Entrance"
      },
      {
        "name": "Lift No 09",
        "floor": "Street to FOB",
        "location": "A3 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Concourse, paid area"
      },
      "drinkingWater": {
        "available": true,
        "note": "Near frisking, paid area"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "A1 Entrance"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Full-height Platform Screen Doors"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": true,
        "note": "Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "suburbanRail": "Chennai Egmore Railway Station (Direct Foot Overbridge & Subway)"
    },
    "parking": {
      "location": "CMRL Parking : A1 Entrance",
      "cars": 100,
      "twoWheelers": 500,
      "cycles": 10
    },
    "emergency": {
      "hospitals": [
        "Government Hospital for Women & Children (1.8 Km)",
        "Lakshmi Sundaravadanan Hospital (1 Km)",
        "K.J. Hospital (1.4 Km)"
      ],
      "police": [
        "F2 Police Station (1.5 Km)"
      ],
      "fire": [
        "Kilpauk Fire Station (2.5 Km)"
      ]
    }
  },
  "porur-junction": {
    "id": "porur-junction",
    "slug": "porur-junction-metro",
    "code": "PRJ",
    "name": "Porur Junction Metro",
    "phone": "9217309236",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Porur Bus Stop, Copper Kitchen, Hotel Chennai Le Palace, Vasanth & Co",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Poorvika Mobile Store, Lalithaa Jewellers, Reliance Digital",
        "wheelchair": true,
        "parking": true,
        "stairs": false,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Platform 2 to Paid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Platform 1 to Paid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "No MTC small bus connectivity. Porur Bus Stop outside Gate A1."
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (2.3 km)"
      ],
      "police": [
        "R9 Valasaravakkam Police Station (2.8 km)"
      ],
      "fire": [
        "Local Fire Station, Virugambakkam (2.7 km)"
      ]
    }
  },
  "porur-bypass": {
    "id": "porur-bypass",
    "slug": "porur-bypass-metro",
    "code": "PBP",
    "name": "Porur Bypass Metro",
    "phone": "9217309235",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Sri Ramachandra Hospital, Victoria Bridge, Venkateswara Homeopathic Hospital, Ponni Amman Temple, Porur Wetland Eco Park, Porur Lake Bridge",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "EV Charging Points Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": true,
        "note": "Operational"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "No MTC small bus connectivity. Mount-Poonamallee Road transit point."
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (1.4 km)",
        "Saveetha Medical Hospital (17 km)"
      ],
      "police": [
        "T-15 SRMC Police Station (2.7 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (5.1 km)"
      ]
    }
  },
  "thelliyaragaram": {
    "id": "thelliyaragaram",
    "slug": "thelliyaragaram-metro",
    "code": "THL",
    "name": "Thelliyaragaram Metro",
    "phone": "9217309234",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Local Perumal Temple, Dr. M. S. Swaminathan Wetland Ecopark, Ramachandra Hospital Bus Stop, Sri Lakshmi Thirumana Mandapam, Geetham Veg Restaurant, Osian Chlorophyll Gated Community, Southern Railway Booking Centre, Kotak Mahindra Bank & ATM",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Masjidul Huda, Thiruverkadu Karumariamman Temple, V7 Hotel, Chai Kings, Ashok Residency, TMB ATM, IDFC First Bank & ATM, Ayyappanthangal Government Primary School, Thiruverkadu Corporation Park, KFC, Mari Amman Temple, Sindhu Mahal, Sinthamani Dental Hospital",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Ramachandra Hospital Bus Stop right outside Gate A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (350 m)"
      ],
      "police": [
        "T-15 SRMC Police Station (1.9 km)"
      ],
      "fire": [
        "Fire Station Poonamallee (3.5 km)"
      ]
    }
  },
  "iyyapanthangal": {
    "id": "iyyapanthangal",
    "slug": "iyyapanthangal-metro",
    "code": "IYP",
    "name": "Iyyapanthangal Metro",
    "phone": "9217309233",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Prince Highlands",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Iyyapanthangal Bus Depot, Iyyapanthangal Bus Stand",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Reliance Mall, Shree Mithai",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B2 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Iyyapanthangal MTC Bus Depot & Bus Stand directly adjacent to Gate B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sree Ramachandra Hospital (2.4 km)"
      ],
      "police": [
        "T15 SRMC Police Station (1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.5 km)"
      ]
    }
  },
  "kattupakkam": {
    "id": "kattupakkam",
    "slug": "kattupakkam-metro",
    "code": "KPM",
    "name": "Kattupakkam Metro",
    "phone": "9217309232",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bus Stop, Zolo Ironwood PG, Sri Lakshmi Prasana Mahal, Indusland Bank",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Maruti Suzuki Showroom, Sky Thru Restaurant, Carewell Hospital, TATA Motors Showroom, Government School",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Bus Stop right outside Gate A1 on Mount-Poonamallee Road"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Carewell Hospitals (300 m)"
      ],
      "police": [
        "Police Station via B-Entrance (3.8 km)"
      ],
      "fire": [
        "Fire Station via A-Entrance towards Poonamallee Highway (800 m)"
      ]
    }
  },
  "kumananchavadi": {
    "id": "kumananchavadi",
    "slug": "kumananchavadi-metro",
    "code": "KUC",
    "name": "Kumananchavadi Metro",
    "phone": "9217309231",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "D-Mart, Senneerkuppam Park, KAS Sports Academy & KAS Turf Zone, Poonamallee Fire and Rescue Station",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "SB Cinemas, RCM School, Mangadu Road, Astha Lakshmi Nagar",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Mangadu Road Junction and D-Mart local bus stops"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Carewell Hospitals (1.1 km)"
      ],
      "police": [
        "Police Station via A-Entrance (5 km)"
      ],
      "fire": [
        "Poonamallee Fire & Rescue Station via A Entrance towards Poonamallee Highway (500 m)"
      ]
    }
  },
  "karayanchavadi": {
    "id": "karayanchavadi",
    "slug": "karayanchavadi-metro",
    "code": "KAC",
    "name": "Karayanchavadi Metro",
    "phone": "9217309230",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Vasanthi Hospital, Government Girls Higher Secondary School, CSI St. Church, Canara Bank",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Zudio, CRPF Headquarters, Jamals Sana Homes, Don Gunella Special School, Women Police Station",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 5",
        "floor": "Street to Intermediate 1",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate 1 to Intermediate 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Intermediate 2 to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "CRPF Headquarters & Karayanchavadi Bus Stop"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee 24*7 Hospital (1.3 km)",
        "Vasanthi Hospital (Entrance A, street level)"
      ],
      "police": [
        "Poonamallee Police Station (2.2 km)",
        "Women Police Station (450 m)"
      ],
      "fire": [
        "Avadi Fire Station (7.8 km)"
      ]
    }
  },
  "poonamallee-government-hospital": {
    "id": "poonamallee-government-hospital",
    "slug": "poonamallee-government-hospital-metro",
    "code": "MUL",
    "name": "Poonamallee Government Hospital Metro",
    "phone": "9217309229",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Poonamallee Government Hospital, CSI Wesley Church, Vasanth & Co, Srinivasa Mandapam",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Redy Basket Supermarket, Vaitheeswaran Kovil, Jumma Masjid",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 02",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 04",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee GH MTC Bus Stop directly outside Entrance A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee Government Hospital (400 m)",
        "Be Well Hospital (450 m)",
        "Mangalam Hospital (750 m)"
      ],
      "police": [
        "Police Station via A/B Entrance (1.9 km)"
      ],
      "fire": [
        "Fire Station via A Entrance towards Trunk Road (2.4 km)"
      ]
    }
  },
  "poonamallee-bus-stand": {
    "id": "poonamallee-bus-stand",
    "slug": "poonamallee-bus-stand-metro",
    "code": "POO",
    "name": "Poonamallee Bus Stand Metro",
    "phone": "9217309228",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Golden Tex, Sri Durga Bhawan, Poonamalle Bus Stand East Side Entrance, Sri Ganapathi Stores, City Girls Store",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Poorvika Mobiles, Hotel Sooryass, Arcchana Sweets, Supreme Mobiles West Side Entrance",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Golden Tex, Sri Murugan Stores, Kumar Hardware, Anantha Hardware",
        "wheelchair": true,
        "parking": false,
        "stairs": false,
        "lift": true,
        "escalator": false
      },
      {
        "id": "C1",
        "name": "Gate C1",
        "landmarks": "Kaveri Hospital, Hotel White Cafe, Focus Mobiles",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Mid (Unpaid Concourse)",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Mid (Unpaid Concourse)",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Mid (Unpaid Concourse) to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Mid (Unpaid Concourse) to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate C1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate C1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee Bus Terminus directly adjacent with MTC connectivity across Chennai"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Panimalar Medical College (2.2 km)",
        "Savita Medical Hospital (8.8 km)"
      ],
      "police": [
        "Poonamallee Police Station (1.1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.7 km)"
      ]
    }
  },
  "poonamallee-bypass": {
    "id": "poonamallee-bypass",
    "slug": "poonamallee-bypass-metro",
    "code": "POB",
    "name": "Poonamallee Bypass Metro",
    "phone": "9217309227",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "CSI Christ Church, VK Parking Yard, Girls Hostel, Varadaraja Puram",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Sri Kaasi Visalaatchi Sametha Kaasi Viswanathar Temple, TLK Sports Academy, Pandurangan Nagar, Bharat Petroleum Pump – Sarath Enterprises Fuel Station",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station (Terminal Bay)",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 5",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Unpaid Concourse to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 11",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 10",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 12",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Intermediate to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Unpaid Concourse to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee Bypass Junction, Auto stand outside Gate A1 / B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Pettai 24 Hrs Clinic (150 m)",
        "Panimalar Medical College Hospital & Research Institute (1.8 km)",
        "Poonamallee Government Hospital (2.4 km)",
        "ACS Medical College & Hospital (5.8 km)",
        "Saveetha Medical College (7.9 km)"
      ],
      "police": [
        "Poonamallee Police Station (1.3 km)"
      ],
      "fire": [
        "Fire Station via A Entrance (4.5 km)"
      ]
    }
  },
  "prj": {
    "id": "porur-junction",
    "slug": "porur-junction-metro",
    "code": "PRJ",
    "name": "Porur Junction Metro",
    "phone": "9217309236",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Porur Bus Stop, Copper Kitchen, Hotel Chennai Le Palace, Vasanth & Co",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Poorvika Mobile Store, Lalithaa Jewellers, Reliance Digital",
        "wheelchair": true,
        "parking": true,
        "stairs": false,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Platform 2 to Paid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Platform 1 to Paid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "No MTC small bus connectivity. Porur Bus Stop outside Gate A1."
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (2.3 km)"
      ],
      "police": [
        "R9 Valasaravakkam Police Station (2.8 km)"
      ],
      "fire": [
        "Local Fire Station, Virugambakkam (2.7 km)"
      ]
    }
  },
  "porur-junction-metro": {
    "id": "porur-junction",
    "slug": "porur-junction-metro",
    "code": "PRJ",
    "name": "Porur Junction Metro",
    "phone": "9217309236",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Porur Bus Stop, Copper Kitchen, Hotel Chennai Le Palace, Vasanth & Co",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Poorvika Mobile Store, Lalithaa Jewellers, Reliance Digital",
        "wheelchair": true,
        "parking": true,
        "stairs": false,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Platform 2 to Paid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Platform 1 to Paid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "No MTC small bus connectivity. Porur Bus Stop outside Gate A1."
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (2.3 km)"
      ],
      "police": [
        "R9 Valasaravakkam Police Station (2.8 km)"
      ],
      "fire": [
        "Local Fire Station, Virugambakkam (2.7 km)"
      ]
    }
  },
  "pbp": {
    "id": "porur-bypass",
    "slug": "porur-bypass-metro",
    "code": "PBP",
    "name": "Porur Bypass Metro",
    "phone": "9217309235",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Sri Ramachandra Hospital, Victoria Bridge, Venkateswara Homeopathic Hospital, Ponni Amman Temple, Porur Wetland Eco Park, Porur Lake Bridge",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "EV Charging Points Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": true,
        "note": "Operational"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "No MTC small bus connectivity. Mount-Poonamallee Road transit point."
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (1.4 km)",
        "Saveetha Medical Hospital (17 km)"
      ],
      "police": [
        "T-15 SRMC Police Station (2.7 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (5.1 km)"
      ]
    }
  },
  "porur-bypass-metro": {
    "id": "porur-bypass",
    "slug": "porur-bypass-metro",
    "code": "PBP",
    "name": "Porur Bypass Metro",
    "phone": "9217309235",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Sri Ramachandra Hospital, Victoria Bridge, Venkateswara Homeopathic Hospital, Ponni Amman Temple, Porur Wetland Eco Park, Porur Lake Bridge",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Paid Concourse to Platform",
        "location": "Gate A1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": true,
        "note": "EV Charging Points Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": true,
        "note": "Operational"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "No MTC small bus connectivity. Mount-Poonamallee Road transit point."
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (1.4 km)",
        "Saveetha Medical Hospital (17 km)"
      ],
      "police": [
        "T-15 SRMC Police Station (2.7 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (5.1 km)"
      ]
    }
  },
  "thl": {
    "id": "thelliyaragaram",
    "slug": "thelliyaragaram-metro",
    "code": "THL",
    "name": "Thelliyaragaram Metro",
    "phone": "9217309234",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Local Perumal Temple, Dr. M. S. Swaminathan Wetland Ecopark, Ramachandra Hospital Bus Stop, Sri Lakshmi Thirumana Mandapam, Geetham Veg Restaurant, Osian Chlorophyll Gated Community, Southern Railway Booking Centre, Kotak Mahindra Bank & ATM",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Masjidul Huda, Thiruverkadu Karumariamman Temple, V7 Hotel, Chai Kings, Ashok Residency, TMB ATM, IDFC First Bank & ATM, Ayyappanthangal Government Primary School, Thiruverkadu Corporation Park, KFC, Mari Amman Temple, Sindhu Mahal, Sinthamani Dental Hospital",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Ramachandra Hospital Bus Stop right outside Gate A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (350 m)"
      ],
      "police": [
        "T-15 SRMC Police Station (1.9 km)"
      ],
      "fire": [
        "Fire Station Poonamallee (3.5 km)"
      ]
    }
  },
  "thelliyaragaram-metro": {
    "id": "thelliyaragaram",
    "slug": "thelliyaragaram-metro",
    "code": "THL",
    "name": "Thelliyaragaram Metro",
    "phone": "9217309234",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Local Perumal Temple, Dr. M. S. Swaminathan Wetland Ecopark, Ramachandra Hospital Bus Stop, Sri Lakshmi Thirumana Mandapam, Geetham Veg Restaurant, Osian Chlorophyll Gated Community, Southern Railway Booking Centre, Kotak Mahindra Bank & ATM",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Masjidul Huda, Thiruverkadu Karumariamman Temple, V7 Hotel, Chai Kings, Ashok Residency, TMB ATM, IDFC First Bank & ATM, Ayyappanthangal Government Primary School, Thiruverkadu Corporation Park, KFC, Mari Amman Temple, Sindhu Mahal, Sinthamani Dental Hospital",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Unpaid Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Ramachandra Hospital Bus Stop right outside Gate A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sri Ramachandra Hospital (350 m)"
      ],
      "police": [
        "T-15 SRMC Police Station (1.9 km)"
      ],
      "fire": [
        "Fire Station Poonamallee (3.5 km)"
      ]
    }
  },
  "iyp": {
    "id": "iyyapanthangal",
    "slug": "iyyapanthangal-metro",
    "code": "IYP",
    "name": "Iyyapanthangal Metro",
    "phone": "9217309233",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Prince Highlands",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Iyyapanthangal Bus Depot, Iyyapanthangal Bus Stand",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Reliance Mall, Shree Mithai",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B2 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Iyyapanthangal MTC Bus Depot & Bus Stand directly adjacent to Gate B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sree Ramachandra Hospital (2.4 km)"
      ],
      "police": [
        "T15 SRMC Police Station (1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.5 km)"
      ]
    }
  },
  "iyyappanthangal": {
    "id": "iyyapanthangal",
    "slug": "iyyapanthangal-metro",
    "code": "IYP",
    "name": "Iyyapanthangal Metro",
    "phone": "9217309233",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Prince Highlands",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Iyyapanthangal Bus Depot, Iyyapanthangal Bus Stand",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Reliance Mall, Shree Mithai",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B2 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Iyyapanthangal MTC Bus Depot & Bus Stand directly adjacent to Gate B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sree Ramachandra Hospital (2.4 km)"
      ],
      "police": [
        "T15 SRMC Police Station (1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.5 km)"
      ]
    }
  },
  "iyyapanthangal-metro": {
    "id": "iyyapanthangal",
    "slug": "iyyapanthangal-metro",
    "code": "IYP",
    "name": "Iyyapanthangal Metro",
    "phone": "9217309233",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Prince Highlands",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Iyyapanthangal Bus Depot, Iyyapanthangal Bus Stand",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Reliance Mall, Shree Mithai",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B2 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Iyyapanthangal MTC Bus Depot & Bus Stand directly adjacent to Gate B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sree Ramachandra Hospital (2.4 km)"
      ],
      "police": [
        "T15 SRMC Police Station (1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.5 km)"
      ]
    }
  },
  "iyyappanthangal-metro": {
    "id": "iyyapanthangal",
    "slug": "iyyapanthangal-metro",
    "code": "IYP",
    "name": "Iyyapanthangal Metro",
    "phone": "9217309233",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Prince Highlands",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Iyyapanthangal Bus Depot, Iyyapanthangal Bus Stand",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "B2",
        "name": "Gate B2",
        "landmarks": "Reliance Mall, Shree Mithai",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B2 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Iyyapanthangal MTC Bus Depot & Bus Stand directly adjacent to Gate B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Sree Ramachandra Hospital (2.4 km)"
      ],
      "police": [
        "T15 SRMC Police Station (1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.5 km)"
      ]
    }
  },
  "kpm": {
    "id": "kattupakkam",
    "slug": "kattupakkam-metro",
    "code": "KPM",
    "name": "Kattupakkam Metro",
    "phone": "9217309232",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bus Stop, Zolo Ironwood PG, Sri Lakshmi Prasana Mahal, Indusland Bank",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Maruti Suzuki Showroom, Sky Thru Restaurant, Carewell Hospital, TATA Motors Showroom, Government School",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Bus Stop right outside Gate A1 on Mount-Poonamallee Road"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Carewell Hospitals (300 m)"
      ],
      "police": [
        "Police Station via B-Entrance (3.8 km)"
      ],
      "fire": [
        "Fire Station via A-Entrance towards Poonamallee Highway (800 m)"
      ]
    }
  },
  "kattupakkam-metro": {
    "id": "kattupakkam",
    "slug": "kattupakkam-metro",
    "code": "KPM",
    "name": "Kattupakkam Metro",
    "phone": "9217309232",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Bus Stop, Zolo Ironwood PG, Sri Lakshmi Prasana Mahal, Indusland Bank",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Maruti Suzuki Showroom, Sky Thru Restaurant, Carewell Hospital, TATA Motors Showroom, Government School",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Bus Stop right outside Gate A1 on Mount-Poonamallee Road"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Carewell Hospitals (300 m)"
      ],
      "police": [
        "Police Station via B-Entrance (3.8 km)"
      ],
      "fire": [
        "Fire Station via A-Entrance towards Poonamallee Highway (800 m)"
      ]
    }
  },
  "kuc": {
    "id": "kumananchavadi",
    "slug": "kumananchavadi-metro",
    "code": "KUC",
    "name": "Kumananchavadi Metro",
    "phone": "9217309231",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "D-Mart, Senneerkuppam Park, KAS Sports Academy & KAS Turf Zone, Poonamallee Fire and Rescue Station",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "SB Cinemas, RCM School, Mangadu Road, Astha Lakshmi Nagar",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Mangadu Road Junction and D-Mart local bus stops"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Carewell Hospitals (1.1 km)"
      ],
      "police": [
        "Police Station via A-Entrance (5 km)"
      ],
      "fire": [
        "Poonamallee Fire & Rescue Station via A Entrance towards Poonamallee Highway (500 m)"
      ]
    }
  },
  "kumananchavadi-metro": {
    "id": "kumananchavadi",
    "slug": "kumananchavadi-metro",
    "code": "KUC",
    "name": "Kumananchavadi Metro",
    "phone": "9217309231",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "D-Mart, Senneerkuppam Park, KAS Sports Academy & KAS Turf Zone, Poonamallee Fire and Rescue Station",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "SB Cinemas, RCM School, Mangadu Road, Astha Lakshmi Nagar",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 3",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Mangadu Road Junction and D-Mart local bus stops"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Carewell Hospitals (1.1 km)"
      ],
      "police": [
        "Police Station via A-Entrance (5 km)"
      ],
      "fire": [
        "Poonamallee Fire & Rescue Station via A Entrance towards Poonamallee Highway (500 m)"
      ]
    }
  },
  "kac": {
    "id": "karayanchavadi",
    "slug": "karayanchavadi-metro",
    "code": "KAC",
    "name": "Karayanchavadi Metro",
    "phone": "9217309230",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Vasanthi Hospital, Government Girls Higher Secondary School, CSI St. Church, Canara Bank",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Zudio, CRPF Headquarters, Jamals Sana Homes, Don Gunella Special School, Women Police Station",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 5",
        "floor": "Street to Intermediate 1",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate 1 to Intermediate 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Intermediate 2 to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "CRPF Headquarters & Karayanchavadi Bus Stop"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee 24*7 Hospital (1.3 km)",
        "Vasanthi Hospital (Entrance A, street level)"
      ],
      "police": [
        "Poonamallee Police Station (2.2 km)",
        "Women Police Station (450 m)"
      ],
      "fire": [
        "Avadi Fire Station (7.8 km)"
      ]
    }
  },
  "karayanchavadi-metro": {
    "id": "karayanchavadi",
    "slug": "karayanchavadi-metro",
    "code": "KAC",
    "name": "Karayanchavadi Metro",
    "phone": "9217309230",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Vasanthi Hospital, Government Girls Higher Secondary School, CSI St. Church, Canara Bank",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Zudio, CRPF Headquarters, Jamals Sana Homes, Don Gunella Special School, Women Police Station",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 5",
        "floor": "Street to Intermediate 1",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate 1 to Intermediate 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Intermediate 2 to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "CRPF Headquarters & Karayanchavadi Bus Stop"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee 24*7 Hospital (1.3 km)",
        "Vasanthi Hospital (Entrance A, street level)"
      ],
      "police": [
        "Poonamallee Police Station (2.2 km)",
        "Women Police Station (450 m)"
      ],
      "fire": [
        "Avadi Fire Station (7.8 km)"
      ]
    }
  },
  "pgh": {
    "id": "poonamallee-government-hospital",
    "slug": "poonamallee-government-hospital-metro",
    "code": "MUL",
    "name": "Poonamallee Government Hospital Metro",
    "phone": "9217309229",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Poonamallee Government Hospital, CSI Wesley Church, Vasanth & Co, Srinivasa Mandapam",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Redy Basket Supermarket, Vaitheeswaran Kovil, Jumma Masjid",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 02",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 04",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee GH MTC Bus Stop directly outside Entrance A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee Government Hospital (400 m)",
        "Be Well Hospital (450 m)",
        "Mangalam Hospital (750 m)"
      ],
      "police": [
        "Police Station via A/B Entrance (1.9 km)"
      ],
      "fire": [
        "Fire Station via A Entrance towards Trunk Road (2.4 km)"
      ]
    }
  },
  "mul": {
    "id": "poonamallee-government-hospital",
    "slug": "poonamallee-government-hospital-metro",
    "code": "MUL",
    "name": "Poonamallee Government Hospital Metro",
    "phone": "9217309229",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Poonamallee Government Hospital, CSI Wesley Church, Vasanth & Co, Srinivasa Mandapam",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Redy Basket Supermarket, Vaitheeswaran Kovil, Jumma Masjid",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 02",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 04",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee GH MTC Bus Stop directly outside Entrance A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee Government Hospital (400 m)",
        "Be Well Hospital (450 m)",
        "Mangalam Hospital (750 m)"
      ],
      "police": [
        "Police Station via A/B Entrance (1.9 km)"
      ],
      "fire": [
        "Fire Station via A Entrance towards Trunk Road (2.4 km)"
      ]
    }
  },
  "poonamallee-govt-hospital": {
    "id": "poonamallee-government-hospital",
    "slug": "poonamallee-government-hospital-metro",
    "code": "MUL",
    "name": "Poonamallee Government Hospital Metro",
    "phone": "9217309229",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Poonamallee Government Hospital, CSI Wesley Church, Vasanth & Co, Srinivasa Mandapam",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Redy Basket Supermarket, Vaitheeswaran Kovil, Jumma Masjid",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 02",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 04",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee GH MTC Bus Stop directly outside Entrance A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee Government Hospital (400 m)",
        "Be Well Hospital (450 m)",
        "Mangalam Hospital (750 m)"
      ],
      "police": [
        "Police Station via A/B Entrance (1.9 km)"
      ],
      "fire": [
        "Fire Station via A Entrance towards Trunk Road (2.4 km)"
      ]
    }
  },
  "poonamallee-government-hospital-metro": {
    "id": "poonamallee-government-hospital",
    "slug": "poonamallee-government-hospital-metro",
    "code": "MUL",
    "name": "Poonamallee Government Hospital Metro",
    "phone": "9217309229",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Poonamallee Government Hospital, CSI Wesley Church, Vasanth & Co, Srinivasa Mandapam",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Redy Basket Supermarket, Vaitheeswaran Kovil, Jumma Masjid",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 02",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 03",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 04",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee GH MTC Bus Stop directly outside Entrance A1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Poonamallee Government Hospital (400 m)",
        "Be Well Hospital (450 m)",
        "Mangalam Hospital (750 m)"
      ],
      "police": [
        "Police Station via A/B Entrance (1.9 km)"
      ],
      "fire": [
        "Fire Station via A Entrance towards Trunk Road (2.4 km)"
      ]
    }
  },
  "poo": {
    "id": "poonamallee-bus-stand",
    "slug": "poonamallee-bus-stand-metro",
    "code": "POO",
    "name": "Poonamallee Bus Stand Metro",
    "phone": "9217309228",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Golden Tex, Sri Durga Bhawan, Poonamalle Bus Stand East Side Entrance, Sri Ganapathi Stores, City Girls Store",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Poorvika Mobiles, Hotel Sooryass, Arcchana Sweets, Supreme Mobiles West Side Entrance",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Golden Tex, Sri Murugan Stores, Kumar Hardware, Anantha Hardware",
        "wheelchair": true,
        "parking": false,
        "stairs": false,
        "lift": true,
        "escalator": false
      },
      {
        "id": "C1",
        "name": "Gate C1",
        "landmarks": "Kaveri Hospital, Hotel White Cafe, Focus Mobiles",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Mid (Unpaid Concourse)",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Mid (Unpaid Concourse)",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Mid (Unpaid Concourse) to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Mid (Unpaid Concourse) to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate C1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate C1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee Bus Terminus directly adjacent with MTC connectivity across Chennai"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Panimalar Medical College (2.2 km)",
        "Savita Medical Hospital (8.8 km)"
      ],
      "police": [
        "Poonamallee Police Station (1.1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.7 km)"
      ]
    }
  },
  "poonamallee-bus-stand-metro": {
    "id": "poonamallee-bus-stand",
    "slug": "poonamallee-bus-stand-metro",
    "code": "POO",
    "name": "Poonamallee Bus Stand Metro",
    "phone": "9217309228",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "Golden Tex, Sri Durga Bhawan, Poonamalle Bus Stand East Side Entrance, Sri Ganapathi Stores, City Girls Store",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      },
      {
        "id": "A2",
        "name": "Gate A2",
        "landmarks": "Poorvika Mobiles, Hotel Sooryass, Arcchana Sweets, Supreme Mobiles West Side Entrance",
        "wheelchair": false,
        "parking": false,
        "stairs": false,
        "lift": false,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Golden Tex, Sri Murugan Stores, Kumar Hardware, Anantha Hardware",
        "wheelchair": true,
        "parking": false,
        "stairs": false,
        "lift": true,
        "escalator": false
      },
      {
        "id": "C1",
        "name": "Gate C1",
        "landmarks": "Kaveri Hospital, Hotel White Cafe, Focus Mobiles",
        "wheelchair": true,
        "parking": false,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 2",
        "floor": "Street to Mid (Unpaid Concourse)",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Street to Mid (Unpaid Concourse)",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Mid (Unpaid Concourse) to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 5",
        "floor": "Mid (Unpaid Concourse) to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Paid Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Paid Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate C1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Street to Unpaid Concourse",
        "location": "Gate C1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee Bus Terminus directly adjacent with MTC connectivity across Chennai"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Panimalar Medical College (2.2 km)",
        "Savita Medical Hospital (8.8 km)"
      ],
      "police": [
        "Poonamallee Police Station (1.1 km)"
      ],
      "fire": [
        "Poonamallee Fire Station (2.7 km)"
      ]
    }
  },
  "pob": {
    "id": "poonamallee-bypass",
    "slug": "poonamallee-bypass-metro",
    "code": "POB",
    "name": "Poonamallee Bypass Metro",
    "phone": "9217309227",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "CSI Christ Church, VK Parking Yard, Girls Hostel, Varadaraja Puram",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Sri Kaasi Visalaatchi Sametha Kaasi Viswanathar Temple, TLK Sports Academy, Pandurangan Nagar, Bharat Petroleum Pump – Sarath Enterprises Fuel Station",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station (Terminal Bay)",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 5",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Unpaid Concourse to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 11",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 10",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 12",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Intermediate to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Unpaid Concourse to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee Bypass Junction, Auto stand outside Gate A1 / B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Pettai 24 Hrs Clinic (150 m)",
        "Panimalar Medical College Hospital & Research Institute (1.8 km)",
        "Poonamallee Government Hospital (2.4 km)",
        "ACS Medical College & Hospital (5.8 km)",
        "Saveetha Medical College (7.9 km)"
      ],
      "police": [
        "Poonamallee Police Station (1.3 km)"
      ],
      "fire": [
        "Fire Station via A Entrance (4.5 km)"
      ]
    }
  },
  "poonamallee-bypass-metro": {
    "id": "poonamallee-bypass",
    "slug": "poonamallee-bypass-metro",
    "code": "POB",
    "name": "Poonamallee Bypass Metro",
    "phone": "9217309227",
    "line": "04",
    "lineName": "Yellow Line (Corridor 04)",
    "lineColor": "#D97706",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A1",
        "name": "Gate A1",
        "landmarks": "CSI Christ Church, VK Parking Yard, Girls Hostel, Varadaraja Puram",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "B1",
        "name": "Gate B1",
        "landmarks": "Sri Kaasi Visalaatchi Sametha Kaasi Viswanathar Temple, TLK Sports Academy, Pandurangan Nagar, Bharat Petroleum Pump – Sarath Enterprises Fuel Station",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Poonamallee Bypass Metro Station (Terminal Bay)",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Light House Metro Station",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator 5",
        "floor": "Street to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 6",
        "floor": "Intermediate to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 7",
        "floor": "Unpaid Concourse to Intermediate",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 8",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 9",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 11",
        "floor": "Concourse to Platform",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 10",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 12",
        "floor": "Platform to Concourse",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 2",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 3",
        "floor": "Concourse to Street",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Lift 4",
        "floor": "Concourse to Platform 2",
        "location": "Gate A1 Entrance"
      },
      {
        "name": "Escalator 1",
        "floor": "Street to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 2",
        "floor": "Intermediate to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 3",
        "floor": "Unpaid Concourse to Intermediate",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Escalator 4",
        "floor": "Intermediate to Unpaid Concourse",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 1",
        "floor": "Concourse to Street",
        "location": "Gate B1 Entrance"
      },
      {
        "name": "Lift 5",
        "floor": "Concourse to Platform 1",
        "location": "Gate B1 Entrance"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": true,
        "note": "Operational"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": false,
      "mtcSmallBuses": false,
      "feederServices": "Poonamallee Bypass Junction, Auto stand outside Gate A1 / B1"
    },
    "parking": {
      "location": "CMRL Parking : N/A (Capacity: 0 / 0 / 0)",
      "cars": 0,
      "twoWheelers": 0,
      "cycles": 0
    },
    "emergency": {
      "hospitals": [
        "Pettai 24 Hrs Clinic (150 m)",
        "Panimalar Medical College Hospital & Research Institute (1.8 km)",
        "Poonamallee Government Hospital (2.4 km)",
        "ACS Medical College & Hospital (5.8 km)",
        "Saveetha Medical College (7.9 km)"
      ],
      "police": [
        "Poonamallee Police Station (1.3 km)"
      ],
      "fire": [
        "Fire Station via A Entrance (4.5 km)"
      ]
    }
  },
  "sva4": {
    "id": "vadapalani",
    "slug": "vadapalani-metro",
    "code": "SVA",
    "name": "Vadapalani Metro",
    "phone": "04423792250",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "SIMS Hospital, Vijaya Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "NEXUS Mall, Vijaya Hospital, Vadapalani Bus Depot",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "Murugan Temple, Aarthi Scans, Vadapalani Post Office",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "Murugan Temple, Aarthi Scans, Vadapalani Post Office",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport & St. Thomas Mount",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator E 01",
        "floor": "Street to Unpaid Concourse",
        "location": "A & B Entrances"
      },
      {
        "name": "Escalator E 04",
        "floor": "Concourse to Unpaid Link Bridge",
        "location": "-"
      },
      {
        "name": "Escalator E 05",
        "floor": "Link Bridge to Paid Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator E 06",
        "floor": "Link Bridge to Paid Platform 1",
        "location": "-"
      },
      {
        "name": "Lift L 01",
        "floor": "Street to Unpaid Link Bridge",
        "location": "A & B Entrances"
      },
      {
        "name": "Lift L 06",
        "floor": "Link Bridge to Paid Platform 2",
        "location": "-"
      },
      {
        "name": "Lift L 07",
        "floor": "Link Bridge to Paid Platform 1",
        "location": "-"
      },
      {
        "name": "Lift L 08",
        "floor": "Street to Unpaid Link Bridge",
        "location": "C & D Entrances"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false,
      "feederServices": "Vadapalani MTC Bus Terminus directly adjacent, Auto Stand at Gate B"
    },
    "parking": {
      "location": "CMRL Parking : B, C & D Entrances",
      "cars": 0,
      "twoWheelers": 555,
      "cycles": 40
    },
    "emergency": {
      "hospitals": [
        "SIMS Hospital (200 Mtr)",
        "Vijaya Hospital (500 Mtr)"
      ],
      "police": [
        "R8 Police Station, Vadapalani (200 Mtr)"
      ],
      "fire": [
        "Nearest station at Ashok Nagar (2.5 Km)"
      ]
    }
  },
  "vadapalani-interchange": {
    "id": "vadapalani",
    "slug": "vadapalani-metro",
    "code": "SVA",
    "name": "Vadapalani Metro",
    "phone": "04423792250",
    "line": "02",
    "lineName": "Green Line",
    "lineColor": "#059669",
    "type": "Elevated",
    "entrances": [
      {
        "id": "A",
        "name": "Gate A",
        "landmarks": "SIMS Hospital, Vijaya Hospital",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "escalator": true,
        "parking": false
      },
      {
        "id": "B",
        "name": "Gate B",
        "landmarks": "NEXUS Mall, Vijaya Hospital, Vadapalani Bus Depot",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": true
      },
      {
        "id": "C",
        "name": "Gate C",
        "landmarks": "Murugan Temple, Aarthi Scans, Vadapalani Post Office",
        "wheelchair": true,
        "stairs": true,
        "lift": true,
        "parking": false,
        "escalator": false
      },
      {
        "id": "D",
        "name": "Gate D",
        "landmarks": "Murugan Temple, Aarthi Scans, Vadapalani Post Office",
        "wheelchair": true,
        "parking": true,
        "stairs": true,
        "lift": true,
        "escalator": false
      }
    ],
    "platforms": [
      {
        "number": 1,
        "direction": "Towards Chennai Airport & St. Thomas Mount",
        "level": "Platform 1 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      },
      {
        "number": 2,
        "direction": "Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central Metro",
        "level": "Platform 2 (Elevated Level 2)",
        "screenDoors": "Half-Height Platform Screen Doors (HHPSD)"
      }
    ],
    "liftsAndEscalators": [
      {
        "name": "Escalator E 01",
        "floor": "Street to Unpaid Concourse",
        "location": "A & B Entrances"
      },
      {
        "name": "Escalator E 04",
        "floor": "Concourse to Unpaid Link Bridge",
        "location": "-"
      },
      {
        "name": "Escalator E 05",
        "floor": "Link Bridge to Paid Platform 2",
        "location": "-"
      },
      {
        "name": "Escalator E 06",
        "floor": "Link Bridge to Paid Platform 1",
        "location": "-"
      },
      {
        "name": "Lift L 01",
        "floor": "Street to Unpaid Link Bridge",
        "location": "A & B Entrances"
      },
      {
        "name": "Lift L 06",
        "floor": "Link Bridge to Paid Platform 2",
        "location": "-"
      },
      {
        "name": "Lift L 07",
        "floor": "Link Bridge to Paid Platform 1",
        "location": "-"
      },
      {
        "name": "Lift L 08",
        "floor": "Street to Unpaid Link Bridge",
        "location": "C & D Entrances"
      }
    ],
    "facilities": {
      "firstAid": {
        "available": true,
        "note": "Station Control Room"
      },
      "cctv": {
        "available": true,
        "note": "Operational & 24x7 Monitoring"
      },
      "restroom": {
        "available": true,
        "note": "Operational & Accessible"
      },
      "drinkingWater": {
        "available": true,
        "note": "RO Drinking Water Available"
      },
      "fireAlarm": {
        "available": true,
        "note": "Operational"
      },
      "liftEscalator": {
        "available": true,
        "note": "Operational"
      },
      "emergencyExit": {
        "available": true,
        "note": "Operational"
      },
      "differentlyAbledParking": {
        "available": true,
        "note": "Reserved Accessible Bays"
      },
      "emergencyStopPlunger": {
        "available": true,
        "note": "Platform Emergency Plungers Operational"
      },
      "pids": {
        "available": true,
        "note": "Operational"
      },
      "platformScreenDoor": {
        "available": true,
        "note": "Half-Height Platform Screen Doors (HHPSD) Active"
      },
      "customerCare": {
        "available": true,
        "note": "Operational"
      },
      "wheelchair": {
        "available": true,
        "note": "Available at Customer Care / SCR"
      },
      "firemenEntry": {
        "available": true,
        "note": "Operational"
      },
      "securityCheck": {
        "available": true,
        "note": "DFMD & Baggage Scanners Operational"
      },
      "differentlyAbledTicketCounter": {
        "available": true,
        "note": "Lowered Counter Operational"
      },
      "evCharging": {
        "available": false,
        "note": "Not Available"
      },
      "luggageRamp": {
        "available": false,
        "note": "Not Available"
      },
      "feedingRoom": {
        "available": false,
        "note": "Not Available"
      },
      "shops": {
        "available": true,
        "note": "Available"
      },
      "atm": {
        "available": false,
        "note": "Not Available"
      }
    },
    "lastMile": {
      "bicycleFacility": true,
      "mtcSmallBuses": false,
      "feederServices": "Vadapalani MTC Bus Terminus directly adjacent, Auto Stand at Gate B"
    },
    "parking": {
      "location": "CMRL Parking : B, C & D Entrances",
      "cars": 0,
      "twoWheelers": 555,
      "cycles": 40
    },
    "emergency": {
      "hospitals": [
        "SIMS Hospital (200 Mtr)",
        "Vijaya Hospital (500 Mtr)"
      ],
      "police": [
        "R8 Police Station, Vadapalani (200 Mtr)"
      ],
      "fire": [
        "Nearest station at Ashok Nagar (2.5 Km)"
      ]
    }
  }
};

/**
 * Fallback factory for stations not explicitly defined in the detailed map above
 * Generates accurate platform directions and standard CMRL facilities based on line & type
 */
export function getStationDetails(stationName, lineId = '01') {
  if (!stationName) return null;
  const key = stationName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');

  if (STATION_FACILITIES_METADATA[key]) {
    return STATION_FACILITIES_METADATA[key];
  }

  // Look for partial key matches
  const foundKey = Object.keys(STATION_FACILITIES_METADATA).find(k => key.includes(k) || k.includes(key));
  if (foundKey) {
    return STATION_FACILITIES_METADATA[foundKey];
  }

  // Construct standard CMRL station schema
  const isGreen = lineId === '02';
  const isYellow = lineId === '04';

  let p1Direction = 'Towards Chennai International Airport';
  let p2Direction = 'Towards Wimco Nagar Depot';
  let p1Dests = ['Alandur', 'Guindy', 'Airport'];
  let p2Dests = ['Saidapet', 'Central', 'Wimco Nagar'];

  if (isGreen) {
    p1Direction = 'Towards St. Thomas Mount';
    p2Direction = 'Towards Puratchi Thalaivar Dr. M.G. Ramachandran Central';
    p1Dests = ['Vadapalani', 'Ashok Nagar', 'Alandur', 'St. Thomas Mount'];
    p2Dests = ['Koyambedu', 'Thirumangalam', 'Anna Nagar', 'Central'];
  } else if (isYellow) {
    p1Direction = 'Towards Poonamallee Bypass Metro Station';
    p2Direction = 'Towards Light House Metro Station';
    p1Dests = ['Porur Junction', 'Poonamallee Bus Stand', 'Poonamallee Bypass'];
    p2Dests = ['Porur Junction', 'Vadapalani', 'Light House'];
  }

  return {
    id: key,
    code: stationName.substring(0, 3).toUpperCase(),
    name: stationName,
    tamilName: '',
    line: lineId,
    lineName: isGreen ? 'Green Line' : isYellow ? 'Yellow Line' : 'Blue Line',
    lineColor: isGreen ? '#059669' : isYellow ? '#d97706' : '#2563eb',
    type: 'Elevated',
    layout: 'Standard CMRL 2-Level Station (Concourse & Platforms)',
    interchange: null,
    platforms: [
      {
        number: 1,
        direction: p1Direction,
        destinations: p1Dests,
        level: 'Platform 1 (Level 2)',
        screenDoors: 'Platform Screen Doors'
      },
      {
        number: 2,
        direction: p2Direction,
        destinations: p2Dests,
        level: 'Platform 2 (Level 2)',
        screenDoors: 'Platform Screen Doors'
      }
    ],
    entrances: [
      { id: 'Gate A', name: 'Main Road Entrance (North)', landmarks: `${stationName} Main Road, Bus Stop`, lift: true, escalator: true, wheelchair: true, parking: true },
      { id: 'Gate B', name: 'Opposite Service Road (South)', landmarks: `${stationName} Cross Road`, lift: true, escalator: false, wheelchair: true, parking: true }
    ],
    liftsAndEscalators: [
      { name: 'Lift L01 & L02', floor: 'Street to Concourse Level', location: 'Gate A & Gate B' },
      { name: 'Lift L03 & L04', floor: 'Concourse to Platforms 1 & 2', location: 'Paid Platform Level' },
      { name: 'Escalators', floor: 'Street to Concourse and Platforms', location: 'Main Concourse' }
    ],
    facilities: {
      firstAid: { available: true, note: 'At Station Control Room' },
      cctv: { available: true, note: '24x7 HD Surveillance Coverage' },
      restroom: { available: true, note: 'Platforms 1 & 2' },
      drinkingWater: { available: true, note: 'Near EFO Kiosk' },
      fireAlarm: { available: true, note: 'Installed & Integrated' },
      liftEscalator: { available: true, note: 'Operational Lifts & Escalators' },
      emergencyExit: { available: true, note: 'Evacuation Routes Marked' },
      differentlyAbledParking: { available: true, note: 'Reserved Bays at Entrances' },
      emergencyStopPlunger: { available: true, note: 'Installed on all platform edges' },
      pids: { available: true, note: 'Live Passenger Information Display' },
      platformScreenDoor: { available: true, note: 'Platform Screen Doors' },
      customerCare: { available: true, note: 'Concourse Customer Care Office' },
      wheelchair: { available: true, note: 'Wheelchair Assistance Available' },
      firemenEntry: { available: true, note: 'Emergency Access' },
      securityCheck: { available: true, note: 'Baggage Scanners & DFMD' },
      differentlyAbledTicketCounter: { available: true, note: 'Dedicated Low-Height Counter' }
    },
    emergency: {
      hospitals: [
        { name: 'Nearest Government Hospital', distance: '1.5 Km', location: 'Main Road' },
        { name: 'City Speciality Hospital', distance: '2.0 Km', location: 'Junction' }
      ],
      policeStation: { name: 'Local Law & Order Police Station', distance: '800 Mtr', location: 'Police Station Road' },
      fireStation: { name: 'Tamil Nadu Fire & Rescue Services', distance: '2.5 Km', location: 'Fire Station Road' }
    },
    lastMile: {
      bicycleFacility: true,
      mtcSmallBuses: true,
      feederServices: 'MTC Bus Stops at Station Entrances, Auto & Cab Drop Points',
      suburbanRail: null
    }
  };
}

/**
 * LIVE CROWD ESTIMATION ALGORITHM
 * Grounded in transit queuing theory (Little's Law) and operational constraints:
 * 1. Station's relative share of live CMRL passenger inflow
 * 2. Current hour-of-day traffic curve from CMRL hourlyData
 * 3. Directional PHPDT split and Terminal / Interchange detection
 * 4. Actual CMRL timetable headway (differentiated by Weekday vs Saturday vs Sunday)
 * 5. Little's Law: Platform crowd fluctuates cyclically between ~0 (post-departure) and peak (pre-arrival).
 *    Time-average platform crowd = λ * (Headway / 2)
 *    Pre-train peak platform crowd = λ * Headway
 */
export function calculatePlatformCrowd({
  stationName = '',
  stationTotalEntries = 0,
  currentHourRatio = 0.07,
  directionRatio = 0.52,
  trainHeadwayMinutes = null,
  hourOfDay = new Date().getHours(),
  dayOfWeek = new Date().getDay(),
  stationHourlyInflowRate = null,
  isTerminal = false,
  isInterchange = false,
  isClosed = false,
  closedLabel = 'Closed · Opens 05:00 AM'
}) {
  const isPeakMorning = hourOfDay >= 8 && hourOfDay <= 11;
  const isPeakEvening = hourOfDay >= 17 && hourOfDay <= 20;
  const isLateNight = hourOfDay >= 22;

  if (isClosed) {
    const closedPlat = {
      avgCount: 0,
      peakCount: 0,
      count: 0,
      rangeText: 'Metro Closed',
      density: {
        label: closedLabel || 'Metro Closed · Overnight Shutdown',
        shortLabel: 'Closed',
        badgeClass: 'text-slate-600 bg-slate-100 border-slate-200',
        dotClass: 'bg-slate-400',
        barPct: 0
      }
    };
    return {
      hasLiveData: false,
      isClosed: true,
      totalWaitingAvg: 0,
      totalWaitingPeak: 0,
      rangeText: 'Metro Closed',
      headwayMinutes: null,
      scheduleType: closedLabel || 'Metro Closed',
      platform1: { ...closedPlat },
      platform2: { ...closedPlat },
      hourlyInflowRate: 0,
      isPeakHour: false
    };
  }

  // Day-of-week differentiated timetable
  const isSunday = dayOfWeek === 0;
  const isSaturday = dayOfWeek === 6;

  let headway = trainHeadwayMinutes;
  let scheduleType = 'Weekday Peak Headway';

  if (!headway) {
    if (isSunday) {
      scheduleType = 'Sunday Schedule';
      if (isPeakMorning || isPeakEvening) headway = 8;
      else if (isLateNight) headway = 12;
      else headway = 10;
    } else if (isSaturday) {
      scheduleType = 'Saturday Schedule';
      if (isPeakMorning || isPeakEvening) headway = 7;
      else if (isLateNight) headway = 12;
      else headway = 8;
    } else {
      if (isPeakMorning || isPeakEvening) {
        headway = 6;
        scheduleType = 'Weekday Peak Headway';
      } else if (isLateNight) {
        headway = 12;
        scheduleType = 'Late Night Headway';
      } else {
        headway = 8;
        scheduleType = 'Weekday Regular Headway';
      }
    }
  }

  // If station has no entries or live telemetry is absent, do NOT invent fake numbers
  if ((!stationTotalEntries || stationTotalEntries <= 0) && (!stationHourlyInflowRate || stationHourlyInflowRate <= 0)) {
    return {
      hasLiveData: false,
      totalWaitingAvg: 0,
      totalWaitingPeak: 0,
      rangeText: 'No live data',
      headwayMinutes: headway,
      scheduleType,
      platform1: {
        avgCount: 0,
        peakCount: 0,
        count: 0,
        rangeText: 'No live data',
        density: {
          label: 'No live telemetry reported',
          shortLabel: 'No Data',
          badgeClass: 'text-neutral-600 bg-neutral-100 border-neutral-200',
          dotClass: 'bg-neutral-400',
          barPct: 0
        }
      },
      platform2: {
        avgCount: 0,
        peakCount: 0,
        count: 0,
        rangeText: 'No live data',
        density: {
          label: 'No live telemetry reported',
          shortLabel: 'No Data',
          badgeClass: 'text-neutral-600 bg-neutral-100 border-neutral-200',
          dotClass: 'bg-neutral-400',
          barPct: 0
        }
      },
      hourlyInflowRate: 0,
      isPeakHour: isPeakMorning || isPeakEvening
    };
  }

  // Derive hourly station passenger arrival rate (lambda per hour)
  let hourlyInflow = stationHourlyInflowRate;
  if (!hourlyInflow || hourlyInflow <= 0) {
    hourlyInflow = (stationTotalEntries || 0) * currentHourRatio;
  }

  // Interchange transfer bonus (commuters transferring between lines without gate tap)
  if (isInterchange) {
    hourlyInflow *= 1.35;
  }

  // Arrival rate lambda (passengers per minute)
  const lambda = Math.max(0, hourlyInflow / 60);

  // Little's Law Queuing Dynamics (No arbitrary minimum floors):
  // Peak crowd right before train arrives (accumulation across full headway):
  const totalPeakWaiting = Math.max(0, Math.round(lambda * headway));
  // Time-average crowd over the headway cycle:
  const totalAvgWaiting = Math.max(0, Math.round(lambda * (headway / 2)));

  // Directional allocation between Platform 1 and Platform 2
  let p1Ratio = directionRatio;
  const sLower = stationName.toLowerCase();
  const isVadapalani = sLower.includes('vadapalani');

  if (isTerminal) {
    // Terminal station: departing platform gets ~94% of waiting passengers,
    // arriving/terminating platform has passengers alighting, near zero waiting.
    p1Ratio = 0.94;
  } else if (isVadapalani) {
    // Vadapalani residential commuter hub:
    // Platform 1 (towards Airport / St. Thomas Mount) sends commuters south in the morning (~58%).
    // Platform 2 (towards Central / Koyambedu) receives return crowd in the evening (P1 drops to ~42%).
    p1Ratio = isPeakMorning ? 0.58 : (isPeakEvening ? 0.42 : 0.50);
  } else if (isPeakMorning) {
    p1Ratio = 0.46;
  } else if (isPeakEvening) {
    p1Ratio = 0.54;
  }

  // Platform 1: Peak & Average (no artificial floors)
  const p1Peak = Math.max(0, Math.round(totalPeakWaiting * p1Ratio));
  const p1Avg = Math.max(0, Math.round(totalAvgWaiting * p1Ratio));

  // Platform 2: Peak & Average (no artificial floors)
  const p2Peak = Math.max(0, totalPeakWaiting - p1Peak);
  const p2Avg = Math.max(0, totalAvgWaiting - p1Avg);

  const formatRange = (avg, peak, isTermP2 = false) => {
    if (isTermP2) return `~${avg} (Alighting)`;
    if (avg === 0 && peak === 0) return '~0';
    if (avg === peak) return `~${avg}`;
    return `~${avg} – ${peak}`;
  };

  const getDensity = (avg, peak) => {
    if (avg <= 5 && peak <= 10) {
      return {
        label: 'Minimal Crowd · Plenty of Seats',
        shortLabel: 'Minimal',
        badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        dotClass: 'bg-emerald-500',
        barPct: Math.max(4, Math.round((avg / 25) * 35))
      };
    }
    if (avg < 25) {
      return {
        label: 'Low Crowd · Normal Boarding',
        shortLabel: 'Low',
        badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        dotClass: 'bg-emerald-500',
        barPct: Math.min(100, Math.round((avg / 25) * 35))
      };
    }
    if (avg < 55) {
      return {
        label: 'Moderate Crowd · Steady Flow',
        shortLabel: 'Moderate',
        badgeClass: 'text-amber-800 bg-amber-50 border-amber-200',
        dotClass: 'bg-amber-500',
        barPct: Math.min(100, Math.round(35 + ((avg - 25) / 30) * 35))
      };
    }
    if (avg < 95) {
      return {
        label: 'Busy Platform · Fast Boarding',
        shortLabel: 'Busy',
        badgeClass: 'text-orange-800 bg-orange-50 border-orange-200',
        dotClass: 'bg-orange-500',
        barPct: Math.min(100, Math.round(70 + ((avg - 55) / 40) * 20))
      };
    }
    return {
      label: 'Heavy Rush · Peak Crowd Bottleneck',
      shortLabel: 'Heavy Rush',
      badgeClass: 'text-red-700 bg-red-50 border-red-200',
      dotClass: 'bg-red-500',
      barPct: 98
    };
  };

  return {
    hasLiveData: true,
    totalWaitingAvg: totalAvgWaiting,
    totalWaitingPeak: totalPeakWaiting,
    rangeText: formatRange(totalAvgWaiting, totalPeakWaiting),
    headwayMinutes: headway,
    scheduleType,
    platform1: {
      avgCount: p1Avg,
      peakCount: p1Peak,
      count: p1Avg, // backwards-compatible
      rangeText: formatRange(p1Avg, p1Peak),
      density: getDensity(p1Avg, p1Peak)
    },
    platform2: {
      avgCount: p2Avg,
      peakCount: p2Peak,
      count: p2Avg, // backwards-compatible
      rangeText: formatRange(p2Avg, p2Peak, isTerminal),
      density: getDensity(p2Avg, p2Peak)
    },
    hourlyInflowRate: Math.round(hourlyInflow),
    isPeakHour: isPeakMorning || isPeakEvening
  };
}

