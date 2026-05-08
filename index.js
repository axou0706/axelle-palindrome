module.exports = Phrase;
// //reverse a string 
// function reverse(string){
//     // return string.split('').reverse().join('');
//     return Array.from(string).reverse().join('');
// }

//Adds 'reverse' to all strings
String.prototype.reverse = function(){
    return Array.from(this).reverse().join('');
}

//Defines a Phrase object
function Phrase(content){
    this.content = content; 
    
    //returns the letters of the content
this.letters = function letters(){
    return Array.from(this.content).filter(c => c.match(/[a-zA-Z]/)).join('');
}
    

//Returns content processed for palindrome testing
this.processedContent = function processedcontent(){
    return this.content.toLowerCase();
}
//Returns true for a palindrome, false otherwise
// this.palindrome = function palindrome(){
//     let processedContent = this.content.toLowerCase();
//     return this.processedContent()=== reverse(this.processedContent());
// }

this.palindrome = function palindrome(){
    return this.processedContent()=== this.processedContent().reverse();
}

}

// //Returns all uppercase
// this.louder = function louder(){
//     return this.content.toUpperCase();
// }

//Defines a teanslated phrase object
// function TranslatedPhrase(content, translation){
//     this.content = content;
//     this.translation = translation;


//     //function override
//     this.processedContent = function processedcontent(){
//     return this.translation.toLowerCase();
// }
// }

// TranslatedPhrase.prototype = new Phrase();
// assignment - how to invoke the duplication of lowercase to stay DRY
//native object map,array,dates,number,

// //this function reverse a string
// function reverse(string){
//    // return string.split('').reverse().join('');
//     return Array.from (string).reverse().join('');
// }

// // Returns true for a palinfrome, false otherwise
// function palindrome(string){
//     let processedContent = string.toLowerCase();
//     return processedContent === reverse(processedContent);
// }