const priceValues = [100, 500, 250, 750, 300];

const pricesList = document.querySelector('.prices-list');
const sortControls = document.querySelector('.sort-controls');

function renderPrices() {
    pricesList.innerHTML = '';

    for (const value of priceValues) {
        const item = document.createElement('li');
        item.textContent = value;
        pricesList.append(item);
    }
}

sortControls.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-order]');
    if (!button) return;

    const order = button.dataset.order;
    priceValues.sort((first, second) => (order === 'asc' ? first - second : second - first));
    renderPrices();
});

renderPrices();
