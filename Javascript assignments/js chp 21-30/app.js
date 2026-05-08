// ASSIGMENT 4
// CHAPTER 21 TO 30




// chapter 21 to 25

// answer 1

// var fistName =  prompt("enter your first name")
// var secondName =  prompt("enter your second name")
// var merge = fistName + " " + secondName
// console.log("Hello " + merge  )


// answer 2 

// var mobilePhone = prompt("enter your favourite mobile phone ")
// var wordCapital = mobilePhone.length
// document.write("My favourite phone is : " + mobilePhone + "<br>"
//  + "Length of mobile phone is : " + wordCapital)


// answer 3

// var str = "Pakistani"
// document.write("String : "+ str + "<br>" + str.indexOf("s"))


// answer 4

// var str = "Hello World"
// document.write("String : "+ str + "<br> "+ str.lastIndexOf("l"))


// answer 5

// var str = "Pakistani"
// document.write("String : "+ str + "<br>" +  str.charAt(3))


// answer 6

// let firstName = prompt("Apna pehla naam likhein:");
// let lastName = prompt("Apna aakhri naam likhein:");
// let fullName = firstName.concat(" ", lastName);
// document.write("Hello, " + fullName );


// answer 7

// var city = "Hyderabad"
// document.write("City : " + city + "<br>" + "After replacement : "
//      + city.replace("Hyderabad", "Islamabad"))


// answer 8

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// document.write(message.replaceAll("and", "&"));


// answer 9

// var num = "472"
// document.write(typeof+(num))


// answer 10

// var user = prompt("Enter any word")
// document.write(user.toUpperCase())


// answer 11

// var user = prompt("Enter any coding language")
// var firstword = user.slice(0, 1).toUpperCase()
// var remainingWord = user.slice(1).toLowerCase()
// var concat = firstword + remainingWord
// document.write(concat)


// answer 12

// var num = 35.36
// var numString = num.toString()
// var replacement = numString.replace(".", "")
// document.write(replacement)


// answer 13

// var username = prompt("Enter your name");
// var match = false

// for (var i = 0; i < username.length; i++) {
//     var code = username.charCodeAt(i);
//     if (code === 33 || code === 44 || code === 46 || code === 64) {
//          match = true
//         document.write("Please enter a valid username!");
//         break; 
//     }
// }
// if(match == false){
// document.write(username)
// }


// answer 14

// var itemName = ["cake", "apple pie", "cookie", "chips", "patties" ];
// var customer = prompt("What do you want to order");
// var match = false;
// var search = customer.toLowerCase();

// for(var i=0; i<itemName.length; i++){
//       if(itemName[i].toLowerCase() === search){
//         match =true;
//         document.write(customer + " is <b>available</b> at index " + i + " in our bakery");
//         break;
//       }
// }
// if (match == false){
//     document.write("We are sorry " + customer + " is Not <b> Available </b> at our bakrey")
// }


// answer 15

// var password = prompt("Enter your password:");
// var isValid = true;
// var errorMessage = "";

// // 1. Length Check
// if (password.length < 6) {
//     isValid = false;
//     errorMessage = "Password kam az kam 6 characters ka hona chahiye.";
// } 
// // 2. Start Check (Pehla char number nahi hona chahiye)
// else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
//     isValid = false;
//     errorMessage = "Password number se shuru nahi ho sakta.";
// } 
// // 3. Alphabets aur Numbers ka mix check
// else {
//     var hasAlphabet = false;
//     var hasNumber = false;

//     for (var i = 0; i < password.length; i++) {
//         var code = password.charCodeAt(i);
//         if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//             hasAlphabet = true;
//         }
//         if (code >= 48 && code <= 57) {
//             hasNumber = true;
//         }
//     }

//     if (!(hasAlphabet && hasNumber)) {
//         isValid = false;
//         errorMessage = "Password mein alphabet aur number dono hone chahiye.";
//     }
// }

// // Browser par result dikhana
// if (isValid) {
//     document.write("<b>Entered password:</b> " + password + "<br>");
//     document.write("Password is <b>Valid</b>!");
// } else {
//     document.write("<b>Entered password:</b> " + password + "<br>");
//     document.write("<b>Error:</b> " + errorMessage + "<br>");
//     document.write("Please enter a valid password.");
// }


// answer 16

// var university = "University of Karachi "
// var hasnain = university.split("").join("")
// for(var i = 0; i < university.length; i++){
// document.write(university[i] + "<br>")
// }


// answer 17

// var userInput = prompt("Enter any word");
// var lastChar = userInput.charAt(userInput.length - 1);
// document.write("User input: " + userInput + "<br>");
// document.write("Last character of input: " + lastChar);


// answer 18

// var text = "The quick brown fox jumps over the lazy dog";
// var words = text.toLowerCase().split(" ");
// var count = 0;
// for (var i = 0; i < words.length; i++) {
//     if (words[i] === "the") {
//         count++;
//     }
// }
// document.write("Text: " + text + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'");





//  Chapter 26 to 30




// answer 1

// var number = 3.45214
// document.write( "Number : " + number + "<br>" + "Round off : " + Math.round(number) + "<br>")
// document.write( "Floor value : " + Math.floor(number) + "<br>"+ "Ceil value : " + Math.ceil(number))


// answer 2

// var number = -2.673
// document.write( "Number : " + number + "<br>" + "Round off : " + Math.round(number) + "<br>")
// document.write( "Floor value : " + Math.floor(number) + "<br>"+ "Ceil value : " + Math.ceil(number))


// // answer 3

// var user = prompt("koi bhi number likho positive ya negative")
// document.write("The absolute value of " + user + " is " + Math.abs(user))


// answer 4

// var num = (Math.random()*6).toFixed()
// document.write("Random dice value : " + num)


// answer 5 

// var firstplayer = 1
// var secondplayer = 2

// var toss = Math.floor(Math.random()*2)
// if(toss == 0){
//     document.writeln( firstplayer + "<br>" + " Random coin value : " + "Heads"  )
// }else{
//     document.write( secondplayer + "<br>" +" Random coin value : " + "Tails"  )
// }


// answer 6

// var num = (Math.random()*100).toFixed()
// document.write("Random number between 1 to 100 : " + num)


// answer 7

// var userInput = prompt("Enter your weight in kilograms");
// var weight = parseFloat(userInput);
// document.write("The weight of user is " + weight + " kilograms");


// answer 8

// var myNum = 7
// var user = +prompt("Enter a number between 1 to 10")

// if(myNum == user){
//     document.write(" Congratulations correct number ")
// }
// else{
//     document.write(" Wrong Answer ")
// }
