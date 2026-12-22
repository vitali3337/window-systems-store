(() => {
  const catalog = document.getElementById("catalog");
  if (!catalog) return;

  const data = {
    v2: {
      name: "MACO Multi Matic FULL V2",
      heights: ["470–800","800–1250","900–1350","1250–1500","1500–1750","1751–2000","2001–2250"],
      widths: ["220–320","320–400","400–600","600–800","800–1050"],
      prices: [
        [21.25,21.11,21.37,21.80,26.41],
        [24.37,24.23,24.49,24.92,29.53],
        [24.62,24.48,24.74,25.17,29.78],
        [25.94,25.80,26.06,26.49,31.10],
        [27.97,27.83,28.09,28.52,33.13],
        [32.06,31.92,32.18,32.61,37.22],
        [34.64,34.50,34.76,35.19,39.80]
      ]
    },
    is: {
      name: "MACO Multi Matic FULL i.S.",
      heights: ["470–800","800–1250","900–1350","1250–1500","1500–1750","1750–2250"],
      widths: ["220–320","320–400","400–600","600–800","800–1050","1050–1300"],
      prices: [
        [18.08,20.36,22.33,22.54,25.29,21.68],
        [25.20,24.78,25.34,25.55,28.30,27.73],
        [25.94,25.52,25.59,25.80,27.48,27.98],
        [26.48,26.06,26.62,26.83,28.51,29.01],
        [28.82,28.40,28.96,29.17,30.85,31.35],
        [32.89,32.47,33.03,33.24,34.92,35.42]
      ]
    }
  };

  catalog.insertAdjacentHTML("afterend", `
    <section class="maco-section" id="macoCalculator">
      <div class="maco-inner">
        <div class="maco-eyebrow">WINDOW SYSTEMS / PROFESSIONAL HARDWARE</div>
        <div class="maco-heading">
          <div>
            <h2>MACO <em>Multi Matic</em></h2>
            <p>Подбор комплекта оконной фурнитуры по размерам створки.</p>
          </div>
          <div class="maco-logo">MACO</div>
        </div>

        <div class="maco-calculator">
          <div class="maco-form">
            <label>СЕРИЯ ФУРНИТУРЫ</label>
            <select id="macoSeries">
              <option value="v2">MACO Multi Matic FULL V2</option>
              <option value="is">MACO Multi Matic FULL i.S.</option>
            </select>

            <label>ВЫСОТА СТВОРКИ, ММ</label>
            <select id="macoHeight"></select>

            <label>ШИРИНА СТВОРКИ, ММ</label>
            <select id="macoWidth"></select>

            <div class="maco-note">
              * Стоимость комплекта без ответных планок.
              Размеры выбираются по диапазонам прайса поставщика.
            </div>
          </div>

          <div class="maco-result">
            <div class="maco-result-label">РАСЧЁТНАЯ РОЗНИЧНАЯ СТОИМОСТЬ</div>
            <div class="maco-price" id="macoPrice">—</div>
            <div class="maco-margin">В цену включена наценка 30%</div>
            <div class="maco-divider"></div>
            <div class="maco-detail" id="macoDetail">Выберите параметры створки</div>
            <div class="maco-source">Прайс поставщика от 21.07.2025</div>
          </div>
        </div>
      </div>
    </section>
  `);

  const series = document.getElementById("macoSeries");
  const height = document.getElementById("macoHeight");
  const width = document.getElementById("macoWidth");
  const price = document.getElementById("macoPrice");
  const detail = document.getElementById("macoDetail");

  function fillOptions(select, values) {
    select.innerHTML = values.map((v,i) =>
      `<option value="${i}">${v} мм</option>`
    ).join("");
  }

  function calculate() {
    const item = data[series.value];
    const h = Number(height.value);
    const w = Number(width.value);
    const purchase = item.prices[h][w];
    const retail = Math.round((purchase * 1.30 + Number.EPSILON) * 100) / 100;

    price.textContent = retail.toFixed(2);
    detail.textContent =
      `${item.name} · Высота ${item.heights[h]} мм · Ширина ${item.widths[w]} мм`;
  }

  function updateSeries() {
    const item = data[series.value];
    fillOptions(height,item.heights);
    fillOptions(width,item.widths);
    calculate();
  }

  series.addEventListener("change",updateSeries);
  height.addEventListener("change",calculate);
  width.addEventListener("change",calculate);

  updateSeries();
})();
