/* ============================================================
   TUNINGSTOREPARTS — SITE CONFIG
   ----------------------------------------
   ЕДИНСТВЕНАТА настройка, която управлява
   дали фоновата снимка (колата) съществува.
   ----------------------------------------
   showBackground: true   → колата се вижда
   showBackground: false  → колата изчезва, нищо не се чупи
   ============================================================ */

const SITE_CONFIG = {
    /* MASTER SWITCH за фоновата снимка */
    showBackground: true,

    /* Път до снимката (спрямо index.html) */
    backgroundImage: "assets/images/scrap.png",

    /* Сайт данни */
    siteName: "TuningStoreParts",
    slogan: "Дай цена на старата си кола. Намери част за следващата.",

    /* Контакти — за footer и по-късно за contact.html */
    contacts: {
        phone: "+359 000 000 000",
        email: "info@tuningstoreparts.bg"
    }
};