// Навигация между страницами
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId + '-page');
    if (target) target.classList.add('active');
    window.scrollTo(0, 0);
}

// Прокрутка к разделу устройств на главной
function scrollToDevices() {
    showPage('home');
    setTimeout(() => {
        const section = document.getElementById('devices-section');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
    }, 50);
}

// Карусель на главной
function scrollCarousel(direction) {
    const container = document.querySelector('.devices-carousel');
    container.scrollBy({ left: direction * 220, behavior: 'smooth' });
}

// Конфигуратор: выбор компонента
const components = {
    'Процессор': ['Intel Core i5-12400F', 'AMD Ryzen 5 5600X', 'Intel Core i7-12700K'],
    'Материнская плата': ['ASUS TUF B660M', 'MSI MAG B550', 'Gigabyte Z690'],
    'Оперативная память': ['Kingston Fury 16GB', 'Corsair Vengeance 32GB', 'G.Skill Trident Z'],
    'Видеокарта': ['RTX 3060 12GB', 'RX 6600 XT', 'RTX 4070']
};

function selectComponent(el) {
    document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
    const name = el.textContent;
    document.getElementById('component-title').textContent = `Выберите ${name.toLowerCase()}`;
    const list = document.getElementById('component-list');
    list.innerHTML = '';
    (components[name] || ['Товар 1', 'Товар 2', 'Товар 3']).forEach(item => {
        list.innerHTML += `
            <div class="comp-card">
                <h3>${item}</h3>
                <button class="btn" style="margin-top:10px;width:100%">Добавить</button>
            </div>`;
    });
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация конфигуратора
    const firstSidebar = document.querySelector('.sidebar-item');
    if (firstSidebar) selectComponent(firstSidebar);

    // Админ панель: чекбоксы и кнопки
    const selectAll = document.getElementById('select-all');
    const itemCbs = document.querySelectorAll('.item-cb');
    const editBtn = document.getElementById('edit-btn');
    const deleteBtn = document.getElementById('delete-btn');

    function updateButtons() {
        const checked = document.querySelectorAll('.item-cb:checked').length;
        if (editBtn) editBtn.disabled = checked !== 1;
        if (deleteBtn) deleteBtn.disabled = checked === 0;
    }

    if (selectAll) {
        selectAll.addEventListener('change', function() {
            itemCbs.forEach(cb => cb.checked = this.checked);
            updateButtons();
        });
    }

    itemCbs.forEach(cb => {
        cb.addEventListener('change', () => {
            updateButtons();
            if (selectAll) {
                selectAll.checked = [...itemCbs].every(c => c.checked);
                selectAll.indeterminate = !selectAll.checked && [...itemCbs].some(c => c.checked);
            }
        });
    });

    if (editBtn) {
        editBtn.addEventListener('click', () => showPage('edit'));
    }

    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            if (confirm('Удалить выбранные товары?')) {
                document.querySelectorAll('.item-cb:checked').forEach(cb => cb.closest('tr').remove());
                updateButtons();
            }
        });
    }

    // Форма добавления товара
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Товар добавлен/сохранен!');
            this.reset();
            showPage('admin');
        });
    }

    // Кнопки покупки в корзине
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Переход к оформлению покупки');
        });
    });
});

// Переключение на форму добавления
function toggleAddRow() {
    showPage('edit');
}