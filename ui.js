// Функции, отвечающие за отображение каталога.
export function renderProducts(container, items) {
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = '<p class="empty-message">Товары не найдены</p>';
    return;
  }

  items.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `${product.price.toLocaleString("ru-RU")} ₽`;

    card.append(category, name, price);
    container.append(card);
  });
}

//Заполняет выпадающий список <select> категориями товаров.
export function fillCategories(select, items) {
  const categories = [...new Set(items.map((product) => product.category))];

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.append(option);
  });
}

//Показывает в указанном DOM-элементе количество найденных товаров.
export function showCount(element, count) {
  element.textContent = `Найдено: ${count}`;
}
