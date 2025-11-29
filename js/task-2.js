// Напиши скрипт створення і очищення колекції елементів. Користувач вводить кількість елементів в input і натискає кнопку Створити, після чого рендериться колекція. При натисканні на кнопку Очистити, колекція елементів очищається.


// Створи функцію createBoxes(amount), яка приймає 1 параметр amount — число. Функція створює стільки div, скільки вказано в amount і додає їх в div#boxes.


// Кожен створений div:


// Має випадковий rgb колір фону
// Розміри найпершого div — 30px на 30px
// Кожен наступний div після першого, повинен бути ширше і вище попереднього на 10px


// Створи функцію destroyBoxes(), яка очищає div#boxes.




const controlsRef = document.querySelector("#controls") 
const inputRef = document.querySelector("input")
const boxesRef = document.querySelector("#boxes")





controlsRef.addEventListener("click", onControlsClick)

function onControlsClick(event){
    const action = event.target.dataset.action



    if(action === 'render'){
        const amount = Number(inputRef.value)
        createBoxes(amount)
    }
    if(action === 'destroy'){
        destroyBoxes();
    }
}



function createBoxes(amount){
    destroyBoxes()
    
    
    const boxes = []
    let size = 30;


    for(let i = 0; i < amount; i++){
        const box = document.createElement("div")


        const r = Math.floor(Math.random() * 256)
        const g = Math.floor(Math.random() * 256)
        const b = Math.floor(Math.random() * 256)




        box.style.width = `${size}px`;
        box.style.height = `${size}px`
        box.style.background = `rgb(${r}, ${g}, ${b})`
        box.style.margin = "5px"
        box.style.display = "inline-block"



        boxes.push(box)
        size += 10
    }


    boxesRef.append(...boxes)
}


function destroyBoxes(){
    boxesRef.innerHTML = '';
    inputRef.value = ''
}