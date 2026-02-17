
async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
    const errorDiv = document.getElementById("error");
    const resultDiv = document.getElementById("result");

    errorDiv.innerText = "";
    resultDiv.style.display = "none";

    if (!city) {
        errorDiv.innerText = "Please enter a city name";
        return;
    }

    try {

        // Using free API (no key required)
        const response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        const data = await response.json();

        if (!data.current_condition) {
            errorDiv.innerText = "City not found!";
            return;
        }

        const current = data.current_condition[0];

        document.getElementById("city").innerText = city.toUpperCase();
        document.getElementById("temp").innerText = current.temp_C + "°C";
        document.getElementById("condition").innerText =
            "Condition: " + current.weatherDesc[0].value;

        document.getElementById("humidity").innerText =
            "Humidity: " + current.humidity + "%";

        document.getElementById("wind").innerText =
            "Wind: " + current.windspeedKmph + " km/h";

        resultDiv.style.display = "block";

    } catch (error) {
        errorDiv.innerText = "Unable to fetch weather data.";
    }
}
