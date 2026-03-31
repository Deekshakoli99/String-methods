function methods() {

    let myname= "Deeksha"
    console.log(myname.length) // return length of the string
    
}
methods()

function slices(){
    let name= "DeekshaKoli" 
    console.log(name.slice(7,12)); // return small part used indexing
    console.log(name.substring(0,7)); // return sub string
}
slices()

function concats()
{
    let first= "Monika"
    let second="Dhaked"
    console.log(first.concat(second)); // add two string
}
concats()

function replaces()
{
    let text=" I live in bhopal , becouse Bhopal is a Clean City , I love bhopal"
    console.log(text.replace( /bhopal/gi , "Indore")); // replace text if using gi -->global indices it ignore camle cases

}
replaces()

function cases (){
let favfruit="apPLe"
console.log(favfruit.toUpperCase()); //convert string into cappital letters
console.log(favfruit.toLowerCase()); //convert string into small laters
}
cases()

function triming(){
    let school= "   Manik Lal Nahar Higher    Secondary School Bareli   "
    console.log(school.trim());
}
triming()