function getCurrentLocation() {
    let coordinate = {longitude: -106.647034, latitude: 52.146973};
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
            coordinate = pos.coords
        })
    }

    return coordinate;
}


async function getWeather() {
    const coordinate = getCurrentLocation()
    const {latitude, longitude} = coordinate;
    
    const params = {
        "latitude": latitude,
        "longitude": longitude,
        "hourly": "temperature_2m",
        "models": "gem_seamless",
    };

    const baseUrl = `https://api.open-meteo.com/v1/forecast?latitude=${params.latitude}&longitude=${params.longitude}&hourly=${"temperature_2m"}&models=${"gem_seamless"}`;

    try {
        const request = await fetch(baseUrl);
        const response = await request.json()
        console.log("successfull")
        console.log(response)

    } catch (error) {

        console.log("error")
        console.log(error)
    }
}

window.onload = async () => {
    const res = await getWeather()
    // console.log(res.body)
}