
answers = [
  "It is certain",
  "It is decidedly so",
  "Without a doubt",
  "Yes definitely",
  "You may rely on it",
  "As I see it, yes",
  "Most likely",
  "Outlook good",
  "Yes",
  "Signs point to yes",
  "Reply hazy, try again",
  "Ask again later",
  "Better not tell you now",
  "Cannot predict now",
  "Concentrate and ask again",
  "Don't count on it",
  "My reply is no",
  "My sources say no",
  "Outlook not so good",
  "Very doubtful"
]

let response = document.getElementById("response");


// event listener instead of function
document.getElementById("inputForm").addEventListener("submit", function(event) {
    event.preventDefault(); // prevents default form submission

    const inputField =  document.getElementById("input");
    const inputValue = inputField.value

    console.log("Input: ", inputValue);

    response.innerHTML = getRandomAnswer();
})


function getRandomAnswer() {
    const randomIndex = Math.floor(Math.random() * answers.length);

    return answers[randomIndex]; // Returns value at random index
 
}