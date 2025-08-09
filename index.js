let who = [`Mi madre`, `Mi padre`, `Mi hermano`,`Mi perro`, `El gato`, `El vecin`];
let action = [`ha roto`, `ha mordido`, `ha escupido`, `ha manchado`];
let what = [`mi movil`, `el coche`, `la bici`, `mi puerta`, `tu mama`];
let when =[`ayer`, `el miercole`, `antes de ayer`, `la semana pasada`, `el anterior mes`];

function generatorExcuses(){
    let whoExcuse = Math.floor(Math.random() * who.length);
    let actionExcuse = Math.floor(Math.random() * action.length);
    let whatExcuse = Math.floor(Math.random() * what.length);
    let whenExcuse = Math.floor(Math.random() * when.length);

    let sentence = `${who[whoExcuse]} ${action[actionExcuse]} ${what[whatExcuse]} ${when[whenExcuse]}`;
    //console.log("Excusa generada:", sentence);
    document.getElementsByClassName('excuse')[0].textContent = sentence;
}

window.onload = function(){
    generatorExcuses();

    let button = document.getElementById('excuseButton');
    button.addEventListener('click', generatorExcuses);
}