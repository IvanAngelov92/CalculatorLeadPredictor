const revenueInput = document.querySelector("#revenue");
const orderValueInput = document.querySelector("#orderValue");
const leadResponseInput = document.querySelector("#leadResponse");
const prospectResponseInput = document.querySelector("#prospectResponse");
const currencySelect = document.querySelector("#currency");
const languageSelect = document.querySelector("#language");

const translations = {
  en: {
    language: "Language",
    currency: "Currency",
    campaignStart: "Campaign Start",
    campaignEnd: "Campaign End",
    totalRevenue: "Total Revenue",
    avgOrderValue: "Avg. Order Value",
    people: "people",
    prospects: "Prospects",
    leads: "Leads",
    customers: "Customers",
    leadResponseRate: "Lead Response Rate",
    prospectResponseRate: "Prospect Response Rate",
    month: "Month",
    english: "English",
    bulgarian: "Bulgarian",
    turkish: "Turkish",
    greek: "Greek",
    romanian: "Romanian",
    usd: "USD Dollar",
    eur: "EUR Euro",
    bgn: "BGN Lev"
  },
  bg: {
    language: "Език",
    currency: "Валута",
    campaignStart: "Начало на кампанията",
    campaignEnd: "Край на кампанията",
    totalRevenue: "Общ оборот",
    avgOrderValue: "Средна стойност на поръчка",
    people: "хора",
    prospects: "Контакти",
    leads: "Потенциални клиенти",
    customers: "Клиенти",
    leadResponseRate: "Процент отговори от потенциални клиенти",
    prospectResponseRate: "Процент отговори от контакти",
    month: "Месец",
    english: "Английски",
    bulgarian: "Български",
    turkish: "Турски",
    greek: "Гръцки",
    romanian: "Румънски",
    usd: "USD долар",
    eur: "EUR евро",
    bgn: "BGN лев"
  },
  tr: {
    language: "Dil",
    currency: "Para Birimi",
    campaignStart: "Kampanya Başlangıcı",
    campaignEnd: "Kampanya Bitişi",
    totalRevenue: "Toplam Gelir",
    avgOrderValue: "Ortalama Sipariş Tutarı",
    people: "kişi",
    prospects: "Adaylar",
    leads: "Potansiyel Müşteriler",
    customers: "Müşteriler",
    leadResponseRate: "Potansiyel Müşteri Yanıt Oranı",
    prospectResponseRate: "Aday Yanıt Oranı",
    month: "Ay",
    english: "İngilizce",
    bulgarian: "Bulgarca",
    turkish: "Türkçe",
    greek: "Yunanca",
    romanian: "Rumence",
    usd: "USD Dolar",
    eur: "EUR Euro",
    bgn: "BGN Leva"
  },
  el: {
    language: "Γλώσσα",
    currency: "Νόμισμα",
    campaignStart: "Έναρξη καμπάνιας",
    campaignEnd: "Λήξη καμπάνιας",
    totalRevenue: "Συνολικά έσοδα",
    avgOrderValue: "Μέση αξία παραγγελίας",
    people: "άνθρωποι",
    prospects: "Επαφές",
    leads: "Πιθανές ευκαιρίες",
    customers: "Πελάτες",
    leadResponseRate: "Ποσοστό απόκρισης πιθανών πελατών",
    prospectResponseRate: "Ποσοστό απόκρισης επαφών",
    month: "Μήνας",
    english: "Αγγλικά",
    bulgarian: "Βουλγαρικά",
    turkish: "Τουρκικά",
    greek: "Ελληνικά",
    romanian: "Ρουμανικά",
    usd: "Δολάριο USD",
    eur: "Ευρώ EUR",
    bgn: "Λεβ BGN"
  },
  ro: {
    language: "Limbă",
    currency: "Monedă",
    campaignStart: "Începutul campaniei",
    campaignEnd: "Sfârșitul campaniei",
    totalRevenue: "Venit total",
    avgOrderValue: "Valoarea medie a comenzii",
    people: "persoane",
    prospects: "Prospecți",
    leads: "Lead-uri potențiale",
    customers: "Clienți",
    leadResponseRate: "Rata de răspuns a lead-urilor",
    prospectResponseRate: "Rata de răspuns a prospecților",
    month: "Luna",
    english: "Engleză",
    bulgarian: "Bulgară",
    turkish: "Turcă",
    greek: "Greacă",
    romanian: "Română",
    usd: "Dolar USD",
    eur: "Euro EUR",
    bgn: "Leva BGN"
  }
};

