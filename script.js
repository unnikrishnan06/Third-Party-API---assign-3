// Random User API  
// API docs: https://randomuser.me/documentation

// button + gender filter
const btn = document.getElementById("btn");
const gender = document.getElementById("gender");
const status = document.getElementById("status");

// main user card elements
const card = document.getElementById("card");
const photo = document.getElementById("photo");
const nameEl = document.getElementById("name");
const ageEl = document.getElementById("age");
const placeEl = document.getElementById("place");
const emailEl = document.getElementById("email");
const unameEl = document.getElementById("uname");
const phoneEl = document.getElementById("phone");

// history section
const historyBox = document.getElementById("history");
const historyList = document.getElementById("historyList");

// last users storage
let historyArr = [];
const MAX_HISTORY = 5