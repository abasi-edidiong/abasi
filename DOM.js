

//const body = document.querySelector("body");
//const btn1 = document.querySelector(".content > button:first-child")
//const btn2 = document.querySelector(".content > button:nth-child(2)")

//const randomColorRange = () => Math.round(Math.random() * 255)


//function changeBackground(){
  //  const red = randomColorRange()
    //const green = randomColorRange()
    //const blue = randomColorRange()
    //body.style.backgroundColor = "rgb(" + red + "," + green + "," + blue +")";
//}

//btn1.onclick = changeBackground
//btn2.onclick = changeBackground


const keyboardKeys = [
    {
        name: "button",
        value: "D",
        metaName: "f2"
    },
    {
        name: "button",
        value: "R",
        metaName: "g2"
    },
    {
        name: "button",
        value: "M",
        metaName: "a2"
    },
    {
        name: "button",
        value: "F",
        metaName: "asp2",
    },
    {
        name: "button",
        value: "S",
        metaName: "c3"
    },
    {
        name: "button",
        value: "L",
        metaName: "d3"
    },
    {
        name: "button",
        value: "T",
        metaName: "e3"
    },
    {
        name: "button",
        value: "D",
        metaName: "f3"
    }
]

const  keyContainer = document.querySelector(".content")
let loopIndex = 0;

function generateAudio(metaName){
    const soundDir = 'https://slick-playpiano.netlify.app/assets/raw/piano-fl/' + metaName + '.ogg';
    const audio = new Audio()
    audio.src = soundDir
    audio.play()
    console.log(audio)
}

while(loopIndex < keyboardKeys.length ){
    const buttonObj = keyboardKeys[loopIndex]

    // create the button
    const button = document.createElement(buttonObj.name)
    button.innerText = buttonObj.value

    button.onclick = () => generateAudio(buttonObj.metaName)

    keyContainer.appendChild(button)

    loopIndex = loopIndex + 1
}