let currentLanguage = "en";

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "en";
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[currentLanguage][key];
  });

  document.querySelectorAll("[data-i18n-option]").forEach((option) => {
    const key = option.dataset.i18nOption;
    option.textContent = translations[currentLanguage][key];
  });

  document.querySelectorAll("[data-i18n-chart]").forEach((element) => {
    element.textContent = `${element.dataset.i18nChart} ${translations[currentLanguage].people}`;
  });

  calculate();
}

const formatNumber = (value) => {
  if (!Number.isFinite(value)) return "0";
  const locales = {
    en: "en-US",
    bg: "bg-BG",
    tr: "tr-TR",
    el: "el-GR",
    ro: "ro-RO"
  };
  const locale = locales[currentLanguage] || "en-US";
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: value < 100 ? 1 : 0
  }).format(value);
};

function setRangeFill(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const value = Number(input.value);
  const percentage = ((value - min) / (max - min)) * 100;
  input.style.setProperty("--value", `${percentage}%`);
  input.setAttribute("aria-valuenow", String(value));
}

function calculate() {
  const revenue = Math.max(0, Number(revenueInput.value) || 0);
  const orderValue = Math.max(0.01, Number(orderValueInput.value) || 0.01);
  const leadRate = Math.max(0.01, Number(leadResponseInput.value) || 1);
  const prospectRate = Math.max(0.01, Number(prospectResponseInput.value) || 1);

  // Formula 01
  const customersExact = revenue / orderValue;
  // Formula 02
  const leadsExact = customersExact * 100 / leadRate;
  // Formula 03
  const prospectsExact = leadsExact * 100 / prospectRate;

  const customers = Math.ceil(customersExact);
  const leads = Math.ceil(leadsExact);
  const prospects = Math.ceil(prospectsExact);

  document.querySelector("#customers").textContent = formatNumber(customers);
  document.querySelector("#leads").textContent = formatNumber(leads);
  document.querySelector("#prospects").textContent = formatNumber(prospects);
  document.querySelector("#leadRate").textContent = `${leadRate.toFixed(0)}%`;
  document.querySelector("#prospectRate").textContent = `${prospectRate.toFixed(0)}%`;
  document.querySelector("#customerRate").textContent =
    `${prospects ? ((customers / prospects) * 100).toFixed(0) : 0}%`;

  document.querySelector("#leadResponseOutput").textContent = `${leadRate.toFixed(2)}%`;
  document.querySelector("#prospectResponseOutput").textContent = `${prospectRate.toFixed(2)}%`;

  setRangeFill(leadResponseInput);
  setRangeFill(prospectResponseInput);

  const customerProgress = leads ? Math.min(100, (customers / leads) * 100) : 0;
  const leadProgress = prospects ? Math.min(100, (leads / prospects) * 100) : 0;
  document.querySelector("#customerProgress").style.width = `${customerProgress}%`;
  document.querySelector("#leadProgress").style.width = `${leadProgress}%`;
  document.querySelector("#prospectProgress").style.width = "100%";

  renderChart(customers, leads, prospects);
}

function renderChart(customers, leads, prospects) {
  const barsContainer = document.querySelector("#bars");
  const maximum = Math.max(120, prospects, leads, customers);
  const chartMaximum = Math.ceil(maximum / 20) * 20;
  const rows = [
    { label: "1", value: prospects, type: "prospect" },
    { label: "2", value: leads, type: "lead" },
    { label: "3", value: customers, type: "customer" }
  ];

  barsContainer.innerHTML = rows.map((row) => {
    const width = chartMaximum ? Math.min(100, (row.value / chartMaximum) * 100) : 0;
    const showTip = row.type === "lead";
    const text = translations[currentLanguage];
    const tip = showTip
      ? `<div class="chart-tip"><strong>${text.month} #3</strong>${text.prospects}: ${formatNumber(prospects)}<br>${text.leads}: ${formatNumber(leads)}<br>${text.customers}: ${formatNumber(customers)}</div>`
      : "";
    return `
      <div class="bar-row">
        <span class="bar-label">${row.label}</span>
        <div class="bar-track" style="flex-basis:${width}%">${tip}</div>
      </div>`;
  }).join("");

  barsContainer.querySelectorAll(".bar-row").forEach((row, index) => {
    row.style.flexBasis = `${45 - index * 7}px`;
  });
}

currencySelect.addEventListener("change", () => {
  const symbol = currencySelect.value;
  document.querySelectorAll(".symbol").forEach((element) => {
    element.textContent = symbol;
  });
});

languageSelect.addEventListener("change", () => {
  applyLanguage(languageSelect.value);
});

[revenueInput, orderValueInput, leadResponseInput, prospectResponseInput]
  .forEach((input) => input.addEventListener("input", calculate));

applyLanguage(languageSelect.value);
