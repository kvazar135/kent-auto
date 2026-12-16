function calcPrice() {
    var base = Number(document.getElementById('carType').value);
    var km = Math.max(0, Number(document.getElementById('kmInput').value) || 0);
    var wheelsEl = document.getElementById('wheelsInput');
    var wheels = wheelsEl ? Math.max(0, Number(wheelsEl.value) || 0) : 0;
    var wheelsCost = wheels * 500; // підкатний візок: 500 грн за кожне заблоковане колесо
    var total = base + km * 40 * 2 + wheelsCost; // 40 грн/км в один бік, рахуємо з поверненням
    var result = document.getElementById('calcResult');

    if (km === 0) {
        result.textContent = 'По місту від ' + (base + wheelsCost) + ' грн';
    } else {
        result.textContent = 'Орієнтовна вартість: від ' + total + ' грн';
    }
}

var calcBtn = document.getElementById('calcBtn');
if (calcBtn) {
    calcBtn.addEventListener('click', calcPrice);
}


var menu = document.querySelector('.menu');
if (menu) {
    document.addEventListener('click', function (e) {
        if (menu.open && !menu.contains(e.target)) {
            menu.removeAttribute('open');
        }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            menu.removeAttribute('open');
        }
    });
}
