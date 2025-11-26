const gallareyRef = document.querySelector(".gallery")
const imageRef = document.querySelectorAll(".image")



let position = 0
let maxLeft = -(imageRef.length - 1) * 300


document.addEventListener("keydown", (event) => {
    console.log(event.code);
    if(event.code === "ArrowRight"){
        if(position > maxLeft){
            position -= 300
            gallareyRef.style.transform = `translateX(${(position)}px)`
        }
    }if(event.code === "ArrowLeft"){
        if(position < 0){
            position += 300
            gallareyRef.style.transform = `translateX(${(position)}px)`
        }
    }
})