// Quotation data model — extracted from Mahalaxmi.xlsx
// Rates are in INR. `null` means "on request / not quoted".

const company = {
  name: "MAHALAXMI DAIRY FARM",
  fssai: "21525036001638",
  gstn: "27AQNPM8213A1ZY",
  email: "mahalaxmidairy.farm@gmail.com",
  phones: ["9960268126", "9823269736", "9158561243"],
  address:
    "Shop No. 4, Runwal Sinclear, Right Bhusari Colony, Opp. Kothrud PMT Depot, Kothrud, Pune 410038",
};

const categories = [
  {
    name: "DAIRY",
    items: [
      { sr: 1, item: "Malai Panner", unit: "kg", mrp: 400, finalRate: 330, brand: "Mahalaxmi" },
      { sr: 2, item: "Malai Mawa", unit: "kg", mrp: 360, finalRate: 310, brand: "Mahalaxmi" },
      { sr: 3, item: "Green Peas", unit: "kg", mrp: 130, finalRate: 60, brand: "Mahalaxmi" },
      { sr: 4, item: "Sweet Corn", unit: "kg", mrp: 80, finalRate: 55, brand: "Mahalaxmi" },
      { sr: 5, item: "Curd Pouch", unit: "kg", mrp: 90, finalRate: 75, brand: "Sonai" },
      { sr: 6, item: "Curd Varna", unit: "2 kg tin", mrp: null, finalRate: 170, brand: "Sonai" },
      { sr: 7, item: "Nutrilite Butter", unit: "500 gm", mrp: 140, finalRate: 100, brand: "Nutrilite" },
      { sr: 8, item: "Butter", unit: "500 gm", mrp: 325, finalRate: 310, brand: "Amul" },
      { sr: 9, item: "Butter Plate", unit: "kg", mrp: 660, finalRate: 630, brand: "Amul" },
      { sr: 10, item: "Process Cheese", unit: "kg", mrp: 565, finalRate: 540, brand: "Amul" },
      { sr: 11, item: "Process Cheese", unit: "kg", mrp: null, finalRate: null, brand: "Sonai" },
      { sr: 12, item: "Mozzarella Cheese", unit: "kg", mrp: 550, finalRate: 515, brand: "Amul" },
      { sr: 13, item: "Mozzarella Cheese", unit: "kg", mrp: null, finalRate: 440, brand: "Sonai" },
      { sr: 14, item: "Fresh Cream", unit: "ltr", mrp: 250, finalRate: 245, brand: "Amul" },
      { sr: 15, item: "Fresh Cream", unit: "ltr", mrp: null, finalRate: null, brand: "Madhusudan" },
      { sr: 16, item: "Ghee", unit: "ltr", mrp: null, finalRate: 680, brand: "Sonai" },
    ],
  },
  {
    name: "VEEBA",
    items: [
      { sr: 17, item: "White Cheese Dressing", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 18, item: "Pizza Pasta Herby Tomato", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 19, item: "Tandoori Mayo", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 20, item: "Chipotle", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 21, item: "Makhni Gravy", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 22, item: "Honey Mustard", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 23, item: "Cheesy Jalapeño", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 24, item: "Gouda Dressing", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 25, item: "Thousand Island", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 26, item: "Mexican Dressing Mayo", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 27, item: "Schezwan Dip", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
      { sr: 28, item: "Chili Garlic Spread", unit: "kg", mrp: null, finalRate: null, brand: "Veeba" },
    ],
  },
];

function getQuotation() {
  return { company, categories, updatedAt: new Date().toISOString() };
}

module.exports = { company, categories, getQuotation };
