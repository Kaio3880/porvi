let cart = [];

function addToCart(product, price) {
  cart.push({ product, price });
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');
  const whatsappLink = document.getElementById('whatsapp-link');

  cartItems.innerHTML = '';
  let total = 0;
  let message = 'Olá! Gostaria de finalizar a compra dos seguintes itens:%0A';

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.product} - R$ ${item.price.toFixed(2)}`;
    cartItems.appendChild(li);
    total += item.price;
    message += `- ${item.product} - R$ ${item.price.toFixed(2)}%0A`;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = total.toFixed(2);
  message += `%0ATotal: R$ ${total.toFixed(2)}`;

  whatsappLink.href = `https://wa.me/5500000000000?text=${message}`;
}
