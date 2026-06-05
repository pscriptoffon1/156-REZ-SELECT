// База данных в памяти (просто массивы)
let clients = [];
let projects = [];
let tasks = [];
let invoices = [];

// Функция для добавления КЛИЕНТА
function addClient() {
    const nameInput = document.getElementById('0'); // Поле ввода имени
    const statusSelect = document.getElementById('sel0'); // Статус
    const name = nameInput.value.trim();
    
    if (name === "") {
        alert("Введите имя клиента!");
        return;
    }

    // 1. Добавляем в список на странице
    const list = document.getElementById('res0');
    const li = document.createElement('li');
    li.textContent = `${name} (${statusSelect.value})`;
    list.appendChild(li);

    // 2. Добавляем имя во все остальные селекты (Проекты, Задачи и т.д.)
    const otherSelects = ['sel1', 'sel2', 'sel4'];
    otherSelects.forEach(selectId => {
        const select = document.getElementById(selectId);
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
    });

    // Очищаем поле и закрываем модалку (опционально)
    nameInput.value = "";
}

// Универсальная функция для добавления остальных данных (Проекты, Задачи, Счета)
function addItem(inputId, selectId, resId) {
    const textInput = document.getElementById(inputId);
    const clientSelect = document.getElementById(selectId);
    const resultList = document.getElementById(resId);

    const text = textInput.value.trim();
    const client = clientSelect.value;

    if (text === "") {
        alert("Заполните поле!");
        return;
    }

    const li = document.createElement('li');
    li.textContent = `${text} — [Клиент: ${client || 'не выбран'}]`;
    resultList.appendChild(li);

    textInput.value = "";
}