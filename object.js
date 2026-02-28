// Array - []
// Objects - {}, Objects are group of related items

let student = ['Joshua', 'Joseph', 'Glory', 'Janet', 'Jacob']

let student_details = {
  name: 'Taiwo',
  age: 23,
  department: 'SE',
  courses: ['JavaScript', 'VCS', 'Tailwind']
}


console.log(student_details);
// console.log(student_details.courses[0]);
// console.log(student_details.name);
// console.log(student_details.age);
// student_details.age += 5
// console.log(student_details);
// student_details.name += 'Ademola'
// console.log(student_details);
// student_details.courses [2] = 'Bootstrap'
// console.log(student_details);

// spread operator
student_details = {...student_details, 
  name:'Kenny', 
  age: student_details.age + 5, 
  course: ['JavaScript', 'VCS', 'Bootstrap']
};

  const student_table = document.getElementById('student-table')
  student_table.innerHTML += `<tr>
  <td>${student_details.name}</td>
  <td>${student_details.age}</td>
  <td>${student_details.department}</td>
  <td>${student_details.courses}</td>
  </tr>`
console.log(student_details);







