let list = [];

const input = document.getElementById("myInput");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

btn.onclick = function () {
    const value = input.value.trim();

    if (value === "") {
        alert("Boş buraxma.");
        return;
    }

    list.push(value);
    renderList();
    input.value = "";
};

function renderList() {
    output.innerHTML = "";

    list.forEach(item => {
        const p = document.createElement("p");
        p.textContent = item;
        output.appendChild(p);
    });
}
