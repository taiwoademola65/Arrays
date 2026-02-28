let studentNames = ['Tayo', 'Seyi', 'Favour', 'Joshua', 'Hannah', 'Abigeal', 'Glory', 'Tosin', 'Samson', 'Jude', 'Jacob']
// console.log(studentNames); 
// console.log(studentNames[3]); 
// console.log(studentNames.length);
// console.log(studentNames[studentNames.length -1]);
const showStudents = document.getElementById('display_student')
const showStudentlist = document.getElementById('list')
// showStudents.innerHTML = studentNames 

// iterator
for (let i = 0; i < studentNames.length; i++) {
  // console.log(studentNames[i]);
  if (i < 6) {
    // showStudentlist.innerHTML += `<li>${studentNames[i]}</li>`
  }
  // if(i !=2 && i!=6){
  //     // showStudentlist.innerHTML += `<li>${studentNames[i]}</li>`
  // }
  // if(studentNames[i] != 'Tayo' && studentNames[i] != 'Samson'){
  //   showStudentlist.innerHTML += `<li>${studentNames[i]}</li>`
  // }
  // if(studentNames[i] != studentNames[studentNames.length -1]){
  //   showStudentlist.innerHTML += `<li>${studentNames[i]}</li>`
  // }
  // showStudents.innerHTML += `<p>${studentNames[i]} </p>`
  // showStudentlist.innerHTML += `<li>${studentNames[i]}</li>`
}
// for(let i= studentNames.length -1; i >=0; i--){
// console.log(studentNames[i]);

// }
const showTable = document.getElementById('table')
// for(let i=0; i < studentNames.length; i++){
//   showTable.innerHTML += `<tr>
//     <td class="bg-success font-bold text-light">${i +1}</td>
//     <td class="bg-primary text-light">${studentNames[i]}</td>
//   </tr>`
// }


// Initial Table Function
function show() {
  for (let i = 0; i < studentNames.length; i++) {
    showTable.innerHTML += `<tr>
    <td class="bg-success font-bold text-light">${i + 1}</td>
    <td class="bg-primary text-light">${studentNames[i]}</td>
    <td onclick="deleteStudent(${i})"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none"><path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"/><path fill="red" d="M20 5a1 1 0 1 1 0 2h-1l-.003.071l-.933 13.071A2 2 0 0 1 16.069 22H7.93a2 2 0 0 1-1.995-1.858l-.933-13.07L5 7H4a1 1 0 0 1 0-2zm-6-3a1 1 0 1 1 0 2h-4a1 1 0 0 1 0-2z"/></g></svg></td>
  </tr>`
  }
}

show();



console.log(studentNames.length);

// ButtonFunction
function addStudent() {
  let userInput = document.getElementById('userInput').value
  // console.log(studentNames);
  // showTable.innerHTML += `<tr>
  //   <td class="bg-success font-bold text-light"></td>
  //   <td class="bg-primary text-light">${userInput}</td>
  // </tr>`
  //   for(let i=studentNames.length-1; i < studentNames.length; i++){
  //   showTable.innerHTML += `<tr>
  //     <td class="bg-success font-bold text-light">${i + 1}</td>
  //     <td class="bg-primary text-light">${studentNames[i]}</td>
  //   </tr>`
  // }

  if (studentNames.includes(userInput)) {
    alert("Name already exist")
  } else {
    studentNames.push(userInput)
    showTable.innerHTML = ''
    show();

  }

}
function deleteStudent(number) {
  // Splice method
  // console.log(number);
  // studentNames.splice(number, 1)
  // console.log(studentNames);
  // showTable.innerHTML = ''
  // show();

  // Slice Method
  studentNames = [...studentNames.slice(0, number), ...studentNames.slice(number + 1)]
  console.log(studentNames);
  

}

// Slice Method
let numbers = [1, 2, 3, 4, 5]
numbers = [...numbers.slice(0, 2), ...numbers.slice(3)]
console.log(numbers);





// console.log(studentNames); To show all the names that are stored in the studentNmaes
// console.log(studentNames[3]); To show only the name on number 3, However, indexing in array starts from 0
// console.log(studentNames.length); To show the aggregate numbers of all the names



function parameterizedFunction(values) {
  console.log(values);

}



function removeLastName() {
  studentNames.pop()
  // console.log(studentNames)
  showTable.innerHTML = ''
  show();
}



studentNames.splice(number, 1)
console.log(studentNames);
showTable.innerHTML = ''
show();