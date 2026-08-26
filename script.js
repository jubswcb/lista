const valores = [
    "Anakin Skywalker",
    "Darth Vader",
    "Luke Skywalker",
    "Padmé Amidala",
    "R2-D2",
    "C3-PO",
    "Han Solo",
    "Obi-Wan Kenobi",
    "Ahsoka Tano",
    "Rey Skywalker"
];

const lista = document.getElementById("lista");

valores.forEach((valor, index) => {
const item = document.createElement("li");

    item.textContent = valor;
    
    if (index % 2 === 0){
        item.style.backgroundColor = "#9c50b9"
    }else{
        item.style.backgroundColor = "#6e4ac4"
    }

    lista.appendChild(item);
}

);