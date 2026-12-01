/* ============================================================
   TUNINGSTOREPARTS — CALCULATOR
   ----------------------------------------
   1. Quick calculator (index.html) → redirect към calculator.html
   2. Full calculator (calculator.html) → единен формуляр + оценка
   ============================================================ */

(function () {
    "use strict";

    /* ============================================================
       1. QUICK CALCULATOR (index.html)
       ============================================================ */

    function initQuickCalculator() {
        var form = document.getElementById("quickCalculator");
        if (!form) return;

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            var getVal = function (id) {
                var el = document.getElementById(id);
                return el ? (el.value || "").trim() : "";
            };

            var make = getVal("qc-make");
            var model = getVal("qc-model");
            var year = getVal("qc-year");
            var condition = getVal("qc-condition");

            if (!make || !model || !year || !condition) {
                alert("Моля, попълнете всички задължителни полета.");
                return;
            }

            /* Събери компоненти */
            var components = [];
            form.querySelectorAll('input[name="components"]:checked').forEach(function (cb) {
                components.push(cb.value);
            });

            /* Пренасочи към пълния калкулатор с всички данни */
            var params = new URLSearchParams();
            params.set("make", make);
            params.set("model", model);
            params.set("year", year);
            params.set("condition", condition);
            if (components.length) {
                params.set("components", components.join(","));
            }

            window.location.href = "calculator.html?" + params.toString();
        });
    }

    /* ============================================================
       2. FULL CALCULATOR (calculator.html)
       ============================================================ */

    function calculatePrice(data) {
        var base = 200;

        /* Добавка по година */
        var year = parseInt(data.year, 10);
        if (!isNaN(year)) {
            if (year >= 2015) base += 800;
            else if (year >= 2010) base += 500;
            else if (year >= 2005) base += 300;
            else if (year >= 2000) base += 150;
            else if (year >= 1995) base += 60;
        }

        /* Добавка по състояние */
        var cond = data.condition || "";
        if (cond === "В движение") base += 400;
        else if (cond === "Не е в движение") base += 150;
        else if (cond === "Катастрофирал") base += 50;
        else if (cond === "За части") base += 100;
        else if (cond === "За скрап") base += 0;

        /* Добавка по компоненти */
        var componentBonus = {
            engine: 180,
            transmission: 120,
            catalytic: 90,
            battery: 40,
            wheels: 80,
            tires: 40,
            interior: 60,
            documents: 100,
            other: 30
        };

        var components = data.components || [];
        components.forEach(function (c) {
            base += componentBonus[c] || 0;
        });

        /* Диапазон ±15% */
        var min = Math.round(base * 0.85);
        var max = Math.round(base * 1.15);

        /* Закръгляне на 10 */
        min = Math.round(min / 10) * 10;
        max = Math.round(max / 10) * 10;

        return { min: min, max: max };
    }

    function validateForm(form) {
        var requiredFields = form.querySelectorAll("input[required], select[required]");
        var isValid = true;
        var firstInvalid = null;

        requiredFields.forEach(function (field) {
            /* Чекбоксове не са задължителни */
            if (field.type === "checkbox") return;

            var value = (field.value || "").trim();
            if (!value) {
                field.style.borderColor = "#b0413d";
                field.style.boxShadow = "0 0 0 3px rgba(176, 65, 61, 0.15)";
                if (!firstInvalid) firstInvalid = field;
                isValid = false;
            } else {
                field.style.borderColor = "";
                field.style.boxShadow = "";
            }
        });

        if (!isValid && firstInvalid) {
            firstInvalid.focus();
            firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        return isValid;
    }

    function collectData(form) {
        var data = {};

        form.querySelectorAll("input, select, textarea").forEach(function (field) {
            if (!field.name) return;

            if (field.type === "checkbox") {
                if (!data[field.name]) data[field.name] = [];
                if (field.checked) {
                    data[field.name].push(field.value);
                }
            } else if (field.type === "file") {
                /* Игнорираме — тук няма upload */
            } else {
                data[field.name] = (field.value || "").trim();
            }
        });

        return data;
    }

    function showResult(result) {
        var resultPanel = document.getElementById("calc-result");
        var submitWrap = document.getElementById("calc-submit-wrap");

        if (resultPanel) {
            resultPanel.hidden = false;
            document.getElementById("result-min").textContent = result.min.toLocaleString("bg-BG");
            document.getElementById("result-max").textContent = result.max.toLocaleString("bg-BG");
        }
        if (submitWrap) {
            submitWrap.style.display = "none";
        }

        /* Scroll до резултата */
        if (resultPanel) {
            resultPanel.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }

    function prefillFromURL(form) {
        var params = new URLSearchParams(window.location.search);

        var set = function (id, value) {
            var el = document.getElementById(id);
            if (el && value) {
                el.value = value;
            }
        };

        set("c-make", params.get("make"));
        set("c-model", params.get("model"));
        set("c-year", params.get("year"));
        set("c-condition", params.get("condition"));

        /* Компоненти */
        var comp = params.get("components");
        if (comp) {
            var values = comp.split(",");
            form.querySelectorAll('input[name="components"]').forEach(function (cb) {
                if (values.indexOf(cb.value) !== -1) {
                    cb.checked = true;
                }
            });
        }
    }

    function initFullCalculator() {
        var form = document.getElementById("fullCalculator");
        if (!form) return;

        /* Prefill от URL */
        prefillFromURL(form);

        /* Submit */
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            if (!validateForm(form)) return;

            var data = collectData(form);
            var result = calculatePrice(data);

            showResult(result);

            /* Demo: логваме в конзолата */
            console.log("Calculator data:", data);
            console.log("Calculator result:", result);
        });

        /* Премахни червения бордер при писане */
        form.addEventListener("input", function (e) {
            if (e.target.matches("input, select, textarea")) {
                e.target.style.borderColor = "";
                e.target.style.boxShadow = "";
            }
        });
    }

    /* ============================================================
       INIT
       ============================================================ */

    document.addEventListener("DOMContentLoaded", function () {
        initQuickCalculator();
        initFullCalculator();
    });

})();