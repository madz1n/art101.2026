let count = 0;

let buttonCreature = {
    name: "IDGAF Warrior",
    species: "loser",
    favoriteFood: "beer and vape",
    moods: ["sad", "drunk", "hungover", "irritated", "bored", "sleepy"]
};

// $("#needy-button") --> find the HTML element with id = "needy-button"
// .click(...) --> tells browser; when element is clicked, run the code placed inside
// opening curly bracket starts the block of code that will run after click
// closing curly bracket ends the block
// the final ); closes the click command

$("#needy-button").click(function () {

    // code placed inside
    count = count + 1;
    
    // connects click count to array position, when count = 1 arrayPosition becomes 0. JS starts counting at 0
    let arrayPosition = count - 1;

    let currentMood = buttonCreature.moods[arrayPosition];

    let message = "<p>You clicked me " + count + " times</p>";

    message = message + "<p>My current mood is " + currentMood + ".</p>";

    message = message + "<p>My name is " + buttonCreature.name + ".</p>";
    message = message + "<p>I am a " + buttonCreature.species + ".</p>";
    message = message + "<p>My favorite foods are " + buttonCreature.favoriteFood + ".</p>";


    //find html element with id="output" and replace with content inside message variable
    $("#output").html(message);

    console.log(count);

    console.log(arrayPosition);

    console.log(currentMood);

});