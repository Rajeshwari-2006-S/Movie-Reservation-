function bookMovie() {
    let name = document.getElementById("name").value;
    let moviePrice = document.getElementById("movie").value;
    let movieName = document.getElementById("movie").selectedOptions[0].text;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let seats = document.getElementById("seats").value;
    let result = document.getElementById("result");

    if (name === "" || moviePrice === "" || date === "" || time === "" || seats === "") {
        result.innerHTML = "❌ Please fill all details";
        result.style.color = "red";
        return;
    }

    let totalAmount = moviePrice * seats;

    result.style.color = "lightgreen";
    result.innerHTML = `
        ✅ <b>Booking Successful!</b><br><br>
        Name: ${name}<br>
        Movie: ${movieName}<br>
        Date: ${date}<br>
        Time: ${time}<br>
        Seats: ${seats}<br>
        Total Amount: ₹${totalAmount}
    `;
}
