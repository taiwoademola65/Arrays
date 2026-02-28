console.log('i am working');
console.log('i am working');
console.log('i am working');

// setTimeout(() => {
//   console.log('Working....Timer');

// }, 4000);

// setInterval(() => {
//     console.log('Working....interval');
// }, 5000);

const today = new Date
// console.log(today);
// console.log(today.getDate());

// clock: hour  minutes and seconds 

const hour = today.getHours()
const minutes = today.getMinutes()
const seconds = today.getSeconds()

// console.log(`${hour} : ${minutes} : ${seconds} AM`);
// time.innerHTML = `${hour} : ${minutes} : ${seconds} AM`
// Another way to get the time directly from your system instead of calling it one after the other is 
time.innerHTML = today.toLocaleTimeString()


function clock() {
  const today = new Date
  const hour = today.getHours()
  const minutes = today.getMinutes()
  const seconds = today.getSeconds()

  // console.log(`${hour} : ${minutes} : ${seconds} AM`);
  // time.innerHTML = `${hour} : ${minutes} : ${seconds} AM`
  time.innerHTML = today.toLocaleTimeString()


}

setInterval(() => {
  clock();
}, 1000);

