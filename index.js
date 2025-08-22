// Get references to cart list and total price display
const cartList = document.getElementById('cart-list');
const totalPriceElement = document.getElementById('total-price');

// Initialize total price
let totalPrice = 0;

// Handle all "Add to Cart" buttons
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const productName = button.getAttribute('data-product');
    const productPriceText = button.getAttribute('data-price');
    const productPrice = parseFloat(productPriceText.replace('$', ''));

    // Add item to cart list
    const listItem = document.createElement('li');
    listItem.classList.add('dropdown-item');
    listItem.textContent = `${productName} - ${productPriceText}`;
    cartList.appendChild(listItem);

    // Update total price
    totalPrice += productPrice;
    totalPriceElement.textContent = `Total: $${totalPrice.toFixed(2)}`;
  });
});

