// Точка входа: импортируем модули и запускаем каждый.
// Каждый модуль сам проверяет, есть ли его элементы на странице.
import { initHeader } from './modules/header.js';
import { initModals } from './modules/modal.js';
import { initScrollTop } from './modules/scroll-top.js';

initHeader();
initModals();
initScrollTop();
