/* ============================================================
   TUNINGSTOREPARTS — CATALOG
   Демо данни за части и аксесоари.
   По-късно ще се зареждат от data/parts/*.json
   ============================================================ */

(function () {
    "use strict";

    /* ---------- DEMO PARTS ---------- */
    var DEMO_PARTS = [
        {
            id: "part-001",
            title: "Двигател 1.9 TDI ALH",
            make: "Volkswagen",
            model: "Golf 4",
            year: 2002,
            engine: "1.9 TDI",
            category: "engines",
            categoryLabel: "Двигател",
            condition: "Употребяван",
            price: 850,
            available: true
        },
        {
            id: "part-002",
            title: "Скоростна кутия 5-ст. механична",
            make: "Volkswagen",
            model: "Passat B5",
            year: 2000,
            engine: "1.8T",
            category: "transmissions",
            categoryLabel: "Скоростна кутия",
            condition: "Употребяван",
            price: 420,
            available: true
        },
        {
            id: "part-003",
            title: "Фар преден десен",
            make: "BMW",
            model: "E46",
            year: 2003,
            engine: "320d",
            category: "body",
            categoryLabel: "Каросерия",
            condition: "Употребяван",
            price: 180,
            available: true
        },
        {
            id: "part-004",
            title: "Амортисьор преден",
            make: "Opel",
            model: "Astra G",
            year: 2001,
            engine: "1.6",
            category: "suspension",
            categoryLabel: "Окачване",
            condition: "Употребяван",
            price: 95,
            available: true
        },
        {
            id: "part-005",
            title: "ECU модул",
            make: "Mercedes-Benz",
            model: "W203",
            year: 2004,
            engine: "C200 CDI",
            category: "electronics",
            categoryLabel: "Електроника",
            condition: "Употребяван",
            price: 320,
            available: true
        },
        {
            id: "part-006",
            title: "Седалка предна лява",
            make: "Audi",
            model: "A4 B6",
            year: 2003,
            engine: "1.9 TDI",
            category: "interior",
            categoryLabel: "Интериор",
            condition: "Употребяван",
            price: 210,
            available: true
        },
        {
            id: "part-007",
            title: "Катализатор",
            make: "Peugeot",
            model: "307",
            year: 2005,
            engine: "1.6 HDI",
            category: "other",
            categoryLabel: "Други",
            condition: "Употребяван",
            price: 280,
            available: true
        },
        {
            id: "part-008",
            title: "Турбина",
            make: "Renault",
            model: "Megane II",
            year: 2006,
            engine: "1.5 dCi",
            category: "engines",
            categoryLabel: "Двигател",
            condition: "Употребяван",
            price: 390,
            available: true
        }
    ];

    /* ---------- DEMO ACCESSORIES ---------- */
    var DEMO_ACCESSORIES = [
        {
            id: "acc-001",
            title: "Стелки универсални",
            category: "mats",
            categoryLabel: "Стелки",
            condition: "Нов",
            price: 45,
            available: true
        },
        {
            id: "acc-002",
            title: "LED крушки H7",
            category: "lighting",
            categoryLabel: "Осветление",
            condition: "Нов",
            price: 65,
            available: true
        },
        {
            id: "acc-003",
            title: "Ветробрани предни",
            category: "exterior",
            categoryLabel: "Екстериор",
            condition: "Нов",
            price: 55,
            available: true
        },
        {
            id: "acc-004",
            title: "Държач за телефон",
            category: "interior",
            categoryLabel: "Интериор",
            condition: "Нов",
            price: 35,
            available: true
        },
        {
            id: "acc-005",
            title: "Ароматизатор автомобилен",
            category: "other",
            categoryLabel: "Други",
            condition: "Нов",
            price: 15,
            available: true
        },
        {
            id: "acc-006",
            title: "Покривало за автомобил",
            category: "exterior",
            categoryLabel: "Екстериор",
            condition: "Нов",
            price: 89,
            available: true
        }
    ];

    /* ---------- HELPERS ---------- */

    function getQueryParam(name) {
        var params = new URLSearchParams(window.location.search);
        return params.get(name);
    }

    function renderProductCard(item, isAccessory) {
        var url = isAccessory
            ? "accessory.html?id=" + item.id
            : "part.html?id=" + item.id;

        return ''
            + '<a href="' + url + '" class="product-card">'
            + '  <div class="product-image">' + item.categoryLabel + '</div>'
            + '  <div class="product-body">'
            + '    <span class="product-badge">' + item.condition + '</span>'
            + '    <h3 class="product-title">' + item.title + '</h3>'
            + '    <p class="product-meta">' + (item.make ? item.make + ' · ' + item.model + ' · ' + item.year : '') + '</p>'
            + '    <div class="product-price">' + item.price + ' лв.</div>'
            + '  </div>'
            + '</a>';
    }

    /* ---------- RENDER PARTS ---------- */

    function renderParts() {
        var grid = document.getElementById("partsGrid");
        if (!grid) return;

        var cat = getQueryParam("cat");
        var items = DEMO_PARTS;

        if (cat) {
            items = items.filter(function (p) { return p.category === cat; });
        }

        if (!items.length) {
            grid.innerHTML = '<p style="color:#6d7680;">Няма намерени части в тази категория.</p>';
            return;
        }

        grid.innerHTML = items.map(function (p) {
            return renderProductCard(p, false);
        }).join("");

        /* Active filter chip */
        var chips = document.querySelectorAll(".filter-chip");
        chips.forEach(function (c) {
            var href = c.getAttribute("href");
            if (cat && href.indexOf("cat=" + cat) !== -1) {
                c.classList.add("active");
            } else if (!cat && href === "parts.html") {
                c.classList.add("active");
            } else {
                c.classList.remove("active");
            }
        });
    }

    /* ---------- RENDER ACCESSORIES ---------- */

    function renderAccessories() {
        var grid = document.getElementById("accessoriesGrid");
        if (!grid) return;

        var cat = getQueryParam("cat");
        var items = DEMO_ACCESSORIES;

        if (cat) {
            items = items.filter(function (a) { return a.category === cat; });
        }

        if (!items.length) {
            grid.innerHTML = '<p style="color:#6d7680;">Няма намерени аксесоари в тази категория.</p>';
            return;
        }

        grid.innerHTML = items.map(function (a) {
            return renderProductCard(a, true);
        }).join("");

        var chips = document.querySelectorAll(".filter-chip");
        chips.forEach(function (c) {
            var href = c.getAttribute("href");
            if (cat && href.indexOf("cat=" + cat) !== -1) {
                c.classList.add("active");
            } else if (!cat && href === "accessories.html") {
                c.classList.add("active");
            } else {
                c.classList.remove("active");
            }
        });
    }

    /* ---------- RENDER PART DETAIL ---------- */

    function renderPartDetail() {
        var container = document.getElementById("partDetail");
        if (!container) return;

        var id = getQueryParam("id");
        var part = DEMO_PARTS.filter(function (p) { return p.id === id; })[0];

        if (!part) {
            container.innerHTML = ''
                + '<div style="text-align:center;padding:60px 20px;">'
                + '  <h1 style="font-size:1.5rem;margin-bottom:12px;">Частта не е намерена</h1>'
                + '  <p style="color:#6d7680;margin-bottom:24px;">Тази част може да е продадена или премахната.</p>'
                + '  <a href="parts.html" class="btn btn-primary">Към всички части</a>'
                + '</div>';
            return;
        }

        document.title = part.title + " — TuningStoreParts";
        document.getElementById("part-breadcrumb").textContent = part.title;

        container.innerHTML = ''
            + '<div class="detail-image">Снимка на частта</div>'
            + '<div class="detail-info">'
            + '  <span class="product-badge">' + part.condition + '</span>'
            + '  <h1>' + part.title + '</h1>'
            + '  <p style="color:#6d7680;margin-bottom:16px;">' + part.categoryLabel + '</p>'
            + '  <div class="product-price" style="font-size:1.75rem;margin-bottom:24px;">' + part.price + ' лв.</div>'
            + '  <dl class="detail-specs">'
            + '    <dt>Марка</dt><dd>' + (part.make || '—') + '</dd>'
            + '    <dt>Модел</dt><dd>' + (part.model || '—') + '</dd>'
            + '    <dt>Година</dt><dd>' + (part.year || '—') + '</dd>'
            + '    <dt>Двигател</dt><dd>' + (part.engine || '—') + '</dd>'
            + '    <dt>Наличност</dt><dd>' + (part.available ? 'В наличност' : 'Изчерпано') + '</dd>'
            + '  </dl>'
            + '  <a href="contact.html" class="btn btn-primary btn-block" style="margin-top:24px;">Запитване</a>'
            + '</div>';
    }

    /* ---------- RENDER ACCESSORY DETAIL ---------- */

    function renderAccessoryDetail() {
        var container = document.getElementById("accessoryDetail");
        if (!container) return;

        var id = getQueryParam("id");
        var acc = DEMO_ACCESSORIES.filter(function (a) { return a.id === id; })[0];

        if (!acc) {
            container.innerHTML = ''
                + '<div style="text-align:center;padding:60px 20px;">'
                + '  <h1 style="font-size:1.5rem;margin-bottom:12px;">Аксесоарът не е намерен</h1>'
                + '  <p style="color:#6d7680;margin-bottom:24px;">Този аксесоар може да е премахнат или разпродаден.</p>'
                + '  <a href="accessories.html" class="btn btn-primary">Към всички аксесоари</a>'
                + '</div>';
            return;
        }

        document.title = acc.title + " — TuningStoreParts";
        document.getElementById("acc-breadcrumb").textContent = acc.title;

        container.innerHTML = ''
            + '<div class="detail-image">Снимка на аксесоара</div>'
            + '<div class="detail-info">'
            + '  <span class="product-badge">' + acc.condition + '</span>'
            + '  <h1>' + acc.title + '</h1>'
            + '  <p style="color:#6d7680;margin-bottom:16px;">' + acc.categoryLabel + '</p>'
            + '  <div class="product-price" style="font-size:1.75rem;margin-bottom:24px;">' + acc.price + ' лв.</div>'
            + '  <dl class="detail-specs">'
            + '    <dt>Категория</dt><dd>' + acc.categoryLabel + '</dd>'
            + '    <dt>Състояние</dt><dd>' + acc.condition + '</dd>'
            + '    <dt>Наличност</dt><dd>' + (acc.available ? 'В наличност' : 'Изчерпано') + '</dd>'
            + '  </dl>'
            + '  <a href="contact.html" class="btn btn-primary btn-block" style="margin-top:24px;">Запитване</a>'
            + '</div>';
    }

    /* ---------- INIT ---------- */

        /* ============================================================
       VEHICLE FILTER (Марка → Модел → Година)
       ============================================================ */

    var VEHICLES_CACHE = null;

    function loadVehicles(callback) {
        if (VEHICLES_CACHE) {
            callback(VEHICLES_CACHE);
            return;
        }
        fetch("data/vehicles/makes.json")
            .then(function (r) { return r.json(); })
            .then(function (data) {
                VEHICLES_CACHE = data;
                callback(data);
            })
            .catch(function (err) {
                console.error("Грешка при зареждане на vehicles:", err);
            });
    }

    function initVehicleFilter() {
        var makeSelect = document.getElementById("qc-make") || document.getElementById("c-make");
        var modelSelect = document.getElementById("qc-model") || document.getElementById("c-model");
        var yearSelect = document.getElementById("qc-year") || document.getElementById("c-year");

        if (!makeSelect || !modelSelect) return;

        loadVehicles(function (data) {
            var makes = data.makes || [];

            /* Попълни марки */
            makeSelect.innerHTML = '<option value="">— Изберете марка —</option>';
            makes.forEach(function (make) {
                var opt = document.createElement("option");
                opt.value = make.name;
                opt.textContent = make.name;
                makeSelect.appendChild(opt);
            });

            /* При смяна на марка → попълни модели */
            makeSelect.addEventListener("change", function () {
                var selectedMake = makes.filter(function (m) { return m.name === makeSelect.value; })[0];

                if (!selectedMake) {
                    modelSelect.innerHTML = '<option value="">— Първо изберете марка —</option>';
                    modelSelect.disabled = true;
                    if (yearSelect) yearSelect.disabled = true;
                    return;
                }

                if (modelSelect.tagName === "SELECT") {
                    modelSelect.innerHTML = '<option value="">— Изберете модел —</option>';
                    selectedMake.models.forEach(function (model) {
                        var opt = document.createElement("option");
                        opt.value = model.name;
                        opt.textContent = model.name;
                        opt.dataset.yearFrom = model.yearFrom || "";
                        opt.dataset.yearTo = model.yearTo || "";
                        modelSelect.appendChild(opt);
                    });
                    modelSelect.disabled = false;
                }

                if (yearSelect && yearSelect.tagName === "SELECT") {
                    yearSelect.innerHTML = '<option value="">— Изберете модел —</option>';
                    yearSelect.disabled = true;
                }
            });

            /* При смяна на модел → попълни години */
            if (modelSelect.tagName === "SELECT" && yearSelect && yearSelect.tagName === "SELECT") {
                modelSelect.addEventListener("change", function () {
                    var opt = modelSelect.options[modelSelect.selectedIndex];
                    if (!opt || !opt.value) {
                        yearSelect.disabled = true;
                        yearSelect.innerHTML = '<option value="">— Изберете модел —</option>';
                        return;
                    }

                    var yf = parseInt(opt.dataset.yearFrom, 10);
                    var yt = parseInt(opt.dataset.yearTo, 10) || new Date().getFullYear();

                    yearSelect.innerHTML = '<option value="">— Изберете година —</option>';

                    if (isNaN(yf)) {
                        /* Ако няма данни за години — всички от 1980 до днес */
                        yf = 1980;
                    }

                    for (var y = yt; y >= yf; y--) {
                        var o = document.createElement("option");
                        o.value = y;
                        o.textContent = y;
                        yearSelect.appendChild(o);
                    }
                    yearSelect.disabled = false;
                });
            }
        });
    }

    /* ---------- INIT ---------- */

    document.addEventListener("DOMContentLoaded", function () {
        renderParts();
        renderAccessories();
        renderPartDetail();
        renderAccessoryDetail();
        initVehicleFilter();
    });
})();