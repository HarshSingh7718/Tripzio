document.addEventListener("DOMContentLoaded", () => {
  const MOCK_DATA = {
    flights: [
      {
        id: "F1",
        type: "flight",
        airline: "Indigo",
        logo: "https://i.postimg.cc/3ND2dPJY/e98255f2c1040c38dd2314a6288f1850.jpg",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "08:30",
        arriveTime: "09:30",
        duration: "1h 0m",
        stops: 0,
        price: 2800,
      },
      {
        id: "F2",
        type: "flight",
        airline: "Vistara",
        logo: "https://i.postimg.cc/8kw2H9Ht/e2d010fcd537bff038e79e6fd9fd2050.jpg",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "10:00",
        arriveTime: "11:10",
        duration: "1h 10m",
        stops: 0,
        price: 3200,
      },
      {
        id: "F3",
        type: "flight",
        airline: "Air India",
        logo: "https://i.postimg.cc/rythdHHD/2e2b893fbe64a47a9a14bb75f77b5527.jpg",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "14:15",
        arriveTime: "16:45",
        duration: "2h 30m",
        stops: 1,
        price: 2500,
      },
      {
        id: "F4",
        type: "flight",
        airline: "SpiceJet",
        logo: "https://placehold.co/100x40/f08c00/FFFFFF?text=SpiceJet",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "07:00",
        arriveTime: "08:05",
        duration: "1h 5m",
        stops: 0,
        price: 2750,
      },
      {
        id: "F5",
        type: "flight",
        airline: "Akasa Air",
        logo: "https://placehold.co/100x40/8A2BE2/FFFFFF?text=Akasa",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "12:30",
        arriveTime: "13:30",
        duration: "1h 0m",
        stops: 0,
        price: 3100,
      },
      {
        id: "F6",
        type: "flight",
        airline: "Go First",
        logo: "https://placehold.co/100x40/1E90FF/FFFFFF?text=GoFirst",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "20:00",
        arriveTime: "21:05",
        duration: "1h 5m",
        stops: 0,
        price: 3300,
      },
      {
        id: "F8",
        type: "flight",
        airline: "Vistara",
        logo: "https://i.postimg.cc/8kw2H9Ht/e2d010fcd537bff038e79e6fd9fd2050.jpg",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "06:15",
        arriveTime: "08:45",
        duration: "2h 30m",
        stops: 1,
        price: 2950,
      },
    ],
    bus: [
      {
        id: "B1",
        type: "bus",
        operator: "UPSRTC",
        logo: "https://placehold.co/100x40/4682B4/FFFFFF?text=UPSRTC",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "21:00",
        arriveTime: "04:00",
        duration: "7h 0m",
        busType: "AC Sleeper",
        price: 850,
      },
      {
        id: "B2",
        type: "bus",
        operator: "Zingbus",
        logo: "https://placehold.co/100x40/FF6347/FFFFFF?text=Zingbus",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "22:30",
        arriveTime: "05:30",
        duration: "7h 0m",
        busType: "AC Seater",
        price: 700,
      },
      {
        id: "B3",
        type: "bus",
        operator: "IntrCity SmartBus",
        logo: "https://placehold.co/100x40/9932CC/FFFFFF?text=IntrCity",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "20:30",
        arriveTime: "03:30",
        duration: "7h 0m",
        busType: "Volvo AC Sleeper",
        price: 1100,
      },
      {
        id: "B4",
        type: "bus",
        operator: "UTC",
        logo: "https://placehold.co/100x40/2E8B57/FFFFFF?text=UTC",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "19:00",
        arriveTime: "02:00",
        duration: "7h 0m",
        busType: "AC Janrath",
        price: 650,
      },
      {
        id: "B5",
        type: "bus",
        operator: "Laxmi Holidays",
        logo: "https://placehold.co/100x40/FFD700/000000?text=Laxmi",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "23:00",
        arriveTime: "06:00",
        duration: "7h 0m",
        busType: "AC Seater/Sleeper",
        price: 950,
      },
      {
        id: "B6",
        type: "bus",
        operator: "Mahalaxmi Travels",
        logo: "https://placehold.co/100x40/DC143C/FFFFFF?text=Mahalaxmi",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "21:45",
        arriveTime: "04:45",
        duration: "7h 0m",
        busType: "AC Sleeper",
        price: 1050,
      },
      {
        id: "B7",
        type: "bus",
        operator: "Gola Bus Service",
        logo: "https://placehold.co/100x40/00008B/FFFFFF?text=Gola",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "22:15",
        arriveTime: "05:15",
        duration: "7h 0m",
        busType: "AC Seater",
        price: 720,
      },
      {
        id: "B8",
        type: "bus",
        operator: "Regal Cruiser Travels",
        logo: "https://placehold.co/100x40/800000/FFFFFF?text=Regal",
        from: "Dehradun",
        to: "New Delhi",
        departTime: "20:00",
        arriveTime: "03:00",
        duration: "7h 0m",
        busType: "Volvo AC Semi Sleeper",
        price: 1250,
      },
    ],
    stays: [
      {
        id: "S1",
        type: "stay",
        name: "Hyatt Regency",
        location: "Dehradun",
        rating: 4.8,
        amenities: ["Pool", "Wi-Fi", "Gym"],
        price: 8500,
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070",
      },
      {
        id: "S2",
        type: "stay",
        name: "Lemon Tree Hotel",
        location: "Dehradun",
        rating: 4.5,
        amenities: ["Wi-Fi", "Restaurant"],
        price: 5200,
        image:
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925",
      },
      {
        id: "S3",
        type: "stay",
        name: "JW Marriott Mussoorie",
        location: "Mussoorie",
        rating: 4.9,
        amenities: ["Pool", "Wi-Fi", "Spa", "Gym"],
        price: 22000,
        image:
          "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070",
      },
      {
        id: "S4",
        type: "stay",
        name: "The Taj Mahal Palace",
        location: "Mumbai",
        rating: 4.9,
        amenities: ["Pool", "Wi-Fi", "Sea View"],
        price: 25000,
        image:
          "https://images.unsplash.com/photo-1562979314-bee7453e911c?q=80&w=2070",
      },
      {
        id: "S5",
        type: "stay",
        name: "The Leela Palace",
        location: "New Delhi",
        rating: 4.8,
        amenities: ["Pool", "Wi-Fi", "Spa"],
        price: 18000,
        image:
          "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070",
      },
      {
        id: "S6",
        type: "stay",
        name: "Aloft New Delhi Aerocity",
        location: "New Delhi",
        rating: 4.6,
        amenities: ["Wi-Fi", "Gym", "Bar"],
        price: 9500,
        image:
          "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?q=80&w=1935",
      },
      {
        id: "S7",
        type: "stay",
        name: "Fairfield by Marriott",
        location: "Dehradun",
        rating: 4.4,
        amenities: ["Wi-Fi", "Restaurant"],
        price: 6000,
        image:
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1949",
      },
      {
        id: "S8",
        type: "stay",
        name: "Four Points by Sheraton",
        location: "Dehradun",
        rating: 4.3,
        amenities: ["Pool", "Wi-Fi", "Gym"],
        price: 7200,
        image:
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070",
      },
    ],
    packages: [
      {
        id: "P1",
        type: "package",
        name: "Goa Beach Paradise",
        duration: "4 Nights / 5 Days",
        includes: ["Flights", "Hotel", "Tours"],
        price: 15000,
        image:
          "https://i.postimg.cc/KYrcfQ4F/2cf0662b9a62802ac8c0deda7531c4bd.jpg",
      },
      {
        id: "P2",
        type: "package",
        name: "Kerala Backwaters",
        duration: "6 Nights / 7 Days",
        includes: ["Flights", "Houseboat"],
        price: 25000,
        image:
          "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1935",
      },
      {
        id: "P3",
        type: "package",
        name: "Shimla & Manali Tour",
        duration: "5 Nights / 6 Days",
        includes: ["Bus", "Hotel", "Sightseeing"],
        price: 18000,
        image:
          "https://i.postimg.cc/BQK0NNwy/45e583fbc1d4c327576449b49bdb018b.jpg",
      },
      {
        id: "P4",
        type: "package",
        name: "Golden Triangle Tour",
        duration: "4 Nights / 5 Days",
        includes: ["Car", "Hotel", "Guide"],
        price: 22000,
        image:
          "https://i.postimg.cc/3wchn67s/25d17bc2c463029cffa9d3d083ebb00d.jpg",
      },
      {
        id: "P5",
        type: "package",
        name: "Rishikesh Yoga Retreat",
        duration: "3 Nights / 4 Days",
        includes: ["Stay", "Meals", "Yoga Sessions"],
        price: 12000,
        image:
          "https://i.postimg.cc/N0ySf0qn/10b816273afa1a1c49c7960ffe8c1637.jpg",
      },
      {
        id: "P6",
        type: "package",
        name: "Jaipur Royal Getaway",
        duration: "2 Nights / 3 Days",
        includes: ["Hotel", "Sightseeing"],
        price: 9000,
        image:
          "https://i.postimg.cc/3rZShG0R/b5d3a1399c56f95742a2672ab695ce0d.jpg",
      },
      {
        id: "P7",
        type: "package",
        name: "Andaman Island Hopping",
        duration: "7 Nights / 8 Days",
        includes: ["Flights", "Ferries", "Resort"],
        price: 45000,
        image:
          "https://i.postimg.cc/FR6Kkz7J/03edcc9e688d92651a32a4fd8b3b81ce.jpg",
      },
      {
        id: "P8",
        type: "package",
        name: "Leh-Ladakh Adventure",
        duration: "8 Nights / 9 Days",
        includes: ["Flights", "Camps", "Bike Rental"],
        price: 55000,
        image: "https://i.postimg.cc/DyMS4C4M/ladakh.jpg",
      },
    ],
    locations: [
      {
        city: "New Delhi",
        airport: "Indira Gandhi International Airport",
        code: "DEL",
      },
      {
        city: "Mumbai",
        airport: "Chhatrapati Shivaji Maharaj Int'l",
        code: "BOM",
      },
      {
        city: "Bengaluru",
        airport: "Kempegowda International Airport",
        code: "BLR",
      },
      {
        city: "Chennai",
        airport: "Chennai International Airport",
        code: "MAA",
      },
      {
        city: "Kolkata",
        airport: "Netaji Subhas Chandra Bose Int'l",
        code: "CCU",
      },
      {
        city: "Hyderabad",
        airport: "Rajiv Gandhi International Airport",
        code: "HYD",
      },
      { city: "Pune", airport: "Pune International Airport", code: "PNQ" },
      { city: "Goa", airport: "Dabolim Airport", code: "GOI" },
      {
        city: "Ahmedabad",
        airport: "Sardar Vallabhbhai Patel Int'l",
        code: "AMD",
      },
      { city: "Dehradun", airport: "Jolly Grant Airport", code: "DED" },
    ],
  };

  let activeTab = "flights";
  let selectedItem = null;

  const searchForms = {
    flights: `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" value="Dehradun (DED)" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="location" readonly>
                        <input type="text" value="New Delhi (DEL)" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="location" readonly>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" value="Sun 28 Sep" placeholder="Departure" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="calendar" readonly>
                        <input type="text" placeholder="Return" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="calendar" readonly>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <input type="text" value="1 Adult" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="passenger" readonly>
                         <input type="text" value="Economy" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="class" readonly>
                    </div>
                    `,
    bus: `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="text" value="Dehradun" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="location" readonly>
                          <input type="text" value="New Delhi" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="location" readonly>
                    </div>
                    <input type="text" placeholder="Date" value="Sun 28 Sep" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="calendar" readonly>`,
    stays: `
                    <input type="text" value="Dehradun" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="location" readonly>
                     <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="text" placeholder="Check-in" value="Sun 28 Sep" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="calendar" readonly>
                          <input type="text" placeholder="Check-out" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="calendar" readonly>
                    </div>
                    <input type="text" value="1 Room, 2 Adults" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="passenger" readonly>`,
    packages: `
                    <input type="text" placeholder="Destination or theme (e.g., 'Goa')" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="location" readonly>
                     <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input type="text" placeholder="Departure Date" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="calendar" readonly>
                          <input type="text" value="2 Adults" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-300 popup-trigger" data-popup="passenger" readonly>
                    </div>`,
  };

  const createCardHTML = {
    flight: (item) => `
                    <div class="bg-white p-4 rounded-xl shadow-md grid grid-cols-3 md:grid-cols-5 gap-4 items-center hover:shadow-lg transition-shadow">
                        <div class="col-span-1 flex items-center gap-3">
                            <img src="${item.logo}" alt="${
      item.airline
    }" class="h-10 w-10 object-contain"/>
                            <div><p class="font-bold text-gray-800">${
                              item.airline
                            }</p></div>
                        </div>
                        <div class="col-span-2 md:col-span-3 grid grid-cols-3 text-center items-center">
                            <div><p class="text-lg font-semibold">${
                              item.departTime
                            }</p><p class="text-sm text-gray-600">${
      item.from
    }</p></div>
                            <div class="self-center"><p class="text-sm text-gray-500">${
                              item.duration
                            }</p><div class="w-full bg-gray-200 rounded-full h-1 my-1"></div><p class="text-xs text-gray-500">${
      item.stops === 0 ? "Non-stop" : `${item.stops} stop`
    }</p></div>
                            <div><p class="text-lg font-semibold">${
                              item.arriveTime
                            }</p><p class="text-sm text-gray-600">${
      item.to
    }</p></div>
                        </div>
                        <div class="col-span-3 md:col-span-1 text-center md:text-right">
                            <p class="text-xl font-bold text-gray-800">₹${item.price.toLocaleString()}</p>
                            <button onclick='app.handleSelectItem(${JSON.stringify(
                              item
                            )})' class="mt-2 w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Book Now</button>
                        </div>
                    </div>`,
    bus: (item) => `
                    <div class="bg-white p-4 rounded-xl shadow-md flex flex-wrap justify-between items-center hover:shadow-lg transition-shadow">
                        <div class="flex items-center gap-4 mb-2 sm:mb-0"><img src="${
                          item.logo
                        }" alt="${
      item.operator
    }" class="h-8 w-auto object-contain"/><div><p class="font-bold text-gray-800">${
      item.operator
    }</p><p class="text-sm text-gray-500">${item.busType}</p></div></div>
                        <div class="text-center mb-2 sm:mb-0"><p class="text-lg font-semibold">${
                          item.departTime
                        } → ${
      item.arriveTime
    }</p><p class="text-sm text-gray-500">${item.duration}</p></div>
                        <div class="text-right w-full sm:w-auto"><p class="text-xl font-bold text-gray-800">₹${item.price.toLocaleString()}</p><button onclick='app.handleSelectItem(${JSON.stringify(
      item
    )})' class="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Book Now</button></div>
                    </div>`,
    stay: (item) => `
                    <div class="bg-white rounded-xl shadow-md flex flex-col md:flex-row gap-4 hover:shadow-lg transition-shadow overflow-hidden">
                        <img src="${item.image}" alt="${
      item.name
    }" class="w-full md:w-48 h-48 md:h-auto object-cover"/>
                        <div class="p-4 flex-1 flex flex-col">
                            <h3 class="text-xl font-bold text-gray-800">${
                              item.name
                            }</h3><p class="text-sm text-gray-500">${
      item.location
    }</p>
                            <div class="my-2 flex items-center gap-2"><span class="bg-green-600 text-white text-sm font-bold px-2 py-0.5 rounded">${
                              item.rating
                            } ★</span></div>
                            <div class="flex gap-2 flex-wrap my-2">${item.amenities
                              .map(
                                (a) =>
                                  `<span class="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">${a}</span>`
                              )
                              .join("")}</div>
                            <div class="mt-auto flex justify-between items-end">
                                <div><p class="text-2xl font-bold text-gray-800">₹${item.price.toLocaleString()}</p><p class="text-sm text-gray-500">per night</p></div>
                                <button onclick='app.handleSelectItem(${JSON.stringify(
                                  item
                                )})' class="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Book Now</button>
                            </div>
                        </div>
                    </div>`,
    package: (item) => `
                    <div class="bg-white rounded-xl shadow-md flex flex-col md:flex-row gap-4 hover:shadow-lg transition-shadow overflow-hidden">
                        <img src="${item.image}" alt="${
      item.name
    }" class="w-full md:w-48 h-48 md:h-auto object-cover"/>
                        <div class="p-4 flex-1 flex flex-col">
                            <h3 class="text-xl font-bold text-gray-800">${
                              item.name
                            }</h3><p class="text-sm text-gray-500">${
      item.duration
    }</p>
                            <div class="flex gap-2 flex-wrap my-2">${item.includes
                              .map(
                                (i) =>
                                  `<span class="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">${i}</span>`
                              )
                              .join("")}</div>
                            <div class="mt-auto flex justify-between items-end">
                                <div><p class="text-2xl font-bold text-gray-800">₹${item.price.toLocaleString()}</p><p class="text-sm text-gray-500">per person</p></div>
                                <button onclick='app.handleSelectItem(${JSON.stringify(
                                  item
                                )})' class="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Book Details</button>
                            </div>
                        </div>
                    </div>`,
  };

  const filterTemplates = {
    flights: `
                    <div>
                        <h4 class="font-semibold mb-2">Stops</h4>
                        <div class="space-y-1 text-sm">
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> Non-stop</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> 1 stop</label>
                        </div>
                    </div>
                    <div class="border-t my-4"></div>
                    <div>
                        <h4 class="font-semibold mb-2">Airlines</h4>
                        <div class="space-y-1 text-sm">
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> Indigo</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> Vistara</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> Air India</label>
                        </div>
                    </div>
                `,
    bus: `
                    <div>
                        <h4 class="font-semibold mb-2">Bus Type</h4>
                        <div class="space-y-1 text-sm">
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> AC Sleeper</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> AC Seater</label>
                        </div>
                    </div>
                `,
    stays: `
                    <div>
                        <h4 class="font-semibold mb-2">Star Rating</h4>
                        <div class="space-y-1 text-sm">
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> ★★★★★</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> ★★★★☆</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> ★★★☆☆</label>
                        </div>
                    </div>
                    <div class="border-t my-4"></div>
                    <div>
                        <h4 class="font-semibold mb-2">Amenities</h4>
                        <div class="space-y-1 text-sm">
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> Pool</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> Wi-Fi</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> Gym</label>
                        </div>
                    </div>
                `,
    packages: `
                    <div>
                        <h4 class="font-semibold mb-2">Duration</h4>
                        <div class="space-y-1 text-sm">
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> 1-3 Nights</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> 4-6 Nights</label>
                            <label class="flex items-center"><input type="checkbox" class="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"> 7+ Nights</label>
                        </div>
                    </div>
                `,
  };

  const app = {
    elements: {
      pages: document.querySelectorAll(".page"),
      searchFormContainer: document.getElementById("search-form-container"),
      resultsList: document.getElementById("results-list"),
      reviewSummary: document.getElementById("review-summary"),
      reviewFare: document.getElementById("review-fare"),
      localTransitPickup: document.getElementById("local-transit-pickup"),
      localTransitDropoff: document.getElementById("local-transit-dropoff"),
      paymentTotal: document.getElementById("payment-total"),
      confirmationSummary: document.getElementById("confirmation-summary"),
      resultsQueryText: document.getElementById("results-query-text"),
      resultsDetailsText: document.getElementById("results-details-text"),
      header: document.querySelector("#home-page header"),
      mainContent: document.getElementById("main-content"),
      cmsDealsContainer: document.getElementById("cms-deals-container"),
      cmsHelpContainer: document.getElementById("cms-help-container"),
      cmsWishlistContainer: document.getElementById("cms-wishlist-container"),
      cmsTripsContainer: document.getElementById("cms-trips-container"),
      cmsExploreContainer: document.getElementById("cms-explore-container"),
      footer: document.getElementById("main-footer"),
    },

    showPage(pageId) {
      this.elements.pages.forEach((page) =>
        page.classList.toggle("active", page.id === pageId)
      );
      window.scrollTo(0, 0);

      const pagesWithoutFooter = [
        "results-page",
        "review-page",
        "payment-page",
        "confirmation-page",
      ];
      if (this.elements.footer) {
        if (pagesWithoutFooter.includes(pageId)) {
          this.elements.footer.classList.add("hidden");
        } else {
          this.elements.footer.classList.remove("hidden");
        }
      }
    },

    rebindPopups() {
      document.querySelectorAll(".popup-trigger").forEach((input) => {
        input.addEventListener("focus", () =>
          popups.show(input.dataset.popup, input)
        );
        input.addEventListener("click", () =>
          popups.show(input.dataset.popup, input)
        );
      });
    },

    setActiveTab(tabKey) {
      const searchTabs = document.querySelectorAll(".search-tab");
      const targetTab = document.getElementById(`tab-${tabKey}`);

      if (targetTab) {
        activeTab = tabKey;
        this.elements.searchFormContainer.innerHTML = searchForms[tabKey];
        searchTabs.forEach((t) => {
          t.classList.remove(
            "active-tab",
            "text-orange-500",
            "border-b-2",
            "border-orange-500"
          );
          t.classList.add("text-gray-500");
        });
        targetTab.classList.remove("text-gray-500");
        targetTab.classList.add(
          "active-tab",
          "text-orange-500",
          "border-b-2",
          "border-orange-500"
        );
        this.rebindPopups();

        this.showPage("home-page");
        this.elements.mainContent.classList.remove("hidden");
        this.elements.cmsDealsContainer.classList.add("hidden");

        const shopTravelMenu = document.getElementById("shop-travel-menu");
        if (shopTravelMenu) {
          shopTravelMenu.classList.add("hidden");
          const shopTravelIcon = document.querySelector(
            "#shop-travel-button svg"
          );
          if (shopTravelIcon) shopTravelIcon.style.transform = "rotate(0deg)";
        }
      }
    },

    handleSelectItem(item) {
      selectedItem = item;
      this.populateReviewPage(item);
      this.showPage("review-page");
    },

    handleSearch() {
      const data = MOCK_DATA[activeTab] || [];
      this.elements.resultsQueryText.textContent = {
        flights: "Flights: Dehradun → New Delhi",
        bus: "Buses: Dehradun → New Delhi",
        stays: "Stays in Dehradun",
        packages: "Holiday Packages",
      }[activeTab];
      this.elements.resultsDetailsText.textContent = {
        flights: "Sun 28/9 | 1 Adult, Economy",
        bus: "Sun 28/9",
        stays: "28/9 - 29/9 | 1 Room, 2 Adults",
        packages: "Best deals for your next adventure",
      }[activeTab];

      document.getElementById("filters-contextual").innerHTML =
        filterTemplates[activeTab] || "";
      this.elements.resultsList.innerHTML = data
        .map((item) => createCardHTML[item.type](item))
        .join("");
      this.showPage("results-page");
    },

    populateReviewPage(item) {
      const fare = item.price;
      const taxes = Math.round(fare * 0.12);
      const total = fare + taxes;

      this.elements.reviewSummary.innerHTML = `<p class="text-lg font-bold">${
        item.airline || item.operator || item.name
      }</p><p class="text-gray-500 text-sm">${item.from || item.location} ${
        item.to ? `→ ${item.to}` : ""
      }</p>`;
      this.elements.reviewFare.innerHTML = `<div class="flex justify-between"><span>Base Fare</span><span>₹${fare.toLocaleString()}</span></div><div class="flex justify-between"><span>Taxes & Fees</span><span>₹${taxes.toLocaleString()}</span></div><div class="flex justify-between font-bold text-xl text-gray-800 border-t mt-4 pt-4"><span>Total Amount</span><span>₹${total.toLocaleString()}</span></div>`;

      this.elements.localTransitPickup.innerHTML = `<h3 class="font-semibold text-lg mb-2">Ride to ${
        item.from || item.location
      }</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="border p-3 rounded-lg text-center"><p class="font-bold">Book Cab</p><p class="text-sm text-gray-500">ETA: 15 mins</p><p class="font-semibold">~₹450</p><button class="text-blue-600 font-semibold mt-1 text-sm">Add to Trip</button></div><div class="border p-3 rounded-lg text-center"><p class="font-bold">Auto-Rickshaw</p><p class="text-sm text-gray-500">Est. Fare</p><p class="font-semibold">~₹300</p><button class="text-blue-600 font-semibold mt-1 text-sm">Add to Trip</button></div></div>`;
      this.elements.localTransitDropoff.innerHTML = item.to
        ? `<h3 class="font-semibold text-lg mb-2 mt-4">Ride from ${item.to}</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="border p-3 rounded-lg text-center"><p class="font-bold">Book Cab</p><p class="text-sm text-gray-500">ETA: 12 mins</p><p class="font-semibold">~₹380</p><button class="text-blue-600 font-semibold mt-1 text-sm">Add to Trip</button></div></div>`
        : "";
    },

    handleConfirmBooking() {
      const total = selectedItem.price + Math.round(selectedItem.price * 0.12);
      this.elements.paymentTotal.textContent = `₹${total.toLocaleString()}`;
      this.showPage("payment-page");
    },

    handlePaymentSuccess() {
      const total = selectedItem.price + Math.round(selectedItem.price * 0.12);
      this.elements.confirmationSummary.innerHTML = `<h3 class="font-bold text-lg mb-2">Your Itinerary</h3><div class="flex justify-between items-center"><div class="text-left"><p class="font-bold">${
        selectedItem.airline || selectedItem.operator || selectedItem.name
      }</p><p class="text-gray-500 text-sm">${
        selectedItem.from || selectedItem.location
      } ${
        selectedItem.to ? `→ ${selectedItem.to}` : ""
      }</p></div><div class="text-right"><p class="font-semibold">Booking ID: <span class="font-bold text-indigo-600">TRV${
        Math.floor(Math.random() * 90000) + 10000
      }</span></p><p class="font-semibold">Total Paid: ₹${total.toLocaleString()}</p></div></div>`;
      this.showPage("confirmation-page");
    },
  };

  const popups = {
    activePopup: null,
    activeInput: null,

    positionPopup(popupEl) {
      const rect = this.activeInput.getBoundingClientRect();
      popupEl.style.top = `${rect.bottom + window.scrollY + 5}px`;
      popupEl.style.left = `${rect.left + window.scrollX}px`;
    },

    show(type, inputElement) {
      if (this.activePopup) this.hide();
      this.activeInput = inputElement;
      this.activePopup = type;
      const popupEl = document.getElementById(`${type}-popup`);
      popupEl.classList.remove("hidden");
      this.positionPopup(popupEl);
      if (type === "location") {
        document.getElementById("location-search-input").focus();
        this.location.render("");
      }
    },

    hide() {
      if (!this.activePopup) return;
      const popupEl = document.getElementById(`${this.activePopup}-popup`);
      popupEl.classList.add("hidden");
      this.activePopup = null;
      this.activeInput = null;
    },

    calendar: {
      currentDate: new Date("2025-09-21"),
      init() {
        this.elements = {
          popup: document.getElementById("calendar-popup"),
          monthYear1: document.getElementById("calendar-month-year-1"),
          grid1: document.getElementById("calendar-grid-1"),
          monthYear2: document.getElementById("calendar-month-year-2"),
          grid2: document.getElementById("calendar-grid-2"),
        };
        document
          .getElementById("calendar-prev-1")
          .addEventListener("click", () => this.changeMonth(-1));
        document
          .getElementById("calendar-next-1")
          .addEventListener("click", () => this.changeMonth(1));
        document
          .getElementById("calendar-prev-2")
          .addEventListener("click", () => this.changeMonth(-1));
        document
          .getElementById("calendar-next-2")
          .addEventListener("click", () => this.changeMonth(1));
        document
          .getElementById("calendar-done")
          .addEventListener("click", () => popups.hide());
        this.render();
      },
      render() {
        const date1 = new Date(this.currentDate);
        const date2 = new Date(this.currentDate);
        date2.setMonth(date2.getMonth() + 1);
        this.renderMonth(
          this.elements.grid1,
          this.elements.monthYear1,
          date1.getFullYear(),
          date1.getMonth()
        );
        this.renderMonth(
          this.elements.grid2,
          this.elements.monthYear2,
          date2.getFullYear(),
          date2.getMonth()
        );
      },
      renderMonth(grid, monthYearEl, year, month) {
        grid.innerHTML = "";
        monthYearEl.textContent = `${new Date(year, month).toLocaleString(
          "default",
          { month: "long" }
        )} ${year}`;
        ["S", "M", "T", "W", "T", "F", "S"].forEach((day) => {
          grid.innerHTML += `<div class="font-bold text-gray-500">${day}</div>`;
        });
        const firstDay = new Date(year, month, 1).getDay();
        for (let i = 0; i < firstDay; i++) {
          grid.innerHTML += "<div></div>";
        }
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date("2025-09-21");
        for (let day = 1; day <= daysInMonth; day++) {
          const date = new Date(year, month, day);
          let classes = "p-1 rounded-full cursor-pointer hover:bg-blue-100";
          if (date < today.setHours(0, 0, 0, 0))
            classes = "p-1 text-gray-300 cursor-not-allowed";
          else if (date.toDateString() === today.toDateString())
            classes += " bg-blue-500 text-white";
          const el = document.createElement("div");
          el.textContent = day;
          el.className = classes;
          if (!el.className.includes("cursor-not-allowed"))
            el.onclick = () => this.selectDate(date);
          grid.appendChild(el);
        }
      },
      changeMonth(offset) {
        this.currentDate.setMonth(this.currentDate.getMonth() + offset);
        this.render();
      },
      selectDate(date) {
        if (popups.activeInput) {
          popups.activeInput.value = date
            .toLocaleDateString("en-GB", {
              weekday: "short",
              day: "numeric",
              month: "short",
            })
            .replace(/,/g, "");
        }
        popups.hide();
      },
    },
    passenger: {
      counts: { adults: 1, children: 0, infants: 0 },
      init() {
        document
          .querySelectorAll(".passenger-btn-plus")
          .forEach((btn) =>
            btn.addEventListener("click", () =>
              this.updateCount(btn.dataset.type, 1)
            )
          );
        document
          .querySelectorAll(".passenger-btn-minus")
          .forEach((btn) =>
            btn.addEventListener("click", () =>
              this.updateCount(btn.dataset.type, -1)
            )
          );
        document
          .getElementById("passenger-done")
          .addEventListener("click", () => {
            this.updateDisplay();
            popups.hide();
          });
      },
      updateCount(type, change) {
        const newCount = this.counts[type] + change;
        if (type === "adults" && newCount >= 1) this.counts[type] = newCount;
        if (type !== "adults" && newCount >= 0) this.counts[type] = newCount;
        document.getElementById(`passenger-count-${type}`).textContent =
          this.counts[type];
      },
      updateDisplay() {
        if (!popups.activeInput) return;
        let text = `${this.counts.adults} Adult`;
        if (this.counts.children > 0) text += `, ${this.counts.children} Child`;
        if (this.counts.infants > 0) text += `, ${this.counts.infants} Infant`;
        popups.activeInput.value = text;
      },
    },
    class: {
      selected: "Economy",
      init() {
        document.querySelectorAll(".class-option").forEach((opt) =>
          opt.addEventListener("click", (e) => {
            e.preventDefault();
            this.select(opt.dataset.value);
          })
        );
      },
      select(value) {
        this.selected = value;
        if (popups.activeInput) popups.activeInput.value = value;
        document.querySelectorAll(".class-option").forEach((opt) => {
          opt.querySelector("span").innerHTML =
            opt.dataset.value === value
              ? '<span class="text-blue-500">✓</span>'
              : "";
        });
        popups.hide();
      },
    },
    location: {
      init() {
        document
          .getElementById("location-search-input")
          .addEventListener("input", (e) => this.render(e.target.value));
      },
      render(filter) {
        const container = document.getElementById("location-suggestions");
        container.innerHTML = "";
        const filtered = MOCK_DATA.locations.filter((loc) =>
          loc.city.toLowerCase().includes(filter.toLowerCase())
        );

        filtered.forEach((loc) => {
          const item = document.createElement("div");
          item.className =
            "p-3 hover:bg-gray-100 cursor-pointer flex justify-between items-center";
          item.innerHTML = `
                                <div>
                                    <p class="font-semibold">${loc.city}</p>
                                    <p class="text-sm text-gray-500">${loc.airport}</p>
                                </div>
                                <p class="text-sm font-mono text-gray-600">${loc.code}</p>
                            `;
          item.onclick = () => this.select(loc);
          container.appendChild(item);
        });
      },
      select(location) {
        if (popups.activeInput) {
          const isFlightTab = activeTab === "flights";
          popups.activeInput.value = isFlightTab
            ? `${location.city} (${location.code})`
            : location.city;
        }
        popups.hide();
      },
    },
  };

  const chatbot = {
    elements: {
      toggle: document.getElementById("chatbot-toggle"),
      window: document.getElementById("chatbot-window"),
      close: document.getElementById("chatbot-close"),
      messages: document.getElementById("chatbot-messages"),
      suggestions: document.getElementById("chatbot-suggestions"),
      form: document.getElementById("chatbot-form"),
      input: document.getElementById("chatbot-input"),
    },
    isOpen: false,
    apiKey: null,

    init() {
      this.elements.toggle.addEventListener("click", () => this.toggle());
      this.elements.close.addEventListener("click", () => this.toggle(false));
      this.elements.form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.sendMessage();
      });
      this.addInitialMessage();
      this.renderSuggestions();
    },

    toggle(forceOpen = null) {
      this.isOpen = forceOpen !== null ? forceOpen : !this.isOpen;
      if (this.isOpen) {
        this.elements.window.classList.remove("hidden");
        setTimeout(() => {
          this.elements.window.classList.remove("opacity-0", "translate-y-4");
        }, 10);
      } else {
        this.elements.window.classList.add("opacity-0", "translate-y-4");
        setTimeout(() => {
          this.elements.window.classList.add("hidden");
        }, 300);
      }
    },

    addMessage(text, sender = "bot") {
      const messageWrapper = document.createElement("div");
      messageWrapper.className = `${sender}-message`;

      const messageBubble = document.createElement("div");
      messageBubble.className =
        "message-bubble inline-block rounded-2xl p-3 max-w-xs break-words";
      messageBubble.innerHTML = text;

      messageWrapper.appendChild(messageBubble);
      this.elements.messages.appendChild(messageWrapper);
      this.elements.messages.scrollTop = this.elements.messages.scrollHeight;
    },

    addInitialMessage() {
      const welcomeText =
        "Hello Guest! I'm your Trip Planner Bot, here to help you plan your trips with ease—just share your preferences and budget, and I'll suggest the best itinerary options including flights, hotels and more. Feel free to ask me anything about planning your journey, and I'll be happy to assist you!";
      this.addMessage(welcomeText);
    },

    renderSuggestions() {
      this.elements.suggestions.innerHTML = "";
      const suggestions = [
        "Flight options",
        "Hotel options",
        "Plan a trip",
        "Cancellation charges",
        "FAQs",
      ];
      suggestions.forEach((text) => {
        const button = document.createElement("button");
        button.className =
          "text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors";
        button.textContent = text;
        button.onclick = () => {
          this.elements.input.value = text;
          this.sendMessage();
        };
        this.elements.suggestions.appendChild(button);
      });
    },

    showTypingIndicator() {
      const typingIndicator = document.createElement("div");
      typingIndicator.id = "typing-indicator";
      typingIndicator.className = "bot-message";
      typingIndicator.innerHTML = `
                        <div class="message-bubble inline-block rounded-2xl p-3">
                            <div class="typing-indicator">
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                    `;
      this.elements.messages.appendChild(typingIndicator);
      this.elements.messages.scrollTop = this.elements.messages.scrollHeight;
    },

    removeTypingIndicator() {
      const indicator = document.getElementById("typing-indicator");
      if (indicator) {
        indicator.remove();
      }
    },

    async sendMessage() {
      const prompt = this.elements.input.value.trim();
      if (!prompt) return;

      this.addMessage(prompt, "user");
      this.elements.input.value = "";
      this.elements.suggestions.classList.add("hidden");
      this.showTypingIndicator();

      try {
        const response = await this.callGemini(prompt);
        this.removeTypingIndicator();
        this.addMessage(response.replace(/\n/g, "<br>"));
      } catch (error) {
        this.removeTypingIndicator();
        this.addMessage(
          "Sorry, I'm having trouble connecting right now. Please try again later."
        );
        console.error("Gemini API Error:", error);
      } finally {
        this.elements.suggestions.classList.remove("hidden");
      }
    },

    async callGemini(prompt) {
      if (!this.apiKey) {
        try {
          const envResponse = await fetch("./.env");
          if (envResponse.ok) {
            const envText = await envResponse.text();
            const match = envText.match(/GEMINI_API_KEY\s*=\s*(.*)/);
            if (match && match[1]) {
              this.apiKey = match[1].trim().replace(/^["']|["']$/g, "");
            }
          }
        } catch (e) {
          console.warn("Could not load API key from .env file:", e);
        }
      }
      const apiKey = this.apiKey || "";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

      const systemPrompt =
        "You are Nyra AI, a friendly and expert trip planner bot for Tripzio. Your goal is to help users plan their trips with ease. Provide concise, helpful, and friendly responses. You can suggest itineraries, find flight or hotel options based on preferences, and answer travel-related questions. Keep your answers structured and easy to read, using lists where appropriate. Use markdown for formatting like bold text or bullet points.";

      const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
      };

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        throw new Error("No text found in API response");
      }
      return text;
    },
  };

  function initialize() {
    window.app = app;
    Object.values(popups).forEach((popup) => {
      if (popup && typeof popup.init === "function") {
        popup.init();
      }
    });

    chatbot.init();

    const searchTabs = document.querySelectorAll(".search-tab");
    searchTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const tabKey = tab.id.replace("tab-", "");
        app.setActiveTab(tabKey);
      });
    });

    app.elements.searchFormContainer.innerHTML = searchForms.flights;
    app.rebindPopups();

    const initializeAccordion = (
      containerId,
      closeOthers = true,
      openFirst = false
    ) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      const items = container.querySelectorAll(".accordion-item");

      items.forEach((item, index) => {
        const toggle = item.querySelector(".accordion-toggle");
        const content = item.querySelector(".accordion-content");
        const icon = toggle.querySelector("svg:last-child");

        if (openFirst && index === 0) {
          item.classList.add("active");
          content.style.maxHeight = content.scrollHeight + "px";
          if (icon) icon.style.transform = "rotate(180deg)";
        }

        toggle.addEventListener("click", () => {
          const isActive = item.classList.contains("active");

          if (closeOthers) {
            items.forEach((otherItem) => {
              if (otherItem !== item) {
                otherItem.classList.remove("active");
                otherItem.querySelector(".accordion-content").style.maxHeight =
                  null;
                const otherIcon = otherItem.querySelector(
                  ".accordion-toggle svg:last-child"
                );
                if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
              }
            });
          }

          if (isActive) {
            item.classList.remove("active");
            content.style.maxHeight = null;
            if (icon) icon.style.transform = "rotate(0deg)";
          } else {
            item.classList.add("active");
            content.style.maxHeight = content.scrollHeight + "px";
            if (icon) icon.style.transform = "rotate(180deg)";
          }
        });
      });
    };

    initializeAccordion("why-us-accordion", true, true);
    initializeAccordion("faq-accordion", false, false);
    initializeAccordion("faq-accordion-flights", true, true);
    initializeAccordion("faq-accordion-hotels", true, false);
    initializeAccordion("faq-accordion-cars", true, false);
    initializeAccordion("faq-accordion-account", true, false);

    const shopTravelButton = document.getElementById("shop-travel-button");
    const shopTravelMenu = document.getElementById("shop-travel-menu");
    if (shopTravelButton && shopTravelMenu) {
      const shopTravelIcon = shopTravelButton.querySelector("svg");
      shopTravelButton.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = shopTravelMenu.classList.toggle("hidden");
        if (shopTravelIcon)
          shopTravelIcon.style.transform = isHidden
            ? "rotate(0deg)"
            : "rotate(180deg)";
      });
    }

    document.querySelectorAll(".shop-travel-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const tabKey = link.dataset.tabkey;
        app.setActiveTab(tabKey);
      });
    });

    const initializeScroller = (containerId, leftBtnId, rightBtnId) => {
      const container = document.getElementById(containerId);
      const scrollLeftBtn = document.getElementById(leftBtnId);
      const scrollRightBtn = document.getElementById(rightBtnId);

      if (container && scrollLeftBtn && scrollRightBtn) {
        const scrollAmount = 300;

        const checkScrollButtons = () => {
          scrollLeftBtn.disabled = container.scrollLeft <= 0;

          const isAtEnd =
            Math.abs(
              container.scrollLeft +
                container.clientWidth -
                container.scrollWidth
            ) < 5;
          scrollRightBtn.disabled = isAtEnd;
        };

        scrollLeftBtn.addEventListener("click", () => {
          container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        });

        scrollRightBtn.addEventListener("click", () => {
          container.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });

        container.addEventListener("scroll", checkScrollButtons);

        const observer = new ResizeObserver(checkScrollButtons);
        observer.observe(container);

        checkScrollButtons();
      }
    };

    initializeScroller(
      "destinations-container",
      "dest-scroll-left",
      "dest-scroll-right"
    );
    initializeScroller(
      "deals-container",
      "deals-scroll-left",
      "deals-scroll-right"
    );
    initializeScroller(
      "autumn-deals-container",
      "autumn-scroll-left",
      "autumn-scroll-right"
    );

    window.addEventListener("click", (e) => {
      if (
        popups.activePopup &&
        !e.target.closest(".popup-trigger") &&
        !e.target.closest(`#${popups.activePopup}-popup`)
      ) {
        popups.hide();
      }
      if (
        shopTravelMenu &&
        !e.target.closest("#shop-travel-button") &&
        !e.target.closest("#shop-travel-menu")
      ) {
        shopTravelMenu.classList.add("hidden");
        const shopTravelIcon = shopTravelButton.querySelector("svg");
        if (shopTravelIcon) shopTravelIcon.style.transform = "rotate(0deg)";
      }
    });

    document
      .getElementById("search-button")
      .addEventListener("click", () => app.handleSearch());
    document.getElementById("nav-home").addEventListener("click", (e) => {
      e.preventDefault();
      app.elements.mainContent.classList.remove("hidden");
      app.elements.cmsDealsContainer.classList.add("hidden");
      app.elements.cmsHelpContainer.classList.add("hidden");
      app.elements.cmsWishlistContainer.classList.add("hidden");
      app.elements.cmsTripsContainer.classList.add("hidden");
      app.elements.cmsExploreContainer.classList.add("hidden");
      app.showPage("home-page");
    });
    document
      .getElementById("modify-search-button")
      .addEventListener("click", () => app.showPage("home-page"));
    document
      .getElementById("shop-travel-deals")
      .addEventListener("click", (e) => {
        e.preventDefault();
        app.elements.mainContent.classList.add("hidden");
        app.elements.cmsDealsContainer.classList.remove("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
        const shopTravelMenu = document.getElementById("shop-travel-menu");
        if (shopTravelMenu) shopTravelMenu.classList.add("hidden");
      });

    document
      .getElementById("back-from-deals-button")
      .addEventListener("click", () => {
        app.elements.mainContent.classList.remove("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
      });

    document
      .getElementById("back-from-help-button")
      .addEventListener("click", () => {
        app.elements.mainContent.classList.remove("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
      });

    document
      .getElementById("back-from-trips-button")
      .addEventListener("click", () => {
        app.elements.mainContent.classList.remove("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
      });

    document
      .getElementById("back-from-explore-button")
      .addEventListener("click", () => {
        app.elements.mainContent.classList.remove("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
      });

    document
      .getElementById("confirm-booking-button")
      .addEventListener("click", () => app.handleConfirmBooking());
    document
      .getElementById("pay-securely-button")
      .addEventListener("click", () => app.handlePaymentSuccess());
    document
      .getElementById("new-search-button")
      .addEventListener("click", () => app.showPage("home-page"));
    document
      .getElementById("back-to-results-button")
      .addEventListener("click", () => app.showPage("results-page"));

    document
      .getElementById("help-center-button")
      .addEventListener("click", (e) => {
        e.preventDefault();
        app.elements.mainContent.classList.add("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.remove("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
      });

    document
      .getElementById("shop-travel-mobile")
      .addEventListener("click", (e) => {
        e.preventDefault();
        app.showPage("home-page");
        app.elements.mainContent.classList.remove("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");

        const shopTravelMenu = document.getElementById("shop-travel-menu");
        if (shopTravelMenu) shopTravelMenu.classList.add("hidden");

        const targetSection = document.getElementById("why-tripzio-section");
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });

    document
      .getElementById("wishlist-button")
      .addEventListener("click", (e) => {
        e.preventDefault();
        app.elements.mainContent.classList.add("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.remove("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
      });

    document
      .getElementById("back-from-wishlist-button")
      .addEventListener("click", () => {
        app.elements.mainContent.classList.remove("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.add("hidden");
        app.showPage("home-page");
      });

    document
      .getElementById("wishlist-items-grid")
      .addEventListener("click", (e) => {
        if (
          e.target.tagName === "BUTTON" &&
          e.target.textContent === "Remove"
        ) {
          const itemCard = e.target.closest(".group");
          if (itemCard) {
            itemCard.remove();
            const grid = document.getElementById("wishlist-items-grid");
            if (grid.children.length === 0) {
              grid.innerHTML =
                '<p class="text-center text-gray-500 col-span-full py-10">Your wishlist is empty.</p>';
            }
          }
        }
      });

    document
      .getElementById("explore-card-link")
      .addEventListener("click", () => {
        app.elements.mainContent.classList.add("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.remove("hidden");
        app.showPage("home-page");
      });

    document.getElementById("trips-card-link").addEventListener("click", () => {
      app.elements.mainContent.classList.add("hidden");
      app.elements.cmsDealsContainer.classList.add("hidden");
      app.elements.cmsHelpContainer.classList.add("hidden");
      app.elements.cmsWishlistContainer.classList.add("hidden");
      app.elements.cmsTripsContainer.classList.remove("hidden");
      app.elements.cmsExploreContainer.classList.add("hidden");
      app.showPage("home-page");
    });

    document
      .getElementById("explore-destinations-btn")
      .addEventListener("click", () => {
        app.elements.mainContent.classList.add("hidden");
        app.elements.cmsDealsContainer.classList.add("hidden");
        app.elements.cmsHelpContainer.classList.add("hidden");
        app.elements.cmsWishlistContainer.classList.add("hidden");
        app.elements.cmsTripsContainer.classList.add("hidden");
        app.elements.cmsExploreContainer.classList.remove("hidden");
        app.showPage("home-page");
      });

    const upcomingTab = document.getElementById("trips-tab-upcoming");
    const pastTab = document.getElementById("trips-tab-past");
    const upcomingContent = document.getElementById("trips-upcoming-content");
    const pastContent = document.getElementById("trips-past-content");

    upcomingTab.addEventListener("click", () => {
      upcomingTab.classList.add("border-orange-500", "text-orange-500");
      upcomingTab.classList.remove("border-transparent", "text-gray-500");
      pastTab.classList.add("border-transparent", "text-gray-500");
      pastTab.classList.remove("border-orange-500", "text-orange-500");
      upcomingContent.classList.remove("hidden");
      pastContent.classList.add("hidden");
    });

    pastTab.addEventListener("click", () => {
      pastTab.classList.add("border-orange-500", "text-orange-500");
      pastTab.classList.remove("border-transparent", "text-gray-500");
      upcomingTab.classList.add("border-transparent", "text-gray-500");
      upcomingTab.classList.remove("border-orange-500", "text-orange-500");
      pastContent.classList.remove("hidden");
      upcomingContent.classList.add("hidden");
    });

    document.querySelectorAll(".trip-options-btn").forEach((button) => {
      button.addEventListener("click", (e) => {
        e.stopPropagation();
        const menu = button.nextElementSibling;
        menu.classList.toggle("hidden");
      });
    });

    document
      .getElementById("trips-upcoming-content")
      .addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-trip-link")) {
          e.preventDefault();
          const tripItem = e.target.closest(".trip-item");
          if (tripItem) {
            tripItem.remove();
            const tripsContainer = document.getElementById(
              "trips-upcoming-content"
            );
            if (tripsContainer.children.length === 0) {
              tripsContainer.innerHTML =
                '<p class="text-center text-gray-500 py-10">You have no upcoming trips.</p>';
            }
          }
        }
      });

    window.addEventListener("click", (e) => {
      if (!e.target.closest(".trip-options-btn")) {
        document.querySelectorAll(".trip-options-menu").forEach((menu) => {
          menu.classList.add("hidden");
        });
      }
      if (
        popups.activePopup &&
        !e.target.closest(".popup-trigger") &&
        !e.target.closest(`#${popups.activePopup}-popup`)
      ) {
        popups.hide();
      }
      if (
        shopTravelMenu &&
        !e.target.closest("#shop-travel-button") &&
        !e.target.closest("#shop-travel-menu")
      ) {
        shopTravelMenu.classList.add("hidden");
        const shopTravelIcon = shopTravelButton.querySelector("svg");
        if (shopTravelIcon) shopTravelIcon.style.transform = "rotate(0deg)";
      }
    });
  }

  initialize();
});
