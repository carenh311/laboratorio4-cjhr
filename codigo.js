function encriptar()
{
    let valore = 0;
    let valorn = 0;
    let textoe = "";

    textoe = document.getElementById("textoe").value;
    
    document.getElementById("rta").innerHTML = "La Respuesta es " + textoe;

    valorn = Number(document.getElementById("valorn").value);  
    document.getElementById("rta").innerHTML += "<br>Valorn " + valorn;

    valore = Number(document.getElementById("valore").value);  
    document.getElementById("rta").innerHTML += "<br>Valore " + valore;
}