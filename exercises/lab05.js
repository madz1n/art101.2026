function askNumber(whatNumber) {
    //actions go here
    let userNumber = prompt("Guess 1-10?");

    if (userNumber == whatNumber) {
        $("#output").html("You got it!");
    }
    else {
        $("#output").html("NOOOOOOOPE");
    }

}

$("#good-button").click(function() {
    askNumber(5);



});