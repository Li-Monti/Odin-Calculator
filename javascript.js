const textFirstValue =document.querySelector("#firstValue");
const textSecondValue = document.querySelector("#secondValue");
const textOperator = document.querySelector("#operator");
const operators = document.querySelectorAll(".operator");
const numbers = document.querySelectorAll(".number");
const clearBtn = document.querySelector("#clear");
const deleteBtn = document.querySelector("#delete");


function calculate(a,b,operator){

    if(!isNaN(a) && isNaN(b)){
        return a;
    }else if(isNaN(a) && isNaN(b)){
        return "";
    }

    
    switch(operator){
        case "+":
            return add(a,b);

        case "-":
            return subtract(a,b);

        case "x":
            return multiply(a,b);

        case "/":
            return divide(a,b);  

    }
}

function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b
}

function multiply(a,b){
    return a*b;
}

function divide(a,b){
    return a/b;
}

operators.forEach((operator)=>{
    operator.addEventListener("click",()=>{

        switch(operator.id){
            case "add":
            case "subtract":
            case "divide":
            case"multiply": 
                
                if(textFirstValue.textContent === ""){
                    textOperator.textContent="";
                }else{
                    textOperator.textContent = operator.textContent;
                }
            break;
            case "equals":
                let result = calculate(parseFloat(textFirstValue.textContent), parseFloat(textSecondValue.textContent),textOperator.textContent);

                textFirstValue.textContent = "";
                textOperator.textContent = "";
                textSecondValue.textContent = "";

                textFirstValue.textContent = result
                break;
            
            case "clear":
                textFirstValue.textContent = "";
                textSecondValue.textContent = "";
                textOperator.textContent = "";
                break;

            case "delete":
                let currentValue; 
                
                if(textSecondValue.textContent !== ""){
                    currentValue = textSecondValue.textContent;

                    textSecondValue.textContent = currentValue.substring(0, currentValue.length-1) 
                }else if(textOperator.textContent !==""){
                    currentValue = textOperator.textContent;

                    textOperator.textContent = currentValue.substring(0, currentValue.length-1)   
                }else if(textFirstValue.textContent !== ""){
                    currentValue = textFirstValue.textContent;

                    textFirstValue.textContent = currentValue.substring(0, currentValue.length-1)

                }
                break;
        }
        


    })
})


numbers.forEach((number)=>{
    number.addEventListener("click",()=>{



        if(textOperator.textContent === ""){
            textFirstValue.textContent += number.textContent;
             
        }else{
            textSecondValue.textContent += number.textContent;
        }
        
        
    })
})


// clearBtn.addEventListener("click",()=>{

//     textFirstValue.textContent = "";
//     textSecondValue.textContent = "";
//     textOperator.textContent = "";
// })

// deleteBtn.addEventListener("click", ()=>{
    
//     let currentValue; 
    
//     if(textSecondValue.textContent !== ""){
//         currentValue = textSecondValue.textContent;

//         textSecondValue.textContent = currentValue.substring(0, currentValue.length-1) 
//     }else if(textOperator.textContent !==""){
//         currentValue = textOperator.textContent;

//         textOperator.textContent = currentValue.substring(0, currentValue.length-1)   
//     }else if(textFirstValue.textContent !== ""){
//         currentValue = textFirstValue.textContent;

//         textFirstValue.textContent = currentValue.substring(0, currentValue.length-1)

//     }

        
   
// })