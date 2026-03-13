// =============================================
// CORN YOU FIND IT? — Vendor Data
// 2 vendors per barangay in Pasig City
// =============================================

const VENDORS = [
  // Barangay Malinao
  {
    id: 1,
    stall: "Jeru's KornBol",
    owner: "Jerusal Salem",
    age: 46,
    price: "P20-P50/cup",
    address: "Justice Ramon Jabson St., Brgy. Malinao, Pasig",
    barangay: "Malinao",
    hours: "11am - 4pm",
    photo: "vendor1.png",
    lat: 14.5774,
    lng: 121.0832
  },
  {
    id: 2,
    stall: "Mama Cora's Mais",
    owner: "Corazon Reyes",
    age: 52,
    price: "P25-P45/cup",
    address: "M.H. Del Pilar St., Brgy. Malinao, Pasig",
    barangay: "Malinao",
    hours: "9am - 5pm",
    photo: "images/vendor2.jpg",
    lat: 14.5783,
    lng: 121.0845
  },

  // Barangay Pinagbuhatan
  {
    id: 3,
    stall: "Kuya Ben's Cheese Corn",
    owner: "Benigno Cruz",
    age: 39,
    price: "P20-P40/cup",
    address: "Floodway Rd., Brgy. Pinagbuhatan, Pasig",
    barangay: "Pinagbuhatan",
    hours: "10am - 6pm",
    photo: "images/vendor3.jpg",
    lat: 14.5702,
    lng: 121.0968
  },
  {
    id: 4,
    stall: "Ate Luz Corn Stand",
    owner: "Luz Macaraeg",
    age: 44,
    price: "P15-P35/cup",
    address: "Bagong Ilog St., Brgy. Pinagbuhatan, Pasig",
    barangay: "Pinagbuhatan",
    hours: "8am - 3pm",
    photo: "images/vendor4.jpg",
    lat: 14.5715,
    lng: 121.0981
  },

  // Barangay Kapitolyo
  {
    id: 5,
    stall: "KornKing Pasig",
    owner: "Ronald Santos",
    age: 35,
    price: "P25-P55/cup",
    address: "United St., Brgy. Kapitolyo, Pasig",
    barangay: "Kapitolyo",
    hours: "12nn - 8pm",
    photo: "images/vendor5.jpg",
    lat: 14.5856,
    lng: 121.0622
  },
  {
    id: 6,
    stall: "Sweet Corn ni Aling Nena",
    owner: "Nena Villanueva",
    age: 61,
    price: "P20-P40/cup",
    address: "Shaw Blvd., Brgy. Kapitolyo, Pasig",
    barangay: "Kapitolyo",
    hours: "7am - 2pm",
    photo: "images/vendor6.jpg",
    lat: 14.5864,
    lng: 121.0635
  },

  // Barangay Ugong
  {
    id: 7,
    stall: "Corn Express Ugong",
    owner: "Mario dela Cruz",
    age: 48,
    price: "P20-P50/cup",
    address: "Ortigas Ave. Ext., Brgy. Ugong, Pasig",
    barangay: "Ugong",
    hours: "9am - 7pm",
    photo: "images/vendor7.jpg",
    lat: 14.5748,
    lng: 121.0577
  },
  {
    id: 8,
    stall: "Cheezy Mais Stall",
    owner: "Glenda Flores",
    age: 42,
    price: "P20-P45/cup",
    address: "C. Raymundo Ave., Brgy. Ugong, Pasig",
    barangay: "Ugong",
    hours: "10am - 5pm",
    photo: "images/vendor8.jpg",
    lat: 14.5761,
    lng: 121.0590
  },

  // Barangay Manggahan
  {
    id: 9,
    stall: "Mais ni Mang Tony",
    owner: "Antonio Bautista",
    age: 55,
    price: "P15-P40/cup",
    address: "Imelda Ave., Brgy. Manggahan, Pasig",
    barangay: "Manggahan",
    hours: "8am - 4pm",
    photo: "images/vendor9.jpg",
    lat: 14.5921,
    lng: 121.0893
  },
  {
    id: 10,
    stall: "Golden Corn Pasig",
    owner: "Sheila Gomez",
    age: 37,
    price: "P30-P60/cup",
    address: "P. Oliveros St., Brgy. Manggahan, Pasig",
    barangay: "Manggahan",
    hours: "11am - 7pm",
    photo: "images/vendor10.jpg",
    lat: 14.5934,
    lng: 121.0907
  },

  // Barangay Santolan
  {
    id: 11,
    stall: "Lola Caring's Mais",
    owner: "Caridad Medina",
    age: 68,
    price: "P15-P35/cup",
    address: "Santolan Rd., Brgy. Santolan, Pasig",
    barangay: "Santolan",
    hours: "7am - 1pm",
    photo: "images/vendor11.jpg",
    lat: 14.6012,
    lng: 121.0743
  },
  {
    id: 12,
    stall: "Corn Fiesta Santolan",
    owner: "Eduardo Tan",
    age: 43,
    price: "P25-P50/cup",
    address: "Marcos Highway, Brgy. Santolan, Pasig",
    barangay: "Santolan",
    hours: "10am - 6pm",
    photo: "images/vendor12.jpg",
    lat: 14.6025,
    lng: 121.0757
  },

  // Barangay Rosario
  {
    id: 13,
    stall: "Rosario Corn Hub",
    owner: "Maricel Aquino",
    age: 33,
    price: "P20-P45/cup",
    address: "P. Burgos St., Brgy. Rosario, Pasig",
    barangay: "Rosario",
    hours: "9am - 6pm",
    photo: "images/vendor13.jpg",
    lat: 14.5801,
    lng: 121.0702
  },
  {
    id: 14,
    stall: "Mais Overload Rosario",
    owner: "Felix Ramos",
    age: 50,
    price: "P20-P50/cup",
    address: "Caruncho Ave., Brgy. Rosario, Pasig",
    barangay: "Rosario",
    hours: "11am - 8pm",
    photo: "images/vendor14.jpg",
    lat: 14.5813,
    lng: 121.0716
  },

  // Barangay San Joaquin
  {
    id: 15,
    stall: "Aling Mely's Corn",
    owner: "Amelia Ponce",
    age: 57,
    price: "P15-P40/cup",
    address: "San Joaquin St., Brgy. San Joaquin, Pasig",
    barangay: "San Joaquin",
    hours: "8am - 3pm",
    photo: "images/vendor15.jpg",
    lat: 14.5543,
    lng: 121.0648
  },
  {
    id: 16,
    stall: "Cheesy Corn Corner",
    owner: "Dennis Ocampo",
    age: 29,
    price: "P25-P55/cup",
    address: "M. Concepcion Ave., Brgy. San Joaquin, Pasig",
    barangay: "San Joaquin",
    hours: "12nn - 9pm",
    photo: "images/vendor16.jpg",
    lat: 14.5558,
    lng: 121.0661
  }
];
