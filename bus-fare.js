let age=70;
let student = true;
let bus_fare = 800;
if(age<10){
    console.log("Children category - fees : ");
}
else if(student && age>10 && age<60){
    console.log("Student category - fees : ");
    bus_fare -= (bus_fare * 0.5);
}
else if(age>=60){
    console.log("Senior Citizen category - fees : ");
    bus_fare -= (bus_fare * 0.15);
}
else{
    bus_fare = bus_fare;
}
console.log(bus_fare);