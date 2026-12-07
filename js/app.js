function submitOnClick(){
    let place = document.getElementById("searchBar").value;
    fetchData(place);
}

function fetchData(place){
    let weatherReport;
    fetch(`https://api.weatherapi.com/v1/current.json?key=b3d00f95e10f4ec8a6793312260712&q=${place}`).then(res => res.json()).then(
        function (data){
            if(data.error == undefined){
                displayData(data);
            }else{
                displayError();
            }
        }
    )
}

function displayData(data){
    console.log(data);
    let red,green,blue;
    let tempC = data.current.temp_c;
    document.getElementById("title").innerText = data.current.condition.text;
    document.getElementById("icon").src = data.current.condition.icon;
    document.getElementById("celciusTemp").innerText = `${tempC}°C`;
    document.getElementById("farenheitTemp").innerText = `${data.current.temp_f}°F`;
    document.getElementById("kelvinTemp").innerText = `${data.current.temp_c+273}K`;
    document.getElementById("main").style = "display:flex;";
    if(tempC <= 15){
        red = 0;
        green = 0;
        blue = 255;
    }else if(tempC >=16 && tempC < 25){
        red = 255;
        green = 219;
        blue = 88;
    }else{
        red = 255;
        green = 0;
        blue = 0;
    }
    document.getElementById("celciusContainer").style = `background-color : rgba(${red},${green},${blue},0.200);`;
    document.getElementById("farenheitContainer").style = `background-color : rgba(${red},${green},${blue},0.200);`;
    document.getElementById("kelvinContainer").style = `background-color : rgba(${red},${green},${blue},0.200);`;
}

function displayError(){

}
