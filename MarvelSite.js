console.log("hello");

// //Automatic - alows to declare a variable without a defined declaration
// x = 5;
// y = 6;
// z = x + y;
// console.log(z);

// //Var
// var a = 7;
// var b = 8;
// var c = a + b;
// console.log(a + " plus " + b + " = " + c);
 
// //Let
// let e = 9;
// let f = 10;
// let g = e * f;
// console.log(g);

// //Const
// const pi = 3.14;
// const $token = "token";
// // ERROR const const = "Monday"; cannot be declared because not available to use
// const _const = "Monday";
// console.log(pi, $token, _const);


// //JavaScript Data Types
// //Numbers
// let height = 16;
// console.log(height)

// //String
// let color = "Yellow";
// console.log(color)

// //Bigint
// let bigNumber = 12245343234512342345234123123455n;
// console.log(bigNumber)

// //Null
// let nullVallue = null;
// console.log(nullVallue)

// //Empty
// let emptyValue = {};
// console.log(emptyValue)

// //Boolean
// const bool = false;
// var b = true;
// console.log(bool, b)

// //Object
// const person =
// {
//     firstname: "jack",
//     lastname: "johnson"
// }
// console.log(person.firstname)
// console.log(person.lastname)
// console.log(person)

// //Undefined / Uninitialized variable = no value
// let UnInitialized;
// console.log(UnInitialized)

// //Symbol
// let key = Symbol("Key for my database");
// console.log(key)

// //Array object
// const cars = ["Tesla Model X", "BMW X7", "Ford Bronco"]
// console.log(cars)
// console.log(cars[0])
// console.log(cars[1])
// console.log(cars[2])

// //Data object
// const date = new Date("2024-09-30");
// console.log(date)

// //Function
// function multiply(a,b){
//     return a * b;
// }
// let product = multiply(5,9);
// console.log(product);

// //Convertion
// function toCelsius(fahrenheit){
//     return(5/9) * (fahrenheit - 32);
// }
// let celsius = toCelsius(77);
// console.log("77 degrees fahrenheit is " + celsius + " degrees celsius");
// //Alternate
// console.log("77 degrees fahrenheit is " + toCelsius(77) + " degrees celsius");

// function getUsers(){
//     return users;
// }
// let users = [
//     {
//         user_id: 1,
//         firstname: "Muhammad",
//         lastname: "Ali",
//         occupation: "boxer"
//     },
//     {
//         user_id: 2,
//         firstname: "Jann",
//         lastname: "Mardenborough",
//         occupation: "race car driver"
//     }
// ]
// let t = getUsers();
// console.log(t)




/*
JavaScript - Provides functionality for a website (inside a multi-line comment, so this will not be read)
*/





//Timeout function
setTimeout(displayMessage, 3000);

function displayMessage(){
    let messageElem = document.getElementById("text-2");
    messageElem.style.background = "green";
    messageElem.style.color = 'white';
    messageElem.style.fontSize = 'large';
    messageElem.style.alignText = 'center';
    messageElem.innerHTML = "May the Force be with you"
}

setTimeout(displayMessage2, 5000);
function displayMessage2(){
    let messageElem2 = document.getElementById("text-3");
    messageElem2.style.fontSize = 'x-large';
    messageElem2.style.alignContent = 'center';
    messageElem2.innerHTML = "The next Comic Con is July 24 - 27 2025!!!"
}
//Assignment 20-23
const textCharacter= '{"name": "Anthony Stark", "powers": "Creating Iron Man Suit, Arc Reactor, Flight, Jet Propulsion, Super strength", "actor": "Robert Downey Jr.", "marvelDebut":"1963-10-08"}';
const character = JSON.parse(textCharacter);

setTimeout(displayName, 3000);
setTimeout(displayPowers, 3500);
setTimeout(displayMarvelDebut, 4000);
setTimeout(displayActor, 4500);


function displayName(){
    document.getElementById("name3").innerHTML = character.name;
}

function displayPowers(){
    document.getElementById("powers").innerHTML = character.powers;
}

function displayMarvelDebut(){
    document.getElementById("debut").innerHTML  = character.marvelDebut;
}

function displayActor(){
    document.getElementById("actor").innerHTML = character.actor;

}

console.log(character.name)

//JSON
document.addEventListener('DOMContentLoaded', function() { 
    //Define JSON character object

    const ironMan = { 
        character: "Iron Man",
        name: "Anthony Stark",
        powers: "Iron Man Suit",
        marvelDebut: "1963-06-03"
    };
//Get the iron man info header
    const ironManElement = document.getElementsByClassName("info").item(0)
    ironManElement.innerHTML = ironMan.character;

})
//DOM and JSON for music
document.addEventListener("DOMContentLoaded", () => {

    const songs = [
        {
            source: "music/avengers.mp3",
            song: "Marvel Universe",
            artist: "Marvel",
            length: "0.37s"
        },

        {
            source: "music/marvel.mp3",
            song: "Marvel Universe",
            artist: "Marvel",
            length: "0.37s"
        },

        {
            source: "music/portals.mp3",
            song: "Marvel Universe",
            artist: "Marvel",
            length: "0.37s"
        },

        {
            source: "Music/Byebye.mp3",
            song: "Marvel Universe",
            artist: "Marvel",
            length: "3.20s"
        }
]

//Inserting song source and information
    audioElement = document.getElementsByTagName("audio").item(0);
    audioElement.src = songs[0].source;

    audioElement1 = document.getElementsByTagName("audio").item(1);
    audioElement1.src = songs[1].source;

    audioElement2 = document.getElementsByTagName("audio").item(2);
    audioElement2.src = songs[2].source;

    audioElement3 = document.getElementsByTagName("audio").item(3);
    audioElement3.src = songs[3].source;
    
});