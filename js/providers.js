(function (root) {
  var CATEGORIES = [
    { id: "plumbing", label: "Plumbing", role: "Plumber", from: 8000, jobs: ["Leak repair", "Pipe installation", "Soakaway", "Water heater"], keywords: "plumber plumbing leak pipe soakaway water tap borehole", blurb: "Leaks, installations, soakaway, and water systems for homes and businesses." },
    { id: "electrical", label: "Electrical", role: "Electrician", from: 10000, jobs: ["House wiring", "Lighting", "Panel upgrade", "Repairs"], keywords: "electrician electrical wiring light panel inverter power", blurb: "Wiring, lighting, panels, and safe electrical repairs." },
    { id: "mechanics", label: "Mechanics", role: "Mechanic", from: 8000, jobs: ["Engine diagnostics", "Servicing", "Brake repair", "Roadside help"], keywords: "mechanic auto engine service vehicle workshop automobile", blurb: "Engine diagnostics, servicing, and roadside support." },
    { id: "peugeot", label: "Peugeot", role: "DPAN Consultant", from: 2500000, jobs: ["New Peugeot sales", "Used Peugeot", "301 / 308 / 508", "Trade-in"], keywords: "peugeot peugot dpan dealer dealership 301 308 508 2008 3008 5008 tokunbo showroom cars", blurb: "New and used Peugeot cars from DPAN — inspect before you buy." },
    { id: "cleaning", label: "Cleaning", role: "Cleaner", from: 12000, jobs: ["Home cleaning", "Office cleaning", "Deep cleaning", "Move-out clean"], keywords: "clean cleaner cleaning housekeeping housekeeper house office janitor janitorial domestic", blurb: "Home, office, and deep-cleaning teams." },
    { id: "ac-repair", label: "AC Repair", role: "AC Technician", from: 15000, jobs: ["AC installation", "Gas refill", "Servicing", "Repairs"], keywords: "ac air conditioner cooling split unit gas refill hvac", blurb: "Installation, gas refill, servicing, and cooling repairs." },
    { id: "generator-repair", label: "Generator Repair", role: "Generator Technician", from: 12000, jobs: ["Servicing", "Winding", "Repairs", "Installation"], keywords: "generator genset power winding diesel petrol", blurb: "Servicing, winding, and maintenance for generators." },
    { id: "phone-repair", label: "Phone Repair", role: "Phone Technician", from: 5000, jobs: ["Screen replacement", "Battery", "Software", "Laptop repair"], keywords: "phone laptop computer screen battery gadget technician", blurb: "Screen, battery, and software repairs for phones and computers." },
    { id: "catering", label: "Catering", role: "Caterer", from: 35000, jobs: ["Event catering", "Small chops", "Private chef", "Office lunch"], keywords: "catering cook chef food event small chops party", blurb: "Event menus, small chops, and professional cooks." },
    { id: "painting", label: "Painting", role: "Painter", from: 15000, jobs: ["Interior painting", "Exterior painting", "POP finishing", "Wallpaper"], keywords: "painter painting interior exterior wall finishing", blurb: "Interior and exterior painting and finishing work." },
    { id: "carpentry", label: "Carpentry", role: "Carpenter", from: 18000, jobs: ["Furniture", "Doors", "Kitchen cabinets", "Wardrobes"], keywords: "carpenter carpentry furniture wood door cabinet", blurb: "Furniture, fittings, doors, and custom woodwork." },
    { id: "photography", label: "Photography", role: "Photographer", from: 40000, jobs: ["Weddings", "Portraits", "Events", "Brand shoots"], keywords: "photographer photography video wedding event portrait", blurb: "Portraits, events, and commercial shoots." },
    { id: "beauty", label: "Beauty Services", role: "Beautician", from: 8000, jobs: ["Makeup", "Hair", "Nails", "Gele tying"], keywords: "beauty makeup hair nails salon gele stylist", blurb: "Makeup, hair, nails, and mobile beauty professionals." },
    { id: "tailoring", label: "Tailoring", role: "Tailor", from: 10000, jobs: ["Bespoke clothing", "Alterations", "Aso-ebi", "Uniforms"], keywords: "tailor tailoring fashion sewing aso-ebi clothes", blurb: "Bespoke clothing, alterations, and aso-ebi." },
    { id: "events", label: "Event Services", role: "Event Planner", from: 50000, jobs: ["Event planning", "Décor", "Coordination", "Rentals"], keywords: "event planner décor decoration party wedding coordinator", blurb: "Planning, décor, and day-of coordination." },
    { id: "home-maintenance", label: "Home Maintenance", role: "Handyman", from: 7000, jobs: ["Odd jobs", "Tiling touch-ups", "Door fixes", "General repairs"], keywords: "handyman maintenance fixer odd jobs home repair", blurb: "Odd jobs, handymen, and property upkeep." },
    { id: "moving", label: "Moving & Logistics", role: "Mover", from: 25000, jobs: ["House move", "Office move", "Packing", "Delivery"], keywords: "moving logistics relocation packing delivery transport", blurb: "House moves, delivery, and packing help." },
    { id: "construction", label: "Construction", role: "Builder", from: 40000, jobs: ["Building", "Renovation", "Tiling", "Roofing"], keywords: "construction builder renovation tiling mason bricklayer", blurb: "Building, tiling, and structural works." },
    { id: "appliance-repair", label: "Appliance Repair", role: "Appliance Technician", from: 8000, jobs: ["Fridge repair", "Washing machine", "Cooker", "Microwave"], keywords: "appliance fridge freezer washer cooker washing machine", blurb: "Fridges, washers, cookers, and other appliances." },
    { id: "laundry", label: "Laundry", role: "Laundry Pro", from: 4000, jobs: ["Wash and fold", "Dry cleaning", "Pickup", "Ironing"], keywords: "laundry dry-cleaning wash fold iron clothes", blurb: "Wash, fold, dry-clean, and pickup." }
  ];

  var STATE_CITIES = {
    Abia: ["Umuahia", "Aba"],
    Adamawa: ["Yola", "Mubi"],
    "Akwa Ibom": ["Uyo", "Eket", "Ikot Ekpene"],
    Anambra: ["Awka", "Onitsha", "Nnewi"],
    Bauchi: ["Bauchi", "Azare"],
    Bayelsa: ["Yenagoa", "Ogbia"],
    Benue: ["Makurdi", "Gboko", "Otukpo"],
    Borno: ["Maiduguri", "Biu"],
    "Cross River": ["Calabar", "Ikom"],
    Delta: ["Asaba", "Warri", "Sapele"],
    Ebonyi: ["Abakaliki", "Afikpo"],
    Edo: ["Benin City", "Auchi"],
    Ekiti: ["Ado-Ekiti", "Ikere"],
    Enugu: ["Enugu", "Nsukka"],
    Gombe: ["Gombe", "Kaltungo"],
    Imo: ["Owerri", "Orlu", "Okigwe"],
    Jigawa: ["Dutse", "Hadejia"],
    Kaduna: ["Kaduna", "Zaria", "Kafanchan"],
    Kano: ["Kano", "Nassarawa", "Tarauni"],
    Katsina: ["Katsina", "Daura"],
    Kebbi: ["Birnin Kebbi", "Argungu"],
    Kogi: ["Lokoja", "Okene"],
    Kwara: ["Ilorin", "Offa"],
    Lagos: ["Lekki", "Ikeja", "Surulere", "Yaba", "Ajah"],
    Nasarawa: ["Lafia", "Keffi"],
    Niger: ["Minna", "Suleja", "Bida"],
    Ogun: ["Abeokuta", "Ijebu-Ode", "Sango-Ota"],
    Ondo: ["Akure", "Ondo", "Owo"],
    Osun: ["Osogbo", "Ile-Ife", "Ilesa"],
    Oyo: ["Ibadan", "Ogbomoso", "Oyo"],
    Plateau: ["Jos", "Bukuru"],
    Rivers: ["Port Harcourt", "Rumuokoro", "GRA"],
    Sokoto: ["Sokoto", "Tambuwal"],
    Taraba: ["Jalingo", "Wukari"],
    Yobe: ["Damaturu", "Potiskum"],
    Zamfara: ["Gusau", "Kaura Namoda"],
    "FCT (Abuja)": ["Wuse", "Garki", "Maitama", "Gwarinpa"]
  };

  var STATE_LATLNG = {
    Abia: [5.4527, 7.5248],
    Adamawa: [9.3265, 12.3984],
    "Akwa Ibom": [5.0077, 7.8537],
    Anambra: [6.2209, 6.9370],
    Bauchi: [10.3103, 9.8439],
    Bayelsa: [4.7710, 6.0699],
    Benue: [7.3369, 8.7404],
    Borno: [11.8333, 13.1500],
    "Cross River": [5.8702, 8.5988],
    Delta: [5.5325, 5.8987],
    Ebonyi: [6.2649, 8.0137],
    Edo: [6.5244, 5.8987],
    Ekiti: [7.6656, 5.3103],
    Enugu: [6.5364, 7.4356],
    Gombe: [10.2897, 11.1710],
    Imo: [5.4834, 7.0332],
    Jigawa: [12.2280, 9.5616],
    Kaduna: [10.5105, 7.4165],
    Kano: [12.0022, 8.5920],
    Katsina: [12.9816, 7.6223],
    Kebbi: [12.4539, 4.1975],
    Kogi: [7.7337, 6.6906],
    Kwara: [8.9669, 4.3875],
    Lagos: [6.5244, 3.3792],
    Nasarawa: [8.5470, 8.2924],
    Niger: [9.9306, 5.5983],
    Ogun: [7.0000, 3.5833],
    Ondo: [7.1000, 5.0500],
    Osun: [7.5629, 4.5200],
    Oyo: [8.1574, 3.6147],
    Plateau: [9.2182, 9.5179],
    Rivers: [4.8156, 6.9848],
    Sokoto: [13.0533, 5.2314],
    Taraba: [8.0000, 10.7700],
    Yobe: [12.0000, 11.5000],
    Zamfara: [12.1222, 6.2236],
    "FCT (Abuja)": [9.0765, 7.3986]
  };

  var CITY_LATLNG = {
    "Umuahia|Abia": [5.5260, 7.4896],
    "Aba|Abia": [5.1066, 7.3667],
    "Yola|Adamawa": [9.2035, 12.4954],
    "Mubi|Adamawa": [10.2676, 13.2644],
    "Uyo|Akwa Ibom": [5.0377, 7.9128],
    "Eket|Akwa Ibom": [4.6423, 7.9244],
    "Ikot Ekpene|Akwa Ibom": [5.1819, 7.7148],
    "Awka|Anambra": [6.2104, 7.0720],
    "Onitsha|Anambra": [6.1329, 6.7920],
    "Nnewi|Anambra": [6.0196, 6.9173],
    "Bauchi|Bauchi": [10.3103, 9.8439],
    "Azare|Bauchi": [11.6748, 10.1908],
    "Yenagoa|Bayelsa": [4.9267, 6.2676],
    "Ogbia|Bayelsa": [4.6880, 6.3150],
    "Makurdi|Benue": [7.7337, 8.5214],
    "Gboko|Benue": [7.3253, 8.9950],
    "Otukpo|Benue": [7.1932, 8.1345],
    "Maiduguri|Borno": [11.8333, 13.1500],
    "Biu|Borno": [10.6129, 12.1948],
    "Calabar|Cross River": [4.9757, 8.3417],
    "Ikom|Cross River": [5.9581, 8.7100],
    "Asaba|Delta": [6.1981, 6.7319],
    "Warri|Delta": [5.5167, 5.7500],
    "Sapele|Delta": [5.8941, 5.6767],
    "Abakaliki|Ebonyi": [6.3249, 8.1137],
    "Afikpo|Ebonyi": [5.8926, 7.9353],
    "Benin City|Edo": [6.3350, 5.6037],
    "Auchi|Edo": [7.0667, 6.2667],
    "Ado-Ekiti|Ekiti": [7.6211, 5.2214],
    "Ikere|Ekiti": [7.4991, 5.2319],
    "Enugu|Enugu": [6.4403, 7.4943],
    "Nsukka|Enugu": [6.8561, 7.3958],
    "Gombe|Gombe": [10.2897, 11.1673],
    "Kaltungo|Gombe": [9.8148, 11.3089],
    "Owerri|Imo": [5.4840, 7.0351],
    "Orlu|Imo": [5.7956, 7.0326],
    "Okigwe|Imo": [5.8292, 7.3503],
    "Dutse|Jigawa": [11.7594, 9.3392],
    "Hadejia|Jigawa": [12.4498, 10.0444],
    "Kaduna|Kaduna": [10.5105, 7.4165],
    "Zaria|Kaduna": [11.0851, 7.7199],
    "Kafanchan|Kaduna": [9.5815, 8.2926],
    "Kano|Kano": [12.0022, 8.5920],
    "Nassarawa|Kano": [11.9930, 8.5480],
    "Tarauni|Kano": [11.9790, 8.5580],
    "Katsina|Katsina": [12.9908, 7.6006],
    "Daura|Katsina": [13.1631, 8.1979],
    "Birnin Kebbi|Kebbi": [12.4539, 4.1975],
    "Argungu|Kebbi": [12.7444, 4.5250],
    "Lokoja|Kogi": [7.8023, 6.7430],
    "Okene|Kogi": [7.5512, 6.2359],
    "Ilorin|Kwara": [8.4966, 4.5421],
    "Offa|Kwara": [8.1491, 4.7207],
    "Lekki|Lagos": [6.4474, 3.4723],
    "Ikeja|Lagos": [6.6018, 3.3515],
    "Surulere|Lagos": [6.5000, 3.3500],
    "Yaba|Lagos": [6.5126, 3.3770],
    "Ajah|Lagos": [6.4667, 3.5640],
    "Lafia|Nasarawa": [8.4933, 8.5156],
    "Keffi|Nasarawa": [8.8486, 7.8736],
    "Minna|Niger": [9.6139, 6.5569],
    "Suleja|Niger": [9.1806, 7.1794],
    "Bida|Niger": [9.0804, 6.0099],
    "Abeokuta|Ogun": [7.1475, 3.3619],
    "Ijebu-Ode|Ogun": [6.8198, 3.9173],
    "Sango-Ota|Ogun": [6.6980, 3.2330],
    "Akure|Ondo": [7.2526, 5.1931],
    "Ondo|Ondo": [7.0932, 4.8353],
    "Owo|Ondo": [7.1962, 5.5863],
    "Osogbo|Osun": [7.7717, 4.5569],
    "Ile-Ife|Osun": [7.4820, 4.5603],
    "Ilesa|Osun": [7.6276, 4.7416],
    "Ibadan|Oyo": [7.3775, 3.9470],
    "Ogbomoso|Oyo": [8.1333, 4.2567],
    "Oyo|Oyo": [7.8526, 3.9313],
    "Jos|Plateau": [9.8965, 8.8583],
    "Bukuru|Plateau": [9.7940, 8.8640],
    "Port Harcourt|Rivers": [4.8156, 7.0498],
    "Rumuokoro|Rivers": [4.8670, 7.0040],
    "GRA|Rivers": [4.8240, 7.0470],
    "Sokoto|Sokoto": [13.0622, 5.2339],
    "Tambuwal|Sokoto": [12.4010, 4.6460],
    "Jalingo|Taraba": [8.8929, 11.3595],
    "Wukari|Taraba": [7.8709, 9.7778],
    "Damaturu|Yobe": [11.7469, 11.9608],
    "Potiskum|Yobe": [11.7091, 11.0694],
    "Gusau|Zamfara": [12.1704, 6.6641],
    "Kaura Namoda|Zamfara": [12.5917, 6.5864],
    "Wuse|FCT (Abuja)": [9.0643, 7.4690],
    "Garki|FCT (Abuja)": [9.0314, 7.4860],
    "Maitama|FCT (Abuja)": [9.0882, 7.4950],
    "Gwarinpa|FCT (Abuja)": [9.1100, 7.4160]
  };

  var FACTORY_LATLNG = [10.46814, 7.43265];

  function coordsFor(city, state, seed, factory) {
    if (factory) return FACTORY_LATLNG.slice();
    var base = CITY_LATLNG[city + "|" + state] || STATE_LATLNG[state] || [9.0820, 8.6753];
    var dlat = ((seed % 97) - 48) / 14000;
    var dlng = ((Math.floor(seed / 97) % 97) - 48) / 14000;
    return [base[0] + dlat, base[1] + dlng];
  }

  var FIRST = ["Amina", "Chinedu", "Tunde", "Ngozi", "Ibrahim", "Fatima", "Emeka", "Yetunde", "Sani", "Blessing", "Kunle", "Aisha", "Obinna", "Halima", "Femi", "Chioma", "Yusuf", "Adaeze", "Bola", "Umar", "Nkechi", "Segun", "Zainab", "Ifeanyi", "Kemi", "Hassan", "Tope", "Amaka", "Jide", "Hauwa", "Chidi", "Bisi", "Sola", "Rasheed", "Ifunanya", "Musa", "Gbenga", "Khadija", "Ikechukwu", "Funke", "Abubakar", "Oluwaseun", "Maryam", "Chukwuma", "Titilayo", "Bashir", "Ijeoma", "Kayode", "Rukayat", "Nnamdi", "Bukola", "Usman", "Onyinye", "Damilola", "Hadiza", "Uche", "Shade", "Kabiru", "Chiamaka", "Wale", "Safiyah", "Ekene", "Lola", "Farouk", "Nneka", "Tosin", "Jamila", "Okechukwu", "Peju", "Ismail", "Amarachi", "Dayo", "Rabi", "Obiora", "Nike", "Tariq", "Ugochi", "Lanre", "Zara", "Chisom", "Bimbo", "Nurudeen", "Ogechi", "Seun", "Aisha", "Kelechi", "Moji", "Salisu", "Ada", "Tayo"];
  var LAST = ["Okafor", "Balogun", "Abdullahi", "Nwosu", "Adeyemi", "Bello", "Okoro", "Musa", "Eze", "Lawal", "Danladi", "Ojo", "Ibrahim", "Nnamani", "Suleiman", "Adebayo", "Okoye", "Garba", "Okon", "Chukwu", "Alabi", "Udoh", "Mohammed", "Onyeka", "Salami", "Danjuma", "Adeleke", "Nwachukwu", "Ogundipe", "Yakubu", "Obi", "Afolabi", "Usman", "Anene", "Bassey", "Olatunji", "Shehu", "Madu", "Akinwale", "Dike", "Ogunleye", "Sani", "Eke", "Fashola", "Umaru", "Okeke", "Ajayi", "Iwu", "Bakare", "Onyema"];

  function hash(str) {
    var h = 0;
    var i;
    for (i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function pick(list, seed) {
    return list[seed % list.length];
  }

  function slug(text) {
    return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 18);
  }

  function makeContact(first, last, seed, extras) {
    extras = extras || {};
    var prefixes = ["0701", "0703", "0803", "0805", "0806", "0807", "0809", "0810", "0811", "0813", "0814", "0815", "0816", "0903", "0909"];
    var prefix = prefixes[seed % prefixes.length];
    var mid = ("00" + (100 + (seed % 900))).slice(-3);
    var end = ("000" + (1000 + ((seed * 7) % 9000))).slice(-4);
    var local = prefix + " " + mid + " " + end;
    var handle = slug(first + last) || ("provider" + (seed % 999));
    var phone = extras.phone || local;
    var digits = String(phone).replace(/\D/g, "");
    if (digits.charAt(0) === "0") digits = "234" + digits.slice(1);
    return {
      phone: phone,
      email: extras.email || (handle + "@verifyhub-mail.ng"),
      whatsapp: extras.whatsapp || digits,
      instagram: extras.instagram || ("@" + handle),
      snapchat: extras.snapchat || handle,
      x: extras.x || ("@" + handle)
    };
  }

  var FEATURED = [
    { id: "featured-peugeot-md", first: "Ibrahim", last: "Issah Gachi", name: "Ibrahim Issah Gachi", initials: "IG", business: "DPAN Kaduna", city: "Kaduna", state: "Kaduna", categoryId: "peugeot", years: 18, rating: 4.9, reviews: 210, price: 2500000, avatar: "av-1", verified: true, identity: true, phone: true, businessCheck: true, professional: true, role: "Managing Director", jobs: ["Dealer support", "After-sales", "Showroom visits", "Customer care"], blurb: "DPAN leadership and dealer support in Kaduna.", contact: { phone: "0803 200 3010", email: "ibrahim.gachi@dpan.ng", instagram: "@dpanpeugeot", snapchat: "dpan.peugeot", x: "@DPANPeugeot" } },
    { id: "featured-adekunle", first: "Adekunle", last: "Okafor", business: "Adekunle Electrical Services", city: "Lekki", state: "Lagos", categoryId: "electrical", years: 8, rating: 4.9, reviews: 127, price: 10000, avatar: "av-1", photo: "images/providers/adekunle.svg", verified: true, identity: true, phone: true, businessCheck: true, professional: true, blurb: "Residential and commercial electrical work across Lekki, Ikoyi, VI and Ajah.", contact: { phone: "0803 441 2281", email: "hello@adekunleelectrical.ng", instagram: "@adekunleelectrical", snapchat: "adekunle.elec", x: "@AdekunleElec" } },
    { id: "featured-sparklenest", first: "Amaka", last: "Bello", business: "SparkleNest Cleaning", city: "Wuse", state: "FCT (Abuja)", categoryId: "cleaning", years: 5, rating: 4.9, reviews: 156, price: 12000, avatar: "av-2", photo: "images/providers/sparklenest.svg", verified: true, identity: true, phone: true, businessCheck: true, professional: false, blurb: "Home and office cleaning teams serving Wuse, Garki, Maitama and Gwarinpa.", contact: { phone: "0809 220 1145", email: "hello@sparklenest.ng", instagram: "@sparklenest", snapchat: "sparklenest", x: "@SparkleNestNG" } },
    { id: "featured-primefix", first: "Chinedu", last: "Okoro", business: "PrimeFix Auto Care", city: "Port Harcourt", state: "Rivers", categoryId: "mechanics", years: 10, rating: 4.7, reviews: 83, price: 8000, avatar: "av-3", photo: "images/providers/primefix.svg", verified: true, identity: true, phone: true, businessCheck: false, professional: true, blurb: "Diagnostics, servicing, and honest repair estimates. Workshop in Port Harcourt with mobile call-out across Rivers.", contact: { phone: "0810 554 9082", email: "shop@primefixauto.ng", instagram: "@primefixauto", snapchat: "primefix.ph", x: "@PrimeFixAuto" } },
    { id: "featured-coolbreeze", first: "Yusuf", last: "Suleiman", business: "CoolBreeze AC Services", city: "Kaduna", state: "Kaduna", categoryId: "ac-repair", years: 6, rating: 4.8, reviews: 94, price: 15000, avatar: "av-5", photo: "images/providers/coolbreeze.svg", verified: true, identity: true, phone: true, businessCheck: true, professional: false, blurb: "Split-unit installation, gas refill, and preventive servicing for homes and offices.", contact: { phone: "0806 331 7704", email: "service@coolbreeze.ng", instagram: "@coolbreezeac", snapchat: "coolbreeze.ac", x: "@CoolBreezeAC" } },
    { id: "featured-lenscraft", first: "Ngozi", last: "Eze", business: "LensCraft Studios", city: "Enugu", state: "Enugu", categoryId: "photography", years: 7, rating: 4.8, reviews: 71, price: 40000, avatar: "av-4", photo: "images/providers/lenscraft.svg", verified: true, identity: true, phone: true, businessCheck: true, professional: true, blurb: "Portraits, events, and brand photography with a reviewed portfolio.", contact: { phone: "0813 902 6618", email: "book@lenscraft.ng", instagram: "@lenscraftstudios", snapchat: "lenscraft.ng", x: "@LensCraftNG" } },
    { id: "featured-heritage", first: "Aisha", last: "Musa", business: "Heritage Catering", city: "Kano", state: "Kano", categoryId: "catering", years: 12, rating: 4.9, reviews: 112, price: 35000, avatar: "av-6", photo: "images/providers/heritage.svg", verified: true, identity: true, phone: true, businessCheck: true, professional: true, blurb: "Event menus and small chops for gatherings from 20 to 400 guests.", contact: { phone: "0805 118 4490", email: "orders@heritagecatering.ng", instagram: "@heritagecatering", snapchat: "heritage.cater", x: "@HeritageCaterNG" } }
  ];

  function hydrateFeatured(item) {
    var cat = CATEGORIES.filter(function (c) { return c.id === item.categoryId; })[0];
    var loc = coordsFor(item.city, item.state, hash(item.id), !!item.isFactoryMd);
    return {
      id: item.id,
      first: item.first,
      last: item.last,
      name: item.name || (item.first + " " + item.last),
      business: item.business,
      initials: item.initials || (item.first.charAt(0) + String(item.last || "G").replace(/^.*\s/, "").charAt(0)),
      avatar: item.avatar,
      photo: /gachi/i.test(String(item.last || "") + String(item.name || "")) ? makeInitialsPhoto(item.initials || "IG") : item.photo,
      photoFocus: item.photoFocus || "",
      categoryId: cat.id,
      category: cat.label,
      role: item.role || cat.role,
      title: item.title || item.role || "Managing Director",
      isMd: true,
      isFactoryMd: !!item.isFactoryMd,
      pinFirst: !!item.pinFirst || !!item.isFactoryMd,
      company: item.company || (item.isFactoryMd || item.categoryId === "peugeot" ? "DPAN" : ""),
      jobs: (item.jobs && item.jobs.length) ? item.jobs.slice() : cat.jobs.slice(),
      keywords: cat.keywords,
      blurb: item.blurb || cat.blurb,
      city: item.city,
      state: item.state,
      lat: loc[0],
      lng: loc[1],
      years: item.years,
      rating: item.rating,
      reviews: item.reviews,
      price: item.price,
      verified: item.verified,
      identity: item.identity,
      phone: item.phone,
      businessCheck: item.businessCheck,
      professional: item.professional,
      contact: makeContact(item.first, item.last, hash(item.id), item.contact)
    };
  }

  function money(naira) {
    return "₦" + Number(naira).toLocaleString("en-NG");
  }

  function stateSlug(state) {
    return String(state).replace(/\W+/g, "-").toLowerCase();
  }

  function makeInitialsPhoto(letters) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">' +
      '<rect width="160" height="160" rx="28" fill="#163A66"/>' +
      '<text x="80" y="104" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="800" fill="#ffffff">' +
      String(letters || "IG") +
      "</text>" +
      "</svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function makePhoto(seed) {
    var skins = ["#E8C4A8", "#C48A6A", "#8D5524", "#F1C27D", "#A0522D", "#D2A679"];
    var bgs = ["#163A66", "#0d8a5a", "#7c2d12", "#312e81", "#164e63", "#831843", "#14532d", "#0f172a"];
    var hairs = ["#2A1A12", "#1A1A1A", "#3D2314", "#111111", "#4A3728"];
    var shirts = ["#F4F6F9", "#E8EEF5", "#DDE7F0", "#F3EEE6"];
    var skin = skins[seed % skins.length];
    var bg = bgs[seed % bgs.length];
    var hair = hairs[Math.floor(seed / 8) % hairs.length];
    var shirt = shirts[Math.floor(seed / 32) % shirts.length];
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">' +
      '<rect width="160" height="160" rx="28" fill="' + bg + '"/>' +
      '<circle cx="80" cy="62" r="28" fill="' + skin + '"/>' +
      '<path d="M48 62c2-28 18-40 32-40s30 12 32 40c-8 6-20 10-32 10s-24-4-32-10z" fill="' + hair + '"/>' +
      '<rect x="44" y="108" width="72" height="52" rx="16" fill="' + shirt + '"/>' +
      "</svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function makePerson(state, cat, n) {
    var cities = STATE_CITIES[state] || [state];
    var seed = hash(state + "|" + cat.id + "|" + n);
    var first = pick(FIRST, seed + n * 3);
    var last = pick(LAST, seed + n * 11 + 7);
    var city = cities[n % cities.length];
    var years = 4 + (seed % 12);
    var rating = 4.5 + ((seed % 5) / 10);
    var reviews = 28 + (seed % 140);
    var price = cat.from + (seed % 6) * 500;
    var businessNames = [
      last + " " + cat.role + " Services",
      city + " " + cat.label,
      first + " " + last + " " + cat.label,
      last + " " + cat.label + " Co.",
      city + " " + cat.role + " Hub",
      first.charAt(0) + ". " + last + " " + cat.role,
      last + " Professional " + cat.label,
      city + " Premier " + cat.label,
      last + " " + cat.role + " Works",
      first + "'s " + cat.label
    ];
    var extras = ["", " Plus", " Pro", " Express", " Team", " Group", " Limited", " 24/7"];
    var isMd = n < cities.length;
    if (isMd) city = cities[n];
    var isDpan = cat.id === "peugeot";
    var dpanRoles = ["Sales Advisor", "Showroom Consultant", "Service Advisor", "Parts Officer", "Customer Care"];
    var business;
    var role;
    var blurb;
    var contact;
    if (isDpan) {
      business = isMd ? ("DPAN " + city) : ("DPAN " + city + " — " + dpanRoles[n % dpanRoles.length]);
      role = isMd ? "Managing Director" : dpanRoles[n % dpanRoles.length];
      blurb = isMd
        ? (first + " " + last + " is the MD of DPAN " + city + " in " + state + ". Official DPAN Peugeot sales and after-sales.")
        : (first + " " + last + " works at DPAN " + city + ". " + cat.blurb);
      contact = makeContact(first, last, seed, {
        email: slug(first + last) + "@dpan.ng",
        instagram: "@dpan" + slug(city),
        snapchat: "dpan." + slug(city),
        x: "@DPAN" + slug(city)
      });
    } else {
      business = isMd
        ? (city + " " + cat.label)
        : businessNames[n % businessNames.length] + extras[Math.floor(n / businessNames.length) % extras.length];
      role = isMd ? "Managing Director" : cat.role;
      blurb = isMd
        ? (first + " " + last + " is the MD of " + business + " in " + city + ", " + state + ". " + cat.blurb)
        : cat.blurb;
      contact = makeContact(first, last, seed);
    }
    var loc = coordsFor(city, state, seed, false);
    return {
      id: stateSlug(state) + "-" + cat.id + "-" + n,
      first: first,
      last: last,
      name: first + " " + last,
      business: business,
      initials: first.charAt(0) + last.charAt(0),
      avatar: "av-" + ((seed % 8) + 1),
      photo: makePhoto(seed),
      categoryId: cat.id,
      category: cat.label,
      role: role,
      title: role,
      isMd: isMd,
      company: isDpan ? "DPAN" : "",
      jobs: cat.jobs.slice(),
      keywords: cat.keywords,
      blurb: blurb,
      city: city,
      state: state,
      lat: loc[0],
      lng: loc[1],
      years: isMd ? 10 + (seed % 8) : years,
      rating: isMd ? 4.9 : Math.round(rating * 10) / 10,
      reviews: isMd ? 80 + (seed % 80) : reviews,
      price: price,
      verified: isMd ? true : seed % 3 !== 0,
      identity: true,
      phone: isMd ? true : seed % 2 === 0,
      businessCheck: isMd ? true : seed % 4 === 0,
      professional: isMd ? true : seed % 5 === 0,
      contact: contact
    };
  }

  function listProviders(categoryId, stateName, wide) {
    var featured = FEATURED.map(hydrateFeatured).filter(function (person) {
      if (stateName && person.state !== stateName) return false;
      if (categoryId && person.categoryId !== categoryId) return false;
      return true;
    });
    var seen = {};
    featured.forEach(function (person) { seen[person.id] = true; });
    var list = featured.slice();
    var states = stateName ? [stateName] : Object.keys(STATE_CITIES);
    var cats = categoryId
      ? CATEGORIES.filter(function (cat) { return cat.id === categoryId; })
      : CATEGORIES;
    var per = categoryId ? 32 : (wide ? 20 : 4);
    var s;
    var c;
    var n;
    for (s = 0; s < states.length; s++) {
      for (c = 0; c < cats.length; c++) {
        for (n = 0; n < per; n++) {
          var person = makePerson(states[s], cats[c], n);
          if (!seen[person.id]) list.push(person);
        }
      }
    }
    return list;
  }

  function parseGeneratedId(id) {
    var match = String(id || "").match(/^(.*)-(\d+)$/);
    if (!match) return null;
    var n = parseInt(match[2], 10);
    var rest = match[1];
    var cats = CATEGORIES.slice().sort(function (a, b) { return b.id.length - a.id.length; });
    var cat = null;
    var slug = "";
    var i;
    for (i = 0; i < cats.length; i++) {
      var tail = "-" + cats[i].id;
      if (rest.length > tail.length && rest.slice(-tail.length) === tail) {
        cat = cats[i];
        slug = rest.slice(0, rest.length - tail.length);
        break;
      }
    }
    if (!cat) return null;
    var states = Object.keys(STATE_CITIES);
    for (i = 0; i < states.length; i++) {
      if (stateSlug(states[i]) === slug) return makePerson(states[i], cat, n);
    }
    return null;
  }

  function makeProviders() {
    return FEATURED.map(hydrateFeatured);
  }

  function wordsOf(text) {
    return String(text || "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  }

  function matchCategory(text) {
    var q = (text || "").toLowerCase().replace(/\s+/g, " ").trim();
    if (!q) return null;
    var best = null;
    var bestScore = 0;
    var i;
    for (i = 0; i < CATEGORIES.length; i++) {
      var cat = CATEGORIES[i];
      var label = cat.label.toLowerCase();
      var role = cat.role.toLowerCase();
      var bag = wordsOf(cat.keywords + " " + cat.jobs.join(" ") + " " + label + " " + role);
      var score = 0;
      if (label === q || cat.id === q || role === q) score = 100;
      else if (label + "s" === q || role + "s" === q) score = 100;
      else if (bag.indexOf(q) !== -1) score = 90;
      else if (label.length >= 4 && q.indexOf(label) !== -1) score = 85;
      else if (role.length >= 4 && q.indexOf(role) !== -1) score = 85;
      else if (q.length >= 4 && (label.indexOf(q) === 0 || role.indexOf(q) === 0)) score = 70;
      else if (q.length >= 4) {
        for (var w = 0; w < bag.length; w++) {
          if (bag[w].indexOf(q) === 0) {
            score = 60;
            break;
          }
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = cat;
      }
    }
    return best;
  }

  function getProvider(id) {
    var featured = FEATURED.map(hydrateFeatured);
    var i;
    for (i = 0; i < featured.length; i++) {
      if (featured[i].id === id) return featured[i];
    }
    return parseGeneratedId(id);
  }

  root.VH_CATEGORIES = CATEGORIES;
  root.VH_STATE_CITIES = STATE_CITIES;
  root.VH_STATE_LATLNG = STATE_LATLNG;
  root.VH_CITY_LATLNG = CITY_LATLNG;
  root.VH_FACTORY_LATLNG = FACTORY_LATLNG;
  root.VH_PROVIDERS = makeProviders();
  root.VH_listProviders = listProviders;
  root.VH_matchCategory = matchCategory;
  root.VH_getProvider = getProvider;
  root.VH_money = money;
})(window);
