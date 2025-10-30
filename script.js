// JavaScript for Transportation Cost Calculator

// Current selected mode (default 'car')
let currentMode = 'car';

const modeIcons = {
    car: '🚗',
    bike: '🏍️',
    public: '🚌',
    taxi: '🚕'
};

function selectMode(mode) {
    currentMode = mode;
    // toggle active buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.onclick && btn.onclick.toString().includes(mode) || btn.textContent.toLowerCase().includes(mode));
    });

    // show corresponding form
    document.querySelectorAll('.form-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === `${mode}-form`);
    });

    // animate selected icon briefly
    const buttons = document.querySelectorAll('.mode-btn');
    buttons.forEach(btn => {
        const icon = btn.querySelector('.icon');
        if (!icon) return;
        if (btn.classList.contains('active')) {
            icon.classList.add('selected-icon');
            setTimeout(() => icon.classList.remove('selected-icon'), 600);
        }
    });
}

function formatCurrency(num) {
    return '₹' + Number(num).toFixed(2);
}

function showResult(html) {
    const result = document.getElementById('result');
    const content = document.getElementById('result-content');
    content.innerHTML = html;
    result.classList.add('show');
}

function calculateCar() {
    const distance = parseFloat(document.getElementById('car-distance').value) || 0;
    const fuelPrice = parseFloat(document.getElementById('car-fuel-price').value) || 0;
    const mileage = parseFloat(document.getElementById('car-mileage').value) || 0;
    const additional = parseFloat(document.getElementById('car-additional').value) || 0;

    if (distance <= 0 || fuelPrice <= 0 || mileage <= 0) {
        showResult('<div>Please enter valid values for distance, fuel price and mileage.</div>');
        return;
    }

    const fuelNeeded = distance / mileage;
    const fuelCost = fuelNeeded * fuelPrice;
    const total = fuelCost + additional;

    const html = buildResultHtml('Car', modeIcons.car, [
        ['Distance', `${distance} km`],
        ['Fuel needed', `${fuelNeeded.toFixed(2)} L`],
        ['Fuel cost', formatCurrency(fuelCost)],
        ['Additional', formatCurrency(additional)],
        ['Total', formatCurrency(total)]
    ]);

    showResult(html);
}

function calculateBike() {
    const distance = parseFloat(document.getElementById('bike-distance').value) || 0;
    const fuelPrice = parseFloat(document.getElementById('bike-fuel-price').value) || 0;
    const mileage = parseFloat(document.getElementById('bike-mileage').value) || 0;
    const additional = parseFloat(document.getElementById('bike-additional').value) || 0;

    if (distance <= 0 || fuelPrice <= 0 || mileage <= 0) {
        showResult('<div>Please enter valid values for distance, fuel price and mileage.</div>');
        return;
    }

    const fuelNeeded = distance / mileage;
    const fuelCost = fuelNeeded * fuelPrice;
    const total = fuelCost + additional;

    const html = buildResultHtml('Bike', modeIcons.bike, [
        ['Distance', `${distance} km`],
        ['Fuel needed', `${fuelNeeded.toFixed(2)} L`],
        ['Fuel cost', formatCurrency(fuelCost)],
        ['Additional', formatCurrency(additional)],
        ['Total', formatCurrency(total)]
    ]);

    showResult(html);
}

function calculatePublic() {
    const distance = parseFloat(document.getElementById('public-distance').value) || 0;
    const fare = parseFloat(document.getElementById('public-fare').value) || 0;
    const base = parseFloat(document.getElementById('public-base').value) || 0;

    if (distance <= 0 || fare <= 0) {
        showResult('<div>Please enter valid values for distance and fare per km.</div>');
        return;
    }

    const travelCost = distance * fare;
    const total = travelCost + base;

    const html = buildResultHtml('Public Transit', modeIcons.public, [
        ['Distance', `${distance} km`],
        ['Fare per km', formatCurrency(fare)],
        ['Travel cost', formatCurrency(travelCost)],
        ['Base fare', formatCurrency(base)],
        ['Total', formatCurrency(total)]
    ]);

    showResult(html);
}

function calculateTaxi() {
    const distance = parseFloat(document.getElementById('taxi-distance').value) || 0;
    const base = parseFloat(document.getElementById('taxi-base').value) || 0;
    const rate = parseFloat(document.getElementById('taxi-rate').value) || 0;
    const additional = parseFloat(document.getElementById('taxi-additional').value) || 0;

    if (distance <= 0 || base < 0 || rate <= 0) {
        showResult('<div>Please enter valid values for distance, base fare and per km rate.</div>');
        return;
    }

    const travelCost = distance * rate;
    const total = base + travelCost + additional;

    const html = buildResultHtml('Taxi / Ride', modeIcons.taxi, [
        ['Distance', `${distance} km`],
        ['Base fare', formatCurrency(base)],
        ['Per km cost', formatCurrency(travelCost)],
        ['Additional', formatCurrency(additional)],
        ['Total', formatCurrency(total)]
    ]);

    showResult(html);
}

function buildResultHtml(title, icon, rows) {
    let rowsHtml = rows.map(r => `<div class="cost-detail"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('');
    return `
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;font-size:1.2em;">
            <div style="font-size:1.8em">${icon}</div>
            <div><strong>${title}</strong></div>
        </div>
        ${rowsHtml}
    `;
}

// Initialize default mode on load
document.addEventListener('DOMContentLoaded', () => selectMode(currentMode));
