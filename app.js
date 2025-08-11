const Bast_URL = "https://jsonbek.uz/api/posts?style=comedy";

async function getData(category = "comedy") {
  try {
    let response = await fetch(Bast_URL + category);
    if (!response.ok) {
      throw new Error("Xatolik bor: " + response.status);
    }

    let data = await response.json();
    return data;
  } catch (error) {}
}
getData();
