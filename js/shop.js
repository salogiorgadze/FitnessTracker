let allProducts = []
const cart = []

async function fetchProducts() {
    const response = await fetch('https://dummyjson.com/products/category/sports-accessories')
    const data = await response.json()
    allProducts = data.products
    renderProducts(allProducts)
}

function renderProducts(products) {
    const container = document.getElementById('products')
    container.innerHTML = ''

    products.forEach(p => {
        const div = document.createElement('div')
        div.innerHTML = `
            <img src="${p.thumbnail}" width="300">
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <h4><strong><i>$${p.price}</i></strong></h4>
            <button class='btn' data-id="${p.id}">Buy</button>
        `
        container.appendChild(div)
    })
}
fetchProducts()
document.getElementById('products').addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        const productId = Number(e.target.dataset.id)

        const product = allProducts.find(p => p.id === productId)

        cart.push(product)

        renderCart()
    }
})
function renderCart() {
    const cartEl = document.getElementById('cart')
    cartEl.innerHTML = ''

    cart.forEach((item, index) => {
    const li = document.createElement('li')
    li.innerHTML = `
        ${item.title} - $${item.price}
        <button class="delete-btn" data-index="${index}">X</button>
    `
    cartEl.appendChild(li)
})


    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const totalLi = document.createElement('li');
    totalLi.style.fontWeight = 'bold';
    totalLi.style.marginTop = '30px';
    totalLi.style.color = 'black'
    totalLi.style.backgroundColor = '#678c2e'
    totalLi.textContent = `Total: $${total}`;
    cartEl.appendChild(totalLi);
}
document.getElementById('cart').addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const index = Number(e.target.dataset.index)

        cart.splice(index, 1)

        renderCart()
    }
})
const toastMessage = document.createElement('div')
toastMessage.id = 'toast';
toastMessage.style.position = 'fixed';
toastMessage.style.bottom = '20px';
toastMessage.style.left = '50%';
toastMessage.style.transform = 'translateX(-50%)';
toastMessage.style.backgroundColor = '#678c2e';
toastMessage.style.color = '#000000ff';
toastMessage.style.padding = '12px 20px';
toastMessage.style.borderRadius = '8px';
toastMessage.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
toastMessage.style.opacity = '0';
toastMessage.style.transition = 'opacity 0.4s ease';
toastMessage.style.zIndex = '1000';

document.body.appendChild(toastMessage);

function showToast(message) {
    toastMessage.textContent = message;
    toastMessage.style.opacity = '1';
    setTimeout(() => {
        toastMessage.style.opacity = '0';
    }, 2500);
}

document.getElementById('purchaseBtn').addEventListener('click', () => {
    if(cart.length === 0){
        showToast('Your cart is empty!');
        return;
    }
    showToast("We'll contact you!");
    cart.length = 0;
    renderCart();
});