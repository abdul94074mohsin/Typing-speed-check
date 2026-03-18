let randomText = document.getElementById("randomText");
let textInput = document.getElementById("textInput");
let result = document.getElementById("result");
let btn = document.getElementById("btn");


let data = ["javascript is ascripting language that enables",
"it also enables users to load content into a document",
"such as dropdown menus, animated graphics",
"a scripting language used to create"]

let randomNum = Math.random()*data.length;
let randomValue = Math.floor(randomNum)
// console.log(randomValue);
// console.log(data[randomValue]);

let startTime = "";
let endTime =  "";


const myfun = () => {
    let wordLength = textInput.value.split(" ").length
    let time = new Date();
     endTime = time.getTime();
    let completeTime = Math.floor((endTime-startTime)/1000);
    let speed = Math.floor((wordLength/completeTime)*60);
    console.log(speed);
    // console.log(completeTime);
    // console.log(endTime);

    console.log(wordLength);
    result.innerText="you write " + wordLength + " word in " + completeTime + " seconds: your typing speed is "+speed+" word per minute ";
}

btn.addEventListener("click", function(){
    if(btn.innerText == "start"){
        let time = new Date();
         startTime = time.getTime();
        console.log(startTime);
        btn.innerText = "Done";
        textInput.disabled = false;
        textInput.style.backgroundColor="white";
        randomText.innerText = data[randomValue];
    }
    else if(btn.innerText == "Done"){
        btn.innerText = "start";
        textInput.disabled = true;
        textInput.style.backgroundColor="silver";
        myfun()
    }
})
