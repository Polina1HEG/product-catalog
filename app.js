// Главный файл: получает элементы страницы и обрабатывает действия пользователя.
import { products } from "./data.js";
import { renderProducts, fillCategories, showCount } from "./ui.js";

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortSelect = document.querySelector("#sort");
const resetButton = document.querySelector("#reset");
const productsContainer = document.querySelector("#products");
const countElement = document.querySelector("#count");

// Заполняем список категорий на основе данных каталога.
fillCategories(categorySelect, products);

// Применяем поиск, фильтр и сортировку вместе.
function updateCatalog() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;
  const sortOrder = sortSelect.value;

  let result = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchText);
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesName && matchesCategory;
  });

  if (sortOrder === "asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    result.sort((a, b) => b.price - a.price);
  }

  renderProducts(productsContainer, result);
  showCount(countElement, result.length);
}

// Обновляем каталог при каждом изменении любого элемента управления.
searchInput.addEventListener("input", updateCatalog);
categorySelect.addEventListener("change", updateCatalog);
sortSelect.addEventListener("change", updateCatalog);

// Возвращаем все настройки к исходным значениям.
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "all";
  sortSelect.value = "default";
  updateCatalog();
});

// Первоначальное отображение каталога.
updateCatalog();
