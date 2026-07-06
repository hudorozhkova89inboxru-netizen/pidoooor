// Конфигурация изображений (укажите пути к вашим картинкам)
// Если картинок меньше, они будут повторяться. Рекомендуется квадратные изображения.
const symbolImages = [
    'images/symbol1.png', // Например, вишня
    'images/symbol2.png', // Например, лимон
    'images/symbol3.png', // Например, виноград
    'images/symbol4.png', // Например, бриллиант
    'images/symbol5.png', // Например, семерка
    'images/heart.png'     // Например, сердце (для джекпота)
];

// Какое изображение гарантировать на 3-й ход (индекс из массива выше, сердце - последний)
const guaranteedSymbolIndex = symbolImages.length - 1;

let balance = 100;
const cost = 10;
let spinCount = 0; // Скрытый счетчик ходов

// Функция для создания HTML элемента изображения
function createSymbolImg(src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Symbol';
    // Добавьте CSS класс 'slot-symbol-img' в casino.css для стилизации (размер, отступы)
    img.classList.add('slot-symbol-img'); 
    return img;
}

// Функция для установки изображения в барабан
function setReelImage(reel, imgSrc) {
    reel.innerHTML = ''; // Очистить текущее содержимое
    reel.appendChild(createSymbolImg(imgSrc));
}

// Вспомогательная функция для получения случайного изображения
function getRandomSymbol() {
    return symbolImages[Math.floor(Math.random() * symbolImages.length)];
}

function spin() {
    if (balance < cost) {
        document.getElementById('msg').innerText = 'Недостаточно монет! 😢';
        return;
    }

    // Увеличиваем счетчик ходов при каждом нажатии
    spinCount++;

    // Снимаем плату за вращение
    balance -= cost;
    updateBalance();

    const button = document.getElementById('spin-button');
    const reel1 = document.getElementById('reel1');
    const reel2 = document.getElementById('reel2');
    const reel3 = document.getElementById('reel3');
    const msg = document.getElementById('msg');

    // Отключаем кнопку на время анимации
    button.disabled = true;
    msg.innerText = 'Удача близко...';

    // Добавляем эффект размытия вращения
    reel1.classList.add('blur');
    reel2.classList.add('blur');
    reel3.classList.add('blur');

    // Имитируем быстрое мелькание картинок
    let intervals = setInterval(() => {
        setReelImage(reel1, getRandomSymbol());
        setReelImage(reel2, getRandomSymbol());
        setReelImage(reel3, getRandomSymbol());
    }, 50);

    setTimeout(() => {
        clearInterval(intervals);

        let resImg1, resImg2, resImg3;

        // ЛОГИКА ПОДПРАВЛЕНИЯ РЕЗУЛЬТАТА
        if (spinCount === 3) {
            // Гарантированный Джекпот на 3-й ход (конкретное изображение, например, сердце)
            resImg1 = symbolImages[guaranteedSymbolIndex];
            resImg2 = symbolImages[guaranteedSymbolIndex];
            resImg3 = symbolImages[guaranteedSymbolIndex];
        } else {
            // На 1-м и 2-м ходу генерируем случайные символы, но следим, 
            // чтобы они случайно не совпали и не дали джекпот раньше времени
            do {
                resImg1 = getRandomSymbol();
                resImg2 = getRandomSymbol();
                resImg3 = getRandomSymbol();
            } while (resImg1 === resImg2 && resImg2 === resImg3); // пересоздавать, если выпал джекпот
        }

        // Выводим финальный результат на барабаны (устанавливаем картинки)
        setReelImage(reel1, resImg1);
        setReelImage(reel2, resImg2);
        setReelImage(reel3, resImg3);

        // Убираем размытие
        reel1.classList.remove('blur');
        reel2.classList.remove('blur');
        reel3.classList.remove('blur');

        // Проверяем результат (сравниваем пути к файлам изображений)
        if (resImg1 === resImg2 && resImg2 === resImg3) {
            let winAmount = 250; 
            balance += winAmount;
            msg.style.color = '#00ffcc';
            
            // Проверка, является ли джекпот "особенным" (например, сердца)
            if (resImg1 === symbolImages[guaranteedSymbolIndex]) {
                 msg.innerText = `ОСОБЫЙ ДЖЕКПОТ! +${winAmount} 🪙 ❤️`;
                 // Сюда можно вставить переход на сайт с признанием или показ фото!
                 // Например: setTimeout(() => { alert("Ты выиграла главный приз — мою любовь!"); }, 500);
            } else {
                 msg.innerText = `ДЖЕКПОТ! +${winAmount} 🪙`;
            }

        } else if (resImg1 === resImg2 || resImg2 === resImg3 || resImg1 === resImg3) {
            balance += 20;
            msg.style.color = '#ffd700';
            msg.innerText = 'Малый выигрыш! +20 🪙';
        } else {
            msg.style.color = '#ff4c6e';
            msg.innerText = 'Повезет в следующий раз!';
        }

        updateBalance();
        button.disabled = false;
    }, 1500); // Крутится 1.5 секунды
}

function updateBalance() {
    document.getElementById('balance-value').innerText = balance;
}

// Начальная установка символов (можно сделать случайной или фиксированной)
window.onload = function() {
    const reel1 = document.getElementById('reel1');
    const reel2 = document.getElementById('reel2');
    const reel3 = document.getElementById('reel3');
    setReelImage(reel1, symbolImages[0]);
    setReelImage(reel2, symbolImages[1]);
    setReelImage(reel3, symbolImages[2]);
};