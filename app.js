const listEl = document.querySelector(".cards-list");
const select = document.querySelector("#category");

select.addEventListener("change", (e) => {
  getData(e.target.value);
});

const Bast_URL = "https://jsonbek.uz/api/products?style=";

async function getData(category = "comedy") {
  try {
    let response = await fetch(Bast_URL + category);
    if (!response.ok) {
      throw new Error("Xatolik bor: " + response.status);
    }

    let data = await response.json();
    console.log(data);
    updateUI(data);
    return data;
  } catch (error) {}
}
getData();

function updateUI(products) {
  listEl.innerHTML = "";
  products.forEach((product) => {
    const li = document.createElement("li");
    li.classList.add("cards-item");
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    const title = document.createElement("h2");
    title.textContent = product.title;
    const desc = document.createElement("p");
    desc.textContent = product.description;
    const price = document.createElement("span");
    price.textContent = product.price + " so'm";
    price.style.color = "green";
    const available = document.createElement("h4");
    available.textContent = product.available
      ? "Omborda bor"
      : "Omborda mavjud emas";
    const starsContainer = document.createElement("div");
    starsContainer.classList.add("stars");

    const rate = Math.floor(product.rate);
    for (let i = 0; i < rate; i++) {
      const starEl = document.createElement("span");
      starEl.classList.add("material-symbols-outlined");
      starEl.textContent = "star";
      starsContainer.appendChild(starEl);
    }

    li.append(img, title, desc, price, available, starsContainer);
    listEl.append(li);
  });
}
