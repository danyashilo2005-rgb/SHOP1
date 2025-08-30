import './Style.css'


const buttons = document.querySelectorAll<HTMLButtonElement>(".buy");

const basketElement = document.querySelector<HTMLElement>(".basket");

let basket = Number(localStorage.getItem("basket")) || 0;
if (basketElement) {
  basketElement.textContent = basket.toString();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    basket++;
    if (basketElement) {
      basketElement.textContent = basket.toString();
    }

    localStorage.setItem("basket", basket.toString());
  });
});

const clearBasket = document.querySelector<HTMLButtonElement>(".clear-basket");

clearBasket?.addEventListener("click", function () {
  if (basketElement) {
    basketElement.textContent = "0";
    basket = 0;
    localStorage.removeItem("basket");
  }
});