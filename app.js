const api = 'c14c7c33dac94fb8892112011251912'
const inp = document.getElementById('inp')
const checkBtn = document.getElementById('checkBtn')
const result = document.getElementById('result')
const icon = document.getElementById('icon')

async function checkWeather(city){
    try{
        result.innerHTML = `<div class='loader'></div>`
        icon.innerHTML = ''
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${api}&q=${city}&aqi=no`)
        if(!response.ok){
            if(response.status === 400 || response.status === 401){
                throw new Error('Invalid city')
            }
            throw new Error('Invalid network response')
        }   
        const data = await response.json()
        result.innerHTML = `
            <div class='r1'>
                <span class='rCity'>${data.location.name}, ${data.location.country}</span>
                <span class='rTemp'>${data.current.temp_c} °C</span>
            </div>
            <div class='r2'>
                <span class='rCond'><b>Condition:</b> ${data.current.condition.text}</span>
                <span class='rWind'><b>Wind:</b> ${data.current.wind_kph} km/h</span>
                <span class='rHumid'><b>Humidity:</b> ${data.current.humidity}%</span>
            </div>
            `
        icon.innerHTML = `<img src="https:${data.current.condition.icon}" alt="Weather Image">`
    } catch(error){
        icon.innerHTML = ''
        result.innerHTML = `<span class='error'>${error.message}</span>`
    }
}

checkBtn.onclick = function(){
    const inpVal = inp.value.trim()
    if(!inpVal){
        alert('City cannot be empty')
        return
    } 
    checkWeather(inpVal)
    inp.value = ''
}

inp.onkeydown = function(event){
    if(event.key === 'Enter'){
        checkBtn.click()
    }
}



