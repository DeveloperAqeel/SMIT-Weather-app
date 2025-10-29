function cheack() {

    let userCity = document.getElementById("userCity").value

    let url = `https://api.weatherapi.com/v1/current.json?key=a0cf5634089c42beb6f153243252810&q=`

    fetch(url + userCity)
        .then(function (risponse) {
            return risponse.json()
        }).then(function (Data) {
            document.getElementById("h1").innerHTML = `<img src="${Data.current.condition.icon}"><h1> ${Data.current.temp_c} </h1>`
            document.getElementById("result").innerHTML = `<h3>City Name&nbsp;:&nbsp;</h3><h2>${Data.location.name}</h2><br>
            <h3>Country&nbsp;:&nbsp;</h3><h2>${Data.location.country}</h2><br>
            <h3>Condition/Weather type&nbsp;:&nbsp;</h3><h2>${Data.current.condition.text}</h2><br>
            <h3>Humidity&nbsp;:&nbsp;</h3><h2>${Data.current.humidity}</h2><br>
            <h3>Wind Speed&nbsp;:&nbsp;</h3><h2>${Data.current.wind_kph}</h2><br>
            <h3>Last Updated&nbsp;:&nbsp;</h3><h2>${Data.current.last_updated}</h2><br>`
            document.querySelectorAll("h2").style.display = "inline-block";

        })
        .catch(function (error) {
            alert(`An Issues in ${error}`)
        })


}

