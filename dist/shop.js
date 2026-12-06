const checkoutUrl = window.storeConfig.checkoutUrl;
const order = document.getElementById("order");
const pay = document.getElementById("pay");

document.getElementById("buy").addEventListener("click", () => order.showModal());

try {
  const url = new URL(checkoutUrl);
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("Invalid checkout URL");
  pay.href = url.href;
} catch {
  pay.removeAttribute("href");
  pay.setAttribute("aria-disabled", "true");
  pay.textContent = "Compra temporariamente indisponível";
  pay.classList.add("disabled");
}
