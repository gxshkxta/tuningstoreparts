/* ============================================================
   TUNINGSTOREPARTS — VETROBRANI (Ветробрани)
   Чете assets/data/vetrobrani.json
   Състояние 1: ?brand= липсва → показва марките
   Състояние 2: ?brand=volkswagen → показва моделите
   ============================================================ */

(function () {
    "use strict";

    var DATA_URL = "assets/data/vetrobrani.json";

    /* DOM */
    var titleEl, breadcrumbEl, gridEl, searchEl, backEl, emptyEl;

    /* State */
    var allBrands = [];
    var currentBrand = null;

    /* ---------- Helpers ---------- */

    function getParam(name) {
        var params = new URLSearchParams(window.location.search);
        return params.get(name);
    }

    function formatBrandName(slug) {
        /* land-rover → Land Rover; alfa-romeo → Alfa Romeo */
        return slug
            .split("-")
            .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); })
            .join(" ");
    }

    function totalProducts(brand) {
        return brand.models.reduce(function (sum, m) { return sum + (m.count || 0); }, 0);
    }

    function escapeHtml(str) {
        var div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }

    /* ---------- Render: Brands ---------- */

    function renderBrands(filterText) {
        var q = (filterText || "").trim().toLowerCase();
        var brands = allBrands.filter(function (b) {
            return b.slug !== "shtipki-za-vetrobrani" &&
                   (!q || b.name.toLowerCase().indexOf(q) !== -1);
        });

        if (brands.length === 0) {
            gridEl.innerHTML = "";
            showEmpty("Няма намерени марки.");
            return;
        }

        hideEmpty();
        gridEl.innerHTML = brands.map(function (b) {
            var modelsCount = b.models.length;
            var prodCount = totalProducts(b);
            var subtitle = modelsCount === 0
                ? "Очаквайте скоро"
                : modelsCount + " модела · " + prodCount + " продукта";
            return '' +
                '<a class="vb-card" href="vetrobrani.html?brand=' + encodeURIComponent(b.slug) + '">' +
                    '<span class="vb-card-name">' + escapeHtml(b.name) + '</span>' +
                    '<span class="vb-card-meta">' + escapeHtml(subtitle) + '</span>' +
                '</a>';
        }).join("");
    }

    /* ---------- Render: Models ---------- */

    function renderModels(brand, filterText) {
        var q = (filterText || "").trim().toLowerCase();
        var models = brand.models.filter(function (m) {
            return !q || m.name.toLowerCase().indexOf(q) !== -1;
        });

        if (models.length === 0) {
            gridEl.innerHTML = "";
            showEmpty(
                brand.models.length === 0
                    ? "За тази марка все още няма налични модели. Очаквайте скоро."
                    : "Няма намерени модели."
            );
            return;
        }

        hideEmpty();
        gridEl.innerHTML = models.map(function (m) {
            var countLabel = m.count > 0 ? m.count + " продукта" : "няма налични";
            return '' +
                '<div class="vb-card vb-card-model">' +
                    '<span class="vb-card-name">' + escapeHtml(m.name) + '</span>' +
                    '<span class="vb-card-meta">' + countLabel + '</span>' +
                '</div>';
        }).join("");
    }

    /* ---------- UI helpers ---------- */

    function showEmpty(msg) {
        emptyEl.textContent = msg;
        emptyEl.hidden = false;
    }

    function hideEmpty() {
        emptyEl.hidden = true;
        emptyEl.textContent = "";
    }

    function setHeader(mode, brand) {
        if (mode === "brands") {
            titleEl.textContent = "Ветробрани";
            breadcrumbEl.innerHTML = '<a href="index.html">Начало</a> · <a href="accessories.html">Автоаксесоари</a> · <span>Ветробрани</span>';
            backEl.hidden = true;
            searchEl.placeholder = "Търси марка…";
            document.title = "Ветробрани — TuningStoreParts";
        } else {
            titleEl.textContent = brand.name;
            breadcrumbEl.innerHTML = '<a href="index.html">Начало</a> · <a href="vetrobrani.html">Ветробрани</a> · <span>' + escapeHtml(brand.name) + '</span>';
            backEl.hidden = false;
            searchEl.placeholder = "Търси модел…";
            document.title = brand.name + " — Ветробрани | TuningStoreParts";
        }
    }

    /* ---------- Init ---------- */

    function render() {
        var slug = getParam("brand");

        if (!slug) {
            currentBrand = null;
            setHeader("brands");
            renderBrands(searchEl.value);
            return;
        }

        var brand = allBrands.find(function (b) { return b.slug === slug; });

        if (!brand) {
            currentBrand = null;
            setHeader("brands");
            showEmpty("Марката не е намерена.");
            gridEl.innerHTML = "";
            return;
        }

        currentBrand = brand;
        setHeader("brands", brand);
        setHeader("models", brand);
        renderModels(brand, searchEl.value);
    }

    function onSearch() {
        if (currentBrand) {
            renderModels(currentBrand, searchEl.value);
        } else {
            renderBrands(searchEl.value);
        }
    }

    function init() {
        titleEl = document.getElementById("vbTitle");
        breadcrumbEl = document.getElementById("vbBreadcrumb");
        gridEl = document.getElementById("vbGrid");
        searchEl = document.getElementById("vbSearch");
        backEl = document.getElementById("vbBack");
        emptyEl = document.getElementById("vbEmpty");

        if (!gridEl) return;

        searchEl.addEventListener("input", onSearch);

        fetch(DATA_URL)
            .then(function (r) {
                if (!r.ok) throw new Error("Не може да зареди " + DATA_URL);
                return r.json();
            })
            .then(function (data) {
                allBrands = (data.brands || []).slice().sort(function (a, b) {
                    return a.name.localeCompare(b.name, "bg");
                });
                render();
            })
            .catch(function (err) {
                console.error(err);
                showEmpty("Възникна грешка при зареждане на данните.");
            });
    }

    document.addEventListener("DOMContentLoaded", init);
})();