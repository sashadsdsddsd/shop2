
/* Отримуємо кошик */
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        return [];
    }
}

/* Зберігаємо кошик */
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

/* Оновлюємо кількість товарів */
function updateCount() {
    let cart = getCart();
    let count = document.getElementById("cart-count");

    if (count) {
        count.textContent = cart.length;
    }
}

/* Додаємо товар */
function addToCart(name, price) {
    let cart = getCart();

    cart.push({
        name: name,
        price: price
    });

    saveCart(cart);
    updateCount();

    alert("Товар успішно додано до кошика!");
}

/* Показуємо кошик */
function showCart() {
    let cart = getCart();

    let items = document.getElementById("cart-items");
    let total = document.getElementById("total");

    if (!items || !total) return;

    items.innerHTML = "";

    let sum = 0;

    if (cart.length === 0) {
        items.innerHTML = `
            <div class="empty-cart">
                <h3>🛒 Твій кошик поки порожній</h3>
                <p>Перейди до каталогу та обери прикраси!</p>
                <a href="catolog.html" class="button">Перейти до каталогу</a>
            </div>
        `;
    }

    cart.forEach(function(product, index) {
        sum += product.price;

        items.innerHTML += `
            <div class="cart-item">
                <span>
                    <strong>${product.name}</strong><br>
                    ${product.price.toLocaleString("uk-UA")} грн
                </span>

                <button onclick="removeItem(${index})">
                    Видалити
                </button>
            </div>
        `;
    });

    total.textContent = "Разом: " + sum.toLocaleString("uk-UA") + " грн";

    updateCount();
}

/* Видаляємо товар */
function removeItem(index) {
    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    showCart();
}

/* Очищаємо кошик */
function clearCart() {
    localStorage.removeItem("cart");
    showCart();
}

/* Оформлюємо замовлення */
let orderForm = document.getElementById("order-form");

if (orderForm) {
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let cart = getCart();

        if (cart.length === 0) {
            alert("Спочатку додай товари до кошика!");
            return;
        }

        let name = document.getElementById("customer-name").value;
        let phone = document.getElementById("customer-phone").value;
        let city = document.getElementById("customer-city").value;
        let address = document.getElementById("customer-address").value;

        let sum = 0;

        cart.forEach(function(product) {
            sum += product.price;
        });

        // Створюємо замовлення
        let order = {
            number: Date.now(),
            name: name,
            phone: phone,
            city: city,
            address: address,
            products: cart,
            total: sum,
            date: new Date().toLocaleString("uk-UA")
        };

        // Зберігаємо замовлення
        let orders = JSON.parse(localStorage.getItem("orders")) || [];
        orders.push(order);

        localStorage.setItem("orders", JSON.stringify(orders));

        // Очищаємо кошик
        localStorage.removeItem("cart");

        // Показуємо результат
        document.getElementById("order-result").innerHTML = `
            <h2>🎉 Замовлення оформлено!</h2>
            <p>Дякуємо, ${name}!</p>
            <p>Номер замовлення: ${order.number}</p>
            <p>Телефон: ${phone}</p>
            <p>Місто: ${city}</p>
            <p>Адреса: ${address}</p>
            <p>Сума: ${sum.toLocaleString("uk-UA")} грн</p>
        `;

        orderForm.style.display = "none";

        showCart();
    });
}

/* Запускаємо оновлення */
showCart();
updateCount();
