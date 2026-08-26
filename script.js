const buttons = document.querySelectorAll('.button')
const body = document.querySelector('body')
const resetButton = document.querySelector("#reset");

buttons.forEach(function(button) {
    button.addEventListener('click', function(event){
        if(event.target.id === 'lightpink'){
            body.style.backgroundColor = "lightpink"
        }
        else if(event.target.id === 'lightblue'){
            body.style.backgroundColor = "lightblue"
        }
        else if(event.target.id === 'lightgreen'){
            body.style.backgroundColor = "lightgreen"
        }
        else if(event.target.id === 'lightsalmon'){
            body.style.backgroundColor = "lightsalmon"
        }
    })
});
resetButton.addEventListener("click", function() {
    body.style.backgroundColor = "";
});