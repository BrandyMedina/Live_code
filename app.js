const myArray = ['computadora','bootcamp','changos','workbench','peligroso','escuela','raton','columpio','maqueta','vacaciones'];

function bigWords(word ,arr){
    return arr.filter(item => item.length > word.length)
}

function devArray(arr){
    const ul= document.getElementById("listado");
    ul.innerHTML = "";
    arr.forEach(item => {

        const li = document.createElement("li");
        li.textContent = item ;
        ul.appendChild(li);
    });
}

document.getElementById("btnBuscar").addEventListener("click",() =>{
    const inputWord = document.getElementById("inputWord").value.trim();

    if(inputWord === ""){
        alert("Por favor ingresa una palabra");
        return;
    }
    const result = bigWords(inputWord,myArray);
    devArray(result);
});