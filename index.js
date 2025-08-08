let myLeads = [];

const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("input-btn");
const ulEl = document.getElementById("ul-el");
const deleteBtn = document.getElementById("delete-btn");
const tabBtn = document.getElementById("tab-btn");

let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"));

if (leadsFromLocalStorage) {
  myLeads = leadsFromLocalStorage;
  console.log(myLeads);
  render(myLeads);
} else {
  ulEl.textContent =
    "no data to show, add something in input and click save input button";
}

deleteBtn.addEventListener("click", function () {
  localStorage.clear();
  myLeads = [];
  // console.log(myLeads);
  render(myLeads);

  if (myLeads.length <= 0 && leadsFromLocalStorage === null) {
    ulEl.textContent = "no data to show";
  }
});

inputBtn.addEventListener("click", function () {
  if (inputEl.value) {
    myLeads.push(inputEl.value);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    inputEl.value = "";
    render(myLeads);
  } else {
    ulEl.textContent = "type something in input box";
  }
});

function render(leads) {
  let listItems = "";
  for (let i = 0; i < leads.length; i++) {
    listItems += `<li> 
    <a target="_blank" href="${leads[i]}"> 
    ${leads[i]}
    </a> 
    </li>`;
  }
  ulEl.innerHTML = listItems;
}

// const tab = [
//   {
//     url: "https//:www.google.com",
//   },
// ];

tabBtn.addEventListener("click", function () {
  // console.log(tab[0].url);

  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    myLeads.push(tabs[0].url);
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
    render(myLeads);
  });
});

// create a array called tab which should store a object and that object should have a key named url with value "https//:www.google.com"

// get the save tab button from html and store in a variable tabBtn

// when tabBtn clicked run a function that gets the value of key named url from the object that is inside tab array

// then push that "https:www.google.com" object value from tab array to myLeads array

// after pushing to myLeads array store the myLeads array to local storage so that it gets the fresh array values

// function sum(a, b) {
//   return a + b;
// }

// // console.log(sum(8, 9));

// function print(message) {
//   console.log(` Hi ${message} Mike`);
// }

// // print("Good Morning");

// let userData = ["John", "Ben", "Ram", "Anita"];

// function looper(usersArr) {
//   // console.log(usersArr);
//   let dataVar = "";
//   for (let i = 0; i < usersArr.length; i++) {
//     dataVar += usersArr[i] + " ";
//   }
//   return dataVar;
// }

// // console.log(looper(userData));

// let userObj = {
//   name: "Mike",
//   age: "25",
//   job: "dev",
//   skill: "React",
// };

// function objPrint(obj) {
//   console.log(
//     `The employee name is ${obj.name} age is ${obj.age}, job is ${obj.job}. He is skilled in ${obj.skill}`
//   );
// }

// objPrint(userObj);
