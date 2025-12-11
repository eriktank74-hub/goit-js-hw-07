 const categories = document.querySelector('#categories');
 const categoriesLi = categories.querySelectorAll('li.item')

console.log(`Number of categories: ${categoriesLi.length}`)

categoriesLi.forEach(li => {
    const h2 = li.querySelector('h2');
    const innerList = li.querySelectorAll('li');
    console.log(`Category: ${h2.innerText}`)
    console.log(`Elements: ${innerList.length}`)

});

