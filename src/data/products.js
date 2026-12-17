export const categories = [
  { id: 'smartphones', name: 'Смартфоны', image: '/images/cat-smartphones.webp' },
  { id: 'laptops', name: 'Ноутбуки', image: '/images/cat-lap.webp' },
  { id: 'tv', name: 'Телевизоры', image: '/images/cat-tv.webp' },
  { id: 'gaming', name: 'Игровая зона', image: '/images/cat-gaming.webp' },
  { id: 'tablets', name: 'Планшеты', image: '/images/cat-tablets.webp' },
  { id: 'monitors', name: 'Мониторы', image: '/images/cat-monitors.webp' },
  { id: 'audio', name: 'Аудио', image: '/images/cat-audio.webp' },
  { id: 'smartwatches', name: 'Смарт-часы', image: '/images/cat-clocks.webp' },
  { id: 'vacuums', name: 'Пылесосы', image: '/images/cat-pil.webp' },
  { id: 'fridges', name: 'Холодильники', image: '/images/cat-fridge.webp' },
  { id: 'washers', name: 'Стиральные машины', image: '/images/cat-wash.webp' },
];

export const products = [
  // Смартфоны
  { 
    id: 1, name: 'iPhone 15 Pro', price: 2999, category: 'smartphones', 
    image: '/images/Iphone15pro.jpg',
    specs: { 'Память': '256 GB', 'Экран': '6.1" OLED', 'Процессор': 'A17 Pro' }
  },
  { 
    id: 2, name: 'iPhone 15 Pro 128GB', price: 2500, category: 'smartphones', 
    image: '/images/Iphone15pro4.webp', 
    specs: { 'Память': '128 GB', 'Экран': '6.1" OLED' }
  },
  { 
    id: 3, name: 'iPhone 15 Pro 256GB', price: 2700, category: 'smartphones', 
    image: '/images/Iphone15pro3.png', 
    specs: { 'Память': '256 GB', 'Экран': '6.1" OLED' }
  },
  { 
    id: 4, name: 'iPhone 15 Pro 512GB', price: 3100, category: 'smartphones', 
    image: '/images/Iphone15pro5.webp', 
    specs: { 'Память': '512 GB', 'Экран': '6.1" OLED' }
  },
  { 
    id: 5, name: 'iPhone 17 Pro Max', price: 4399, category: 'smartphones', 
    image: '/images/iphone17.webp', 
    specs: { 'Память': '512 GB', 'Экран': '6.9" OLED' }
  },
  { 
    id: 6, name: 'Samsung Galaxy S26 FE SM-S741B', price: 2699, category: 'smartphones', 
    image: '/images/Samsung.webp',
    specs: { 'Память': '256 GB', 'Экран': '6.4" AMOLED' }
  },

  // Ноутбуки
  { 
    id: 7, name: 'Игровой ноутбук Lenovo LOQ 15IRX10 83JE002KUS', price: 4999, category: 'laptops', 
    image: '/images/LenovoLOQ.avif', 
    specs: { 'Процессор': 'Intel Core i7', 'ОЗУ': '16 GB', 'Видеокарта': 'RTX 4060', 'Экран': '15.6" 144Hz' }
  },
  { 
    id: 8, name: 'Игровой ноутбук Lenovo LOQ 15ARP9 83JC00PKSA', price: 3769, category: 'laptops', 
    image: '/images/LenovoLOQ1.avif', 
    specs: { 'Процессор': 'AMD Ryzen 7', 'ОЗУ': '16 GB', 'Видеокарта': 'RTX 4050' }
  },
  { 
    id: 9, name: 'Игровой ноутбук Gigabyte Gaming A16 GA63H 3THK3KZ894SD', price: 4880, category: 'laptops', 
    image: '/images/Gigabyte.avif', 
    specs: { 'Процессор': 'Intel Core i7', 'ОЗУ': '16 GB', 'Видеокарта': 'RTX 4060' }
  },
  { 
    id: 10, name: 'Игровой ноутбук MSI Titan 18 HX A14VIG-211', price: 26000, category: 'laptops', 
    image: '/images/MSI Titan.avif',
    specs: { 'Процессор': 'Intel Core i9', 'ОЗУ': '64 GB', 'Видеокарта': 'RTX 4090' }
  },

  // Телевизоры
  { 
    id: 11, name: 'Телевизор LG 75QNED83B6A 75"', price: 4990, category: 'tv', 
    image: '/images/LG75.avif', 
    specs: { 'Тип экрана': 'QLED', 'Smart TV': 'Да', 'Диагональ': '75"', 'Разрешение': 'Ultra HD 4K' }
  },
  { 
    id: 12, name: 'Телевизор Samsung QE55S90HAUXPY 55"', price: 6100, category: 'tv', 
    image: '/images/SamsungTel.webp',
    specs: { 'Тип экрана': 'OLED', 'Smart TV': 'Да', 'Диагональ': '55"', 'Разрешение': 'Ultra HD 4K' }
  },
  { 
    id: 13, name: 'Телевизор LG OLED65B6RLA 65"', price: 7000, category: 'tv', 
    image: '/images/LG OLED.avif', 
    specs: { 'Тип экрана': 'OLED', 'Smart TV': 'Да', 'Диагональ': '65"', 'Разрешение': 'Ultra HD 4K' }
  },

  // Игровая зона
  { id: 14, name: 'Aula F75', price: 245, category: 'gaming', image: '/images/Aula.webp', specs: { 'Тип': 'Механическая', 'Подсветка': 'RGB' } },
  { id: 15, name: 'Игровая клавиатура RAZER Ornata V3 X Black', price: 195, category: 'gaming', image: '/images/razer.avif', specs: { 'Тип': 'Мембранно-механическая', 'Подсветка': 'RGB' } },
  { id: 16, name: 'Клавиатура Lunacy In Space', price: 499, category: 'gaming', image: '/images/LunacyKeyboard.webp', specs: { 'Тип': 'Механическая', 'Раскладка': 'ANSI' } },
  { id: 17, name: 'Игровая мышь Logitech Pro X Superlight 2', price: 399, category: 'gaming', image: '/images/SuperLight2.webp', specs: { 'DPI': '32000', 'Вес': '60 г', 'Подключение': 'Wireless' } },
  { id: 18, name: 'Игровая мышь Logitech Pro X Superlight', price: 299, category: 'gaming', image: '/images/SuperLight.webp', specs: { 'DPI': '25600', 'Вес': '63 г' } },
  { id: 19, name: 'Игровая мышь Lunacy One LMOW', price: 221, category: 'gaming', image: '/images/LunacyMouse.webp', specs: { 'DPI': '26000', 'Вес': '55 г' } },

  // Планшеты
  { 
    id: 20, name: 'Планшет Apple iPad 11 2025 Wi-Fi 6GB/256GB MD4G4ZP/A Silver + BS-01 адаптер универсальный Red Line', price: 2549, category: 'tablets', 
    image: '/images/Ipad.avif', 
    specs: { 'Экран': '10.1"', 'ОЗУ': '4 GB' } 
  },
  { 
    id: 22, name: 'Планшет Apple iPad Air 13" M2 128GB Wi-Fi Space Gray', price: 3490, category: 'tablets', 
    image: '/images/ipad-air.webp', 
    specs: { 'Экран': '13" Liquid Retina', 'Память': '128 GB', 'Процессор': 'Apple M2' } 
  },
  { 
    id: 23, name: 'Планшет Samsung Galaxy Tab S9 FE 128GB Gray', price: 1890, category: 'tablets', 
    image: '/images/tab-s9.webp', 
    specs: { 'Экран': '10.9" 90Hz', 'Память': '128 GB', 'Комплект': 'S Pen в комплекте' } 
  },
  { 
    id: 24, name: 'Планшет Xiaomi Pad 6 8GB/256GB Gravity Gray', price: 1350, category: 'tablets', 
    image: '/images/xiaomi.webp', 
    specs: { 'Экран': '11" 2.8K 144Hz', 'Память': '256 GB', 'Процессор': 'Snapdragon 870' } 
  },

  // Мониторы
  { 
    id: 21, name: 'Монитор Samsung Odyssey OLED G6 LS27HG610SIXCI', price: 1500, category: 'monitors', 
    image: '/images/SamsungOdyssey.avif', 
    specs: { 'Диагональ': '27"', 'Разрешение': '2K', 'Частота': '165 Hz' } 
  },
  { 
    id: 25, name: 'Монитор BenQ MOBIUZ EX2710Q 27"', price: 1420, category: 'monitors', 
    image: '/images/benq.jpg', 
    specs: { 'Диагональ': '27" IPS', 'Разрешение': 'QHD 2K', 'Частота': '165 Hz' } 
  },
  { 
    id: 26, name: 'Монитор Samsung Odyssey G5 C27G55TQWI 27"', price: 980, category: 'monitors', 
    image: '/images/odyssey-g5.jpg', 
    specs: { 'Диагональ': '27" VA (1000R)', 'Разрешение': 'QHD', 'Частота': '144 Hz' } 
  },
  { 
    id: 27, name: 'Монитор LG UltraGear 27GR75Q-B 27"', price: 1190, category: 'monitors', 
    image: '/images/LG.jpg', 
    specs: { 'Диагональ': '27" IPS', 'Разрешение': 'Full HD', 'Частота': '165 Hz' } 
  },

  // Аудио
  { 
    id: 28, name: 'Наушники Apple AirPods Pro 2 (USB-C)', price: 890, category: 'audio', 
    image: '/images/airpods2.webp', 
    specs: { 'Тип': 'TWS внутриканальные', 'Шумоподавление': 'Активное (ANC)' } 
  },
  { 
    id: 29, name: 'Наушники Sony WH-1000XM5 Black', price: 1290, category: 'audio', 
    image: '/images/sony.webp', 
    specs: { 'Тип': 'Накладные беспроводные', 'Автономность': 'До 30 ч' } 
  },
  { 
    id: 30, name: 'Портативная колонка JBL Charge 5 Black', price: 560, category: 'audio', 
    image: '/images/jbl.webp', 
    specs: { 'Мощность': '40 Вт', 'Защита': 'IP67' } 
  },

  // Смарт-часы
  { 
    id: 31, name: 'Смарт-часы Apple Watch Series 10 46mm', price: 1690, category: 'smartwatches', 
    image: '/images/Apple.webp', 
    specs: { 'Корпус': '46 мм алюминий', 'Дисплей': 'OLED Always-On' } 
  },
  { 
    id: 32, name: 'Смарт-часы Samsung Galaxy Watch 7 44mm', price: 1090, category: 'smartwatches', 
    image: '/images/Samsung-watch.webp', 
    specs: { 'Корпус': '44 мм', 'Защита': 'IP68 / 5ATM' } 
  },
  { 
    id: 33, name: 'Смарт-часы Garmin Forerunner 265', price: 1580, category: 'smartwatches', 
    image: '/images/Garmin.webp', 
    specs: { 'Дисплей': '1.3" AMOLED', 'Назначение': 'Спорт и бег' } 
  },

  // Пылесосы
  { 
    id: 34, name: 'Вертикальный пылесос Dyson V15 Detect Absolute', price: 2490, category: 'vacuums', 
    image: '/images/pil1.webp', 
    specs: { 'Тип': 'Беспроводной', 'Мощность всасывания': '240 аВт', 'Время работы': 'До 60 мин' } 
  },
  { 
    id: 35, name: 'Робот-пылесос Roborock S8 Pro Ultra Black', price: 3290, category: 'vacuums', 
    image: '/images/pil2.webp', 
    specs: { 'Уборка': 'Сухая и влажная', 'Навигация': 'LiDAR', 'Станция самоочистки': 'Да' } 
  },
  { 
    id: 36, name: 'Вертикальный пылесос Dreame R20', price: 990, category: 'vacuums', 
    image: '/images/pil3.webp', 
    specs: { 'Тип': 'Беспроводной', 'Мощность всасывания': '190 аВт', 'Подсветка зоны': 'LED' } 
  },

  // Холодильники
  { 
    id: 37, name: 'Холодильник LG DoorCooling+ GA-B509SLKM', price: 2450, category: 'fridges', 
    image: '/images/holod1.avif', 
    specs: { 'Система': 'Total No Frost', 'Общий объём': '384 л', 'Высота': '203 см' } 
  },
  { 
    id: 38, name: 'Холодильник Samsung RB38T676FSA/WT', price: 2690, category: 'fridges', 
    image: '/images/holod2.jpg', 
    specs: { 'Система': 'No Frost', 'Компрессор': 'Инверторный', 'Высота': '203 см' } 
  },
  { 
    id: 39, name: 'Холодильник Bosch Serie 4 KGN39VL316', price: 2890, category: 'fridges', 
    image: '/images/holod3.jpg', 
    specs: { 'Система': 'No Frost', 'Зона свежести': 'VitaFresh', 'Высота': '203 см' } 
  },

  // Стиральные машины
  { 
    id: 40, name: 'Стиральная машина LG AI DD F2V5HS0W', price: 1490, category: 'washers', 
    image: '/images/stirka1.webp', 
    specs: { 'Загрузка': '7 кг', 'Отжим': '1200 об/мин', 'Функция пара': 'Steam' } 
  },
  { 
    id: 41, name: 'Стиральная машина Samsung EcoBubble WW80T554DAX', price: 1680, category: 'washers', 
    image: '/images/stirka2.jpg', 
    specs: { 'Загрузка': '8 кг', 'Отжим': '1400 об/мин', 'Двигатель': 'Инверторный' } 
  },
  { 
    id: 42, name: 'Стиральная машина Bosch Serie 6 WGA242XVME', price: 1950, category: 'washers', 
    image: '/images/stirka3.webp', 
    specs: { 'Загрузка': '9 кг', 'Отжим': '1200 об/мин', 'Класс энергии': 'A+++' } 
  },
];