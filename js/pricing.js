const pricingData = {
  monthly: { suffix: '/ 月', basic: '14.90', plus: '24.90', pro: '39.90' },
  yearly: { suffix: '/ 年', basic: '119', plus: '199', pro: '319' },
};
const annualSavings = { basic: '¥59.80', plus: '¥99.80', pro: '¥159.80' };
const buttons = [...document.querySelectorAll('[data-billing]')];
const priceEls = [...document.querySelectorAll('[data-price-tier]')];
const periodEls = [...document.querySelectorAll('[data-price-period]')];
const savingsEls = [...document.querySelectorAll('[data-price-savings]')];

function setPeriod(period) {
  buttons.forEach((btn) => {
    const active = btn.dataset.billing === period;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  priceEls.forEach((el) => {
    const tier = el.dataset.priceTier;
    el.textContent = pricingData[period][tier];
  });
  periodEls.forEach((el) => {
    el.textContent = pricingData[period].suffix;
  });
  savingsEls.forEach((el) => {
    const annual = period === 'yearly';
    el.hidden = !annual;
    el.textContent = `较月付每年立省 ${annualSavings[el.dataset.priceSavings]}`;
  });
}

buttons.forEach((btn) => btn.addEventListener('click', () => setPeriod(btn.dataset.billing)));
setPeriod('monthly');
