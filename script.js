
function checkMedicine() {

    const medicine = document.getElementById("medicine").value;
    const colour = document.getElementById("medicineColour").value;
    const result = document.getElementById("result");

    if (medicine === "" || colour === "") {
        result.innerText = "Please enter medicine details!";
        result.style.backgroundColor = "#fff3cd";
        result.style.color = "#856404";
    }

    else if (colour === "green") {
        result.innerText = "Demo Result: Safe to Administer";
        result.style.backgroundColor = "#d4edda";
        result.style.color = "#155724";
    }

    else if (colour === "yellow") {
        result.innerText = "Demo Result: Warning";
        result.style.backgroundColor = "#fff3cd";
        result.style.color = "#856404";
    }

    else if (colour === "red") {
        result.innerText = "Demo Result: Mismatch / Medicine Unsafe";
        result.style.backgroundColor = "#f8d7da";
        result.style.color = "#721c24";
    }
}
