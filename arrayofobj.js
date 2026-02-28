// const products = [
//   {id: 1, name: 'T-shirt', price: 4000, description: 'The best T-shirt ever'},
//   {id: 2, name: 'Oraimo Powerbank', price: 3500, description: 'The best powerbank'},
//   {id: 3, name: 'Samsung S21', price: 40000, description: 'Nothing but the best'},
//   {id: 4, name: 'Phone Charger', price: 40000, description: 'Nothing but the best'},
//   {id: 5, name: 'Earpiece', price: 5000, description: 'Nothing but the best'},
// ]

const products = JSON.parse(localStorage.getItem('products'))
// console.log(products[0].name);

function displayProducts() {
  const productsDiv = document.getElementById('productsDiv')
  for (let i = 0; i < products.length; i++) {
    productsDiv.innerHTML += `<div class="card p-1 col-md-3">
    <div class="d-flex justify-content-between">
    <p class="fw-medium fs-5">${products[i].name}</p>
    <svg onclick="editProduct(${i})" style="cursor:pointer" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#0a0aeb" d="M21 12a1 1 0 0 0-1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6a1 1 0 0 0 0-2H5a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-6a1 1 0 0 0-1-1m-15 .76V17a1 1 0 0 0 1 1h4.24a1 1 0 0 0 .71-.29l6.92-6.93L21.71 8a1 1 0 0 0 0-1.42l-4.24-4.29a1 1 0 0 0-1.42 0l-2.82 2.83l-6.94 6.93a1 1 0 0 0-.29.71m10.76-8.35l2.83 2.83l-1.42 1.42l-2.83-2.83ZM8 13.17l5.93-5.93l2.83 2.83L10.83 16H8Z"/></svg>
    </div>
    
    <span class="text-sm text-secondary-subtle d-block">${products[i].description}</span>
    <span class="text-sm fw-medium d-block">${products[i].price}</span>
    <button class="btn btn-dark">Add to cart</button>
    </div>`
  }
}


displayProducts();


function addProduct() {
  const product_name = productName.value;
  const product_price = price.value;
  const product_description = description.value;
  console.log(product_name, product_description, product_price);

  const id = products[products.length - 1].id + 1;

  const item = { id: id, name: product_name, price: product_price, description: product_description }

  console.log(item);
  products.push(item)
  localStorage.setItem('products', JSON.stringify(products))
  console.log(products);

  productsDiv.innerHTML = ''
  displayProducts();

  const check = products.some((item) => item.name === product_name)
  console.log(check);

}

const searchProduct = (e) => {
  console.log(e.target.value);

  const searchInput = e.target.value
  // find method
  // const searchResult = products.find((things) => things.name.toLowerCase() === searchInput.toLowerCase())
  // console.log(searchResult);


  // filter Method
  // const searchResult = products.filter((things) => things.name.toLowerCase() === searchInput.toLowerCase())
  //   console.log(searchResult);

  const searchResult = products.filter((things) => things.name.toLowerCase().includes(searchInput.toLowerCase()))
  console.log(searchResult);

  const showFilter = document.getElementById('showFilter')
  showFilter.innerHTML = `<p>${JSON.stringify(searchResult)}</p>`
}

const editProduct = (i) => {
  console.log(i);
  
}