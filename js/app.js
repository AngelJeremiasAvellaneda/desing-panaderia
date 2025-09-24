// ================================
// CARRITO DE COMPRAS con LocalStorage + Cantidades
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const sideCart = document.getElementById("side-cart");
  const btnCart = document.getElementById("btn-cart");
  const closeCartBtn = document.getElementById("close-cart");
  const cartCount = document.getElementById("cart-count");
  const cartItemsContainer = document.querySelector(".side-cart-items");
  const vaciarCartBtn = document.getElementById("vaciar-cart");

  // Recuperar carrito desde localStorage o iniciar vacío
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Guardar carrito en localStorage
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // Renderizar carrito
  function renderCart() {
    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = "";

      if (cart.length === 0) {
        cartItemsContainer.innerHTML =
          `<p class="text-center text-muted">Tu carrito está vacío</p>`;
      }

      cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
          <div class="d-flex justify-content-between align-items-center gap-2">
            <img src="${item.img || 'image/panFrances.jpg'}" alt="${item.name}" class="cart-item-img">
            <div class="flex-grow-1 ms-2">
              <p class="mb-1 fw-bold">${item.name}</p>
              <p class="mb-1">S/. ${item.price}</p>
            </div>
            <div class="d-flex flex-column align-items-center gap-1">
              <div class="d-flex align-items-center gap-1">
                <button class="btn-qty btn-restar" data-index="${index}">-</button>
                <span class="qty">${item.qty}</span>
                <button class="btn-qty btn-sumar" data-index="${index}">+</button>
              </div>
              <button class="btn-remove mt-1" data-index="${index}">
                <i class="bx bx-trash"></i>
              </button>
            </div>
          </div>
        `;
        cartItemsContainer.appendChild(div);
      });

      // Actualizar contador en el header (total de unidades)
      if (cartCount) {
        cartCount.textContent = cart.reduce((acc, item) => acc + item.qty, 0);
      }

      // Botones eliminar
      document.querySelectorAll(".btn-remove").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const index = e.target.closest("button").dataset.index;
          cart.splice(index, 1);
          saveCart();
          renderCart();
        });
      });

      // Botones sumar
      document.querySelectorAll(".btn-sumar").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const index = e.target.dataset.index;
          cart[index].qty++;
          saveCart();
          renderCart();
        });
      });

      // Botones restar
      document.querySelectorAll(".btn-restar").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const index = e.target.dataset.index;
          if (cart[index].qty > 1) {
            cart[index].qty--;
          } else {
            cart.splice(index, 1);
          }
          saveCart();
          renderCart();
        });
      });
    }
  }

  // Agregar producto al carrito
  function addToCart(product) {
    const existing = cart.find((p) => p.name === product.name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart();
    renderCart();
  }

  // Abrir carrito
  if (btnCart && sideCart) {
    btnCart.addEventListener("click", () => {
      sideCart.classList.add("open");
      renderCart();
    });
  }

  // Cerrar carrito
  if (closeCartBtn && sideCart) {
    closeCartBtn.addEventListener("click", () => {
      sideCart.classList.remove("open");
    });
  }

  // Vaciar carrito
  if (vaciarCartBtn) {
    vaciarCartBtn.addEventListener("click", () => {
      cart = [];
      saveCart();
      renderCart();
    });
  }

  // Detectar botones "Agregar al carrito"
  document.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = {
        name: btn.dataset.name,
        price: btn.dataset.price,
        img: btn.closest(".producto-item").querySelector("img").src
      };

      addToCart(product);
    });
  });

  // Render inicial
  renderCart();
});
