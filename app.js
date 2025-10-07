// ✅ Dummy data for properties (no backend needed)
const dummyPlots = [
  {
    city: "Karachi",
    area: "DHA Phase 6",
    price: "25,000,000 PKR",
    size: "500 sq yards",
  },
  {
    city: "Lahore",
    area: "Bahria Town",
    price: "15,000,000 PKR",
    size: "400 sq yards",
  },
  {
    city: "Islamabad",
    area: "G-11",
    price: "30,000,000 PKR",
    size: "600 sq yards",
  },
  {
    city: "Karachi",
    area: "Gulshan-e-Iqbal",
    price: "18,000,000 PKR",
    size: "300 sq yards",
  },
];

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-search");
const resultsContainer = document.getElementById("results-container");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const city = cityInput.value.trim().toLowerCase();
  if (!city) return;

  resultsContainer.innerHTML = "<p class='p-4'>🔍 Searching...</p>";

  // ✅ Filter results from dummy data
  const filtered = dummyPlots.filter(
    (p) => p.city.toLowerCase() === city
  );

  // ✅ Display results
  if (filtered.length > 0) {
    resultsContainer.innerHTML = filtered
      .map(
        (p) => `
        <div class="p-4 border border-gray-300 rounded-lg shadow-md bg-white mb-4">
          <h3 class="font-bold text-lg text-blue-700">${p.area}</h3>
          <p><strong>City:</strong> ${p.city}</p>
          <p><strong>Price:</strong> ${p.price}</p>
          <p><strong>Size:</strong> ${p.size}</p>
        </div>`
      )
      .join("");
  } else {
    resultsContainer.innerHTML = `<p class='p-4 text-gray-600'>❌ No plots found for "<b>${city}</b>".</p>`;
  }
});
