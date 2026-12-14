let count = 0;

let environmentTitle = "things in my possesion";

let environmentElements = ["bag", "water bottle", "journal"];

let mainEntity = {
    name: "life vessel",
    type: "leather tote i bought in the motherland",
    mood: "sad but too busy to care",
    color: "brown and an irritated red aura",
    feelings: "undefined",
    isMoving: true,
    favoriteElement: environmentElements[1],
    dialogue: ["hmm", "try again", "maybe one more time", "im just messing with you", "idk just pick a different button"]
};

$("#bag-button").click(function () {
    
    count = count + 1;

    let arrayPosition = count - 1;

    let bagDialogue = mainEntity.dialogue[arrayPosition];

    let message = bagDialogue + ".</p>";

    $("#element-output").html(message);

    console.log(bagDialogue);
    console.log(arrayPosition);
});

function askNumber(whatNumber) {
    //actions go here
    let userNumber = prompt("how do you feel? refreshed or still parched?");

    if (userNumber == whatNumber) {
        $("#element-output").html("ok good for you then");
    }
    else {
        $("#output").html("what do you want me to do");
    }

}

$("#water-button").click(function() {
    askNumber("refreshed");

});