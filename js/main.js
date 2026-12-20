// Точка входа: импортируем модули и запускаем каждый.
// Каждый модуль сам проверяет, есть ли его элементы на странице.
import { initHeader } from './modules/header.js';
import { initModals } from './modules/modal.js';
import { initScrollTop } from './modules/scroll-top.js';
import { initTabs } from './modules/tabs.js';
import { initCases } from './modules/cases.js';
import { initCounters } from './modules/counters.js';
import { initVideo } from './modules/video.js';
import { initFooterAccordion } from './modules/footer.js';
import { initCookie } from './modules/cookie.js';

initHeader();
initModals();
initScrollTop();
initTabs();
initCases();
initCounters();
initVideo();
initFooterAccordion();
initCookie();
