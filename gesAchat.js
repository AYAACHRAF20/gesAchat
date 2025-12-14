const productName = document.getElementById("productName");
const productQty = document.getElementById("productQty");
const addBtn = document.getElementById("addBtn");
const productList = document.getElementById("productList");
const emptyMsg = document.getElementById("emptyMsg");
const totalSpan = document.getElementById("total");

function updateTotal() {
    let total=0;
    const items = productList.children;

    for (let i = 0; i < items.length; i++) {
        const qtySpan = items[i].querySelector(".qty");
        total += Number(qtySpan.textContent);
    }

    totalSpan.textContent = total;

    if (items.length === 0) {
        emptyMsg.classList.remove("hidden");
    }
}

addBtn.addEventListener("click", function () {

    const name = productName.value;
    const qty = Number(productQty.value);

    if (name === "" || qty <= 0) {
        return;
    }

    emptyMsg.classList.add("hidden");

    const li = document.createElement("li");

    const nameSpan = document.createElement("span");
    nameSpan.textContent = name + " ";

    const qtySpan = document.createElement("span");
    qtySpan.textContent = qty;
    qtySpan.classList.add("qty");

    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";

    const minusBtn = document.createElement("button");
    minusBtn.textContent = "-";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Supprimer";

    plusBtn.addEventListener("click", function () {
        qtySpan.textContent = Number(qtySpan.textContent) + 1;
        updateTotal();
    });

    minusBtn.addEventListener("click", function () {
        if (Number(qtySpan.textContent) > 1) {
            qtySpan.textContent = Number(qtySpan.textContent) - 1;
            updateTotal();
        }
    });

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateTotal();
    });

    li.appendChild(nameSpan);
    li.appendChild(qtySpan);
    li.appendChild(plusBtn);
    li.appendChild(minusBtn);
    li.appendChild(deleteBtn);

    productList.appendChild(li);

    updateTotal();

    productName.value = "";
    productQty.value = "";
});
