let friend=80;
let myself=85;
if(myself > 80){
    if(friend > 80){
        console.log("Go for a lunch");
    }
    else if(friend < 80 && friend >= 60 ){
        console.log("Good luck next time");
    }
    else if(friend < 60 && friend >= 40 ){
        console.log("--");
    }
    else if(friend<40){
        console.log("You can't reply to this conversation");
    }
}
else{
    console.log("go to home and sleep and act sad")
}