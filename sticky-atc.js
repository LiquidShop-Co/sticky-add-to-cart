/**
 * STICKY ADD-TO-CART BAR — LiquidShop
 * Shows/hides sticky bar based on main ATC button visibility.
 * Handles variant switching, quantity, and AJAX add-to-cart.
 */

(function () {
  'use strict';

  const SELECTORS = {
    bar: '[id^="satc-bar-"]',
    addBtn: '[data-satc-add-btn]',
    qtyInput: '[data-satc-qty-input]',
    qtyMinus: '[data-satc-qty-minus]',
    qtyPlus: '[data-satc-qty-plus]',
    variantSelect: '[data-satc-variant-select]',
    price: '[data-satc-price]',
    comparePrice: '[data-satc-compare-price]',
  };

  function init() {
    const bar = document.querySelector(SELECTORS.bar);
    if (!bar) return;

    const sectionId = bar.dataset.sectionId;
    const atcTarget = bar.closest('.satc-section')
      ? document.querySelector('.product-form__submit')
      : document.querySelector('.product-form__submit');

    // --- Intersection Observer: show/hide bar ---
    if (atcTarget) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          bar.style.display = '';
          if (entry.isIntersecting) {
            bar.classList.remove('satc-visible');
          } else {
            bar.classList.add('satc-visible');
          }
        },
        { threshold: 0 }
      );
      observer.observe(atcTarget);
    }

    // --- Quantity controls ---
    const qtyInput = bar.querySelector(SELECTORS.qtyInput);
    const qtyMinus = bar.querySelector(SELECTORS.qtyMinus);
    const qtyPlus = bar.querySelector(SELECTORS.qtyPlus);

    if (qtyMinus && qtyPlus && qtyInput) {
      qtyMinus.addEventListener('click', () => {
        const val = parseInt(qtyInput.value) || 1;
        qtyInput.value = Math.max(1, val - 1);
      });

      qtyPlus.addEventListener('click', () => {
        const val = parseInt(qtyInput.value) || 1;
        qtyInput.value = Math.min(99, val + 1);
      });
    }

    // --- Variant selector ---
    const variantSelect = bar.querySelector(SELECTORS.variantSelect);
    const addBtn = bar.querySelector(SELECTORS.addBtn);
    const priceEl = bar.querySelector(SELECTORS.price);
    const comparePriceEl = bar.querySelector(SELECTORS.comparePrice);

    if (variantSelect) {
      variantSelect.addEventListener('change', () => {
        const selected = variantSelect.options[variantSelect.selectedIndex];
        const variantId = selected.value;
        const isDisabled = selected.disabled;

        addBtn.dataset.variantId = variantId;
        addBtn.disabled = isDisabled;
        addBtn.textContent = isDisabled ? 'Sold Out' : 'Add to Cart';

        if (priceEl) priceEl.textContent = selected.dataset.price;
        if (comparePriceEl) comparePriceEl.textContent = selected.dataset.comparePrice;
      });
    }

    // --- AJAX Add to Cart ---
    if (addBtn) {
      addBtn.addEventListener('click', async () => {
        if (addBtn.disabled) return;

        const variantId = addBtn.dataset.variantId;
        const quantity = parseInt(qtyInput?.value) || 1;

        addBtn.disabled = true;
        const originalText = addBtn.textContent;
        addBtn.textContent = 'Adding…';

        try {
          const res = await fetch('/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: variantId, quantity }),
          });

          if (res.ok) {
            addBtn.textContent = 'Added ✓';
            setTimeout(() => {
              addBtn.textContent = originalText;
              addBtn.disabled = false;
            }, 1500);

            // Trigger cart update event for theme integration
            document.dispatchEvent(new CustomEvent('cart:updated'));
          } else {
            throw new Error('Failed to add');
          }
        } catch (err) {
          addBtn.textContent = 'Error';
          setTimeout(() => {
            addBtn.textContent = originalText;
            addBtn.disabled = false;
          }, 1500);
        }
      });
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
