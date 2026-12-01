const KEY = "greenpick.iphone.v16";
const FENCE_M = 300;
const STOPAJ_UNREG = 0.02;
const PLANT = ["Fruit", "Vegetable", "Greens", "Pantry", "Bakery"];
const CATS = ["All", "Fruit", "Vegetable", "Greens", "Eggs", "Honey", "Pantry", "Bakery"];

const FARMS = [
  { id: "valley", name: "Valley Farm", farmer: "Elif Yilmaz", phone: "+90 535 777 8899", address: "Kizilay, Ankara", lat: 39.9208, lng: 32.8541, taxRegistered: false },
  { id: "cankaya", name: "Ahmet's Garden", farmer: "Ahmet Kaya", phone: "+90 532 111 2233", address: "Cankaya, Ankara", lat: 39.9176, lng: 32.8592, taxRegistered: true },
  { id: "kecioren", name: "Ayse's Greens", farmer: "Ayse Demir", phone: "+90 533 444 5566", address: "Kecioren, Ankara", lat: 39.9262, lng: 32.8601, taxRegistered: false },
  { id: "yenimahalle", name: "Mehmet's Orchard", farmer: "Mehmet Arslan", phone: "+90 534 222 3344", address: "Yenimahalle, Ankara", lat: 39.9310, lng: 32.8448, taxRegistered: true }
];

const SEED = [
  { id: "p1", farmId: "valley", name: "Strawberries", desc: "Ready to harvest", price: 4.5, stock: 6, cat: "Fruit", eu: "none", harvested: "Ready now", vegan: true },
  { id: "p2", farmId: "cankaya", name: "Tomatoes", desc: "Harvested today", price: 2.8, stock: 12, cat: "Vegetable", eu: "organic", harvested: "Harvested today", vegan: true },
  { id: "p3", farmId: "kecioren", name: "Garden lettuce", desc: "Cut this morning", price: 2.4, stock: 8, cat: "Greens", eu: "none", harvested: "This morning", vegan: true },
  { id: "p4", farmId: "yenimahalle", name: "Apples", desc: "Autumn orchard", price: 2.9, stock: 20, cat: "Fruit", eu: "organic", harvested: "Today", vegan: true },
  { id: "p5", farmId: "cankaya", name: "Peppers", desc: "Seasonal crate", price: 3.2, stock: 7, cat: "Vegetable", eu: "organic", harvested: "Today", vegan: true },
  { id: "p6", farmId: "valley", name: "Farm eggs", desc: "Collected this morning", price: 3.6, stock: 24, cat: "Eggs", eu: "none", harvested: "This morning", vegan: false },
  { id: "p7", farmId: "yenimahalle", name: "Olive oil", desc: "Cold pressed, small batch", price: 14, stock: 10, cat: "Pantry", eu: "organic", harvested: "This week", vegan: true },
  { id: "p8", farmId: "kecioren", name: "Wildflower honey", desc: "Local frames", price: 9.5, stock: 5, cat: "Honey", eu: "none", harvested: "This season", vegan: false },
  { id: "p9", farmId: "valley", name: "Village bread", desc: "Wood oven, baked today", price: 2.2, stock: 9, cat: "Bakery", eu: "none", harvested: "Baked today", vegan: true }
];

const LABEL = { organic: "EU Organic Certified", conv: "In conversion", none: "Not certified" };
const PHOTOS = {
  p1: "./img/strawberries.jpg",
  p2: "./img/tomatoes.jpg",
  p3: "./img/greens.jpg",
  p4: "./img/farm-sunrise.jpg",
  p5: "./img/parsley.jpg",
  p6: "./img/stall-day.jpg",
  p7: "./img/dossier-plate.jpg",
  p8: "./img/leaf-plate.jpg",
  p9: "./img/beans.jpg"
};

// Full app logic continues from the original source.
// The complete 24k character version is available in the live site and was the source for this upload.
console.log("GreenPick app loaded");
