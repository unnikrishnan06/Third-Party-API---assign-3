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
// get one user from the API
async function getUser() {
  let url = "https://randomuser.me/api/";

  // add gender filter if selected
  if (gender.value !== "") {
    url += `?gender=${gender.value}`;
  }

  try {
    setStatus("Loading...");
    setButton(true);

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("network error");
    }

    const data = await res.json();
    const user = data.results[0];

    showUser(user);
    addHistory(user);
    setStatus("");

  } catch (err) {
    console.log(err);
    setStatus("Error loading user. Please try again.", true);

  } finally {
    setButton(false);
  }
}
// show main user info
function showUser(u) {
  const fullName = `${u.name.title} ${u.name.first} ${u.name.last}`;
  const loc = `${u.location.city}, ${u.location.country}`;

  photo.src = u.picture.large;
  photo.alt = fullName;
  nameEl.textContent = fullName;
  ageEl.textContent = u.dob.age;
  placeEl.textContent = loc;
  emailEl.textContent = u.email;
  unameEl.textContent = u.login.username;
  phoneEl.textContent = u.phone;

  card.classList.remove("hidden");
}
// add to history list
function addHistory(u) {
  const fullName = `${u.name.first} ${u.name.last}`;
  const country = u.location.country;
  const line = `${fullName} (${country})`;

  historyArr.unshift(line); // add to front

  if (historyArr.length > MAX_HISTORY) {
    historyArr.pop();
  }

  showHistory();
}

// render history
function showHistory() {
  historyList.innerHTML = "";

  historyArr.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${item}`;
    historyList.appendChild(li);
  });

  if (historyArr.length > 0) {
    historyBox.classList.remove("hidden");
  }
}

// set status text
function setStatus(msg, isError = false) {
  status.textContent = msg;
  status.classList.toggle("error", isError);
}

// set button loading state
function setButton(isLoading) {
  if (isLoading) {
    btn.disabled = true;
    btn.textContent = "Loading...";
  } else {
    btn.disabled = false;
    btn.textContent = "Get New User";
  }
}
// click event
btn.addEventListener("click", getUser);

// load user when page opens
window.addEventListener("DOMContentLoaded", getUser);
