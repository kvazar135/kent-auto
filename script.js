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

    // подія для GTM (введені значення не передаємо)
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'calculator_use', page_path: location.pathname });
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


/* ===== Події для Google Tag Manager (конверсії) =====
   phone_call_click, telegram_click, viber_click, social_click.
   У GTM створіть тригер типу "Користувацька подія" з такою назвою. */
window.dataLayer = window.dataLayer || [];

function clickPlace(a) {
    if (a.classList.contains('sticky-call-btn') || a.closest('.sticky-messengers')) { return 'sticky'; }
    if (a.closest('.top-bar')) { return 'top_bar'; }
    if (a.closest('header')) { return 'hero'; }
    if (a.closest('footer')) { return 'footer'; }
    return 'content';
}

document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) { return; }
    var href = a.getAttribute('href') || '';
    var name = '';

    if (href.indexOf('tel:') === 0) {
        name = 'phone_call_click';
    } else if (href.indexOf('t.me/') !== -1) {
        name = 'telegram_click';
    } else if (href.indexOf('viber://') === 0) {
        name = 'viber_click';
    } else if (href.indexOf('facebook.com') !== -1 || href.indexOf('olx.ua') !== -1 || href.indexOf('youtube.com') !== -1 || href.indexOf('poputka.ua') !== -1 || href.indexOf('google.com/maps') !== -1) {
        name = 'social_click';
    }

    if (name) {
        window.dataLayer.push({
            event: name,
            link_url: href,
            click_place: clickPlace(a),
            page_path: location.pathname
        });
    }
});
