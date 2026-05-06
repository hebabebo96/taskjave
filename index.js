 const screen = document.querySelector("#screen");

function taskYears() {
   let output = "<h3>years</h3>";
for(let year = 2026; year>= 2000; year--){
    output += year + " | ";
}
screen.innerHTML = output}
   
function taskPrompt() {
      let input = prompt("ادخل رقما")
      let number = Number(input)
      if(number > 0) {
         screen.innerHTML ="even";
      }
      else if ( number < 0){
         screen.innerHTML ="odd";
      }
      else{
         screen.innerHTML = "zero"
      }
    }   
function taskLoop(){
let output = "<h3>loop</h3>"
 for(let i = 1; i <= 100; i++){
         if(i > 50){
      output += i + " : true <br>"
         }
         else if(i < 50) {
       output += i + " : false <br>" 
          }
         else{
            output += i + ": 50 <br>"
         }
      };
   screen.innerHTML = output
   }