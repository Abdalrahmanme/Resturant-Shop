// Food card

let container = document.querySelector(".foods");
let listOfSells = document.querySelector(".sell-container .list");
let empty = document.querySelector(".empty");
let total = document.querySelector(".sell-container .total span:nth-child(2)");
let button = document.querySelector(".confirm");
let buttonCon = document.querySelector(".sell-confimation button")

buttonCon.onclick = function () {
  window.location.reload()
}

let sells = {
  one: {
    name: "Waffle",
    price: 6.5,
    count: 0,
  },
  two: {
    name: "Crème Brûlée",
    price: 7,
    count: 0,
  },
  three: {
    name: "Macaron",
    price: 8,
    count: 0,
  },
  four: {
    name: "Tiramisu",
    price: 5.5,
    count: 0,
  },
  five: {
    name: "Baklava",
    price: 4,
    count: 0,
  },
  six: {
    name: "Pie",
    price: 5,
    count: 0,
  },
  seven: {
    name: "Cake",
    price: 4.5,
    count: 0,
  },
  eight: {
    name: "Brownie",
    price: 4.5,
    count: 0,
  },
  nine: {
    name: "Panna Cotta",
    price: 6.5,
    count: 0,
  },
};

fetch("./data.json")
  .then((data) => {
    return data.json();
  })
  .then((data) => {
    let html = data.map((item, index) => {
      return `
      <div class="food" data-number="${index}">
        <div class="top">
          <div class="image">
            <img src="${item.image.desktop}"/>
          </div>
          <div class="cart">
            <img src="imgs/icon-add-to-cart.svg" alt=""/>
            <span>Add to Cart</span>
          </div>
        </div>
        <div class="description">
          <h3>${item.category}</h3>
          <p>${item.name}</p>
          <div class="price">$${item.price}</div>
        </div>
      </div>
      `;
    });

    container.innerHTML = html.join("");
    let sellButton = document.querySelectorAll(".cart:not(.active)");
    let counter = {
      one: 1,
      two: 1,
      three: 1,
      four: 1,
      five: 1,
      six: 1,
      seven: 1,
      eight: 1,
      nine: 1,
    };

    function addElement(obj, ul, total) {
      let list = [];
      let totalPrice = 0;
      for (let i = 0; i < Object.keys(obj).length; i++) {
        let name = Object.keys(obj)[i];
        if (sells[name].count > 0) {
          list.push(`
              <li>
                <div class="desc">
                  <p>${sells[name].name}</p>
                  <div>
                    <span>${sells[name].count}x</span>
                    <span class="real-price">@$${sells[name].price}</span>
                    <span class="total">$${
                      sells[name].price * sells[name].count
                    }</span>
                  </div>
                </div>
                <img src="imgs/icon-remove-blacksvg.svg" alt="" />
              </li>
            `);
          totalPrice += sells[name].price * sells[name].count;
        }
      }

      if (list.length === 0) {
        empty.style.display = "block";
      } else {
        empty.style.display = "none";
      }
      ul.innerHTML = list.join("");
      total.innerHTML = `$${totalPrice}`;
    }

    sellButton.forEach((e) => {
      e.addEventListener("click", (_) => {
        if (!e.classList.contains("active")) {
          e.classList.add("active");
          e.innerHTML = `
          <div class="active">
            <div class="image increment">
              <img src="imgs/white-increment.svg" alt="" class="white increment" />
              <img src="imgs/red-increment.svg" alt="" class="red increment" />
            </div>
            <span>1</span>
            <div class="image">
              <img
                src="imgs/icon-decrement-quantity.svg"
                alt=""
                class="white decrement"
              />
              <img src="imgs/red-decrement.svg" alt="" class="red decrement" />
            </div>
          </div>`;

          sells[
            Object.keys(sells)[
              e.parentElement.parentElement.getAttribute("data-number")
            ]
          ].count++;
          addElement(sells, listOfSells, total);
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("increment")) {
        let oldParent =
          e.target.parentElement.parentElement.parentElement.parentElement
            .parentElement;
        let span = e.target.parentElement.nextElementSibling;

        counter[Object.keys(counter)[oldParent.getAttribute("data-number")]]++;
        span.innerHTML =
          counter[Object.keys(counter)[oldParent.getAttribute("data-number")]];
        sells[Object.keys(sells)[oldParent.getAttribute("data-number")]]
          .count++;
        addElement(sells, listOfSells, total);
      } else if (e.target.classList.contains("decrement")) {
        let oldParent =
          e.target.parentElement.parentElement.parentElement.parentElement
            .parentElement;
        let parent = e.target.parentElement.parentElement.parentElement;
        let span = e.target.parentElement.previousElementSibling;

        if (
          counter[Object.keys(counter)[oldParent.getAttribute("data-number")]] >
          1
        ) {
          counter[
            Object.keys(counter)[oldParent.getAttribute("data-number")]
          ]--;
          span.innerHTML =
            counter[
              Object.keys(counter)[oldParent.getAttribute("data-number")]
            ];
          sells[Object.keys(sells)[oldParent.getAttribute("data-number")]]
            .count--;
          addElement(sells, listOfSells, total);
        } else {
          parent.classList.remove("active");
          parent.innerHTML = `
              <img src="imgs/icon-add-to-cart.svg" alt="" />
              <span>Add to Cart</span>
          `;
          sells[Object.keys(sells)[oldParent.getAttribute("data-number")]]
            .count--;
          addElement(sells, listOfSells, total);
        }
      }
    });

    // Sell Confirmation

    button.addEventListener("click", (_) => {
      let sellConfirmation = document.querySelector(".sell-confimation");
      let ul = document.querySelector(".sell-confimation ul");
      let total = document.querySelector(
        ".sell-confimation div.total span:nth-child(2)"
      );

      let list = [];
      let totalPrice = 0;
      for (let i = 0; i < Object.keys(sells).length; i++) {
        let name = Object.keys(sells)[i];
        if (sells[name].count > 0) {
          list.push(`
              <li>
                <img src="${data[i].image.desktop}" alt="" />
                <div class="order">
                  <div class="desc">
                    <p>${sells[name].name}</p>
                    <div>
                      <span>${sells[name].count}x</span>
                      <span class="real-price">@$${sells[name].price}</span>
                    </div>
                  </div>
                  <span class="total">$${
                    sells[name].price * sells[name].count
                  }</span>
                </div>
              </li>
            `);
          totalPrice += sells[name].price * sells[name].count;
        }
      }

      if (list.length > 0) {
        sellConfirmation.style.display = "block";
        total.innerHTML = `$${totalPrice}`;
        ul.innerHTML = list.join("");
      }
    });
  });
