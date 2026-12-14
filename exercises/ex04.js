// the clicker button program

let count=0;

//$ --> find something in my html
// () --> a place to provide some info

$("#needy-button").click( function(){ 
    //what to do when the button is clicked
    count = count + 1;
    $("#needy-button").html("I was clicked " + count + " times");

});
