import { throttle } from "./libs/utils";
import "./polyfills.js";
import "./blocks.js";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";

// Функции

// Единицы высоты (ширины) экрана
function updateVH() {
	const { height = window.innerHeight, width = window.innerWidth } = window.visualViewport || {};

	document.documentElement.style.setProperty('--vh', `${height * 0.01}px`);
	['resize', 'orientationchange'].forEach(event => {
		window.addEventListener(event, throttle(updateVH, 200), { passive: true });
	});
}

// Ширина скроллбара
const setScrollbarWidth = () => {
	document.documentElement.style.setProperty('--sw', `${window.innerWidth - document.documentElement.clientWidth}px`);
}

const setHeader = () => {
	const header = document.querySelector('header');
	if (!header) return;

	const headerBurger = header.querySelector('.header__burger');
	const headerModal = header.querySelector('.header__modal');

	headerBurger.addEventListener('click', () => {
		headerModal.classList.toggle('active');
	})

	headerModal.addEventListener('click', (ev) => {
		if (ev.target != headerModal.querySelector('.header__menu')) {
			headerModal.classList.remove('active');
		};
	})
}

const setPromoBlock = () => {
	const promoBlock = document.querySelector('.promo');
	if (!promoBlock) return;

	const coorparativesBlock = document.querySelector('.coorparatives');
	if (!coorparativesBlock) return;

	const arrow = promoBlock.querySelector('.promo__arrow');

	arrow.addEventListener('click', () => {
		coorparativesBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
	})
}

const setGallery = () => {
	Fancybox.bind('[data-fancybox]', {});
}

const setBlockFaq = () => {
	const faqBlock = document.querySelector('.faq');
	if (!faqBlock) return;

	const faqItems = faqBlock.querySelectorAll('.faq__item');

	faqItems.forEach(item => {
		const head = item.querySelector('.faq__item-title');
		head.addEventListener('click', () => {
			item.classList.toggle('active');
		})
	})
}

// Запуск функций
document.addEventListener('DOMContentLoaded', () => {
	updateVH();
	setScrollbarWidth();
	setHeader();
	setGallery();
	setPromoBlock();
	setBlockFaq();
})