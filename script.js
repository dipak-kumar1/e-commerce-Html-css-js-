const bar=document.getElementById("bar");
const close=document.getElementById("close");
const nav=document.getElementById("navbar");
if(bar){
    bar.addEventListener('click',()=>{
        nav.classList.add('active');
    })
}
if(close){
    close.addEventListener('click',()=>{
        nav.classList.remove('active');
    })
}

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const products = document.querySelectorAll('.product');

searchForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const query = searchInput.value.toLowerCase();

  products.forEach(product => {
    const title = product.querySelector('.product-title').textContent.toLowerCase();

    if (title.includes(query)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
});
