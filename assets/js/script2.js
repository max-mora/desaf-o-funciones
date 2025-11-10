
const ids = ["blue", "red", "green", "yellow"]
ids.forEach(id => {
const box = document.getElementById(id)
box.addEventListener("click", () => {
box.style.backgroundColor = "black"
})
})



let colorActual = ""


document.addEventListener('keydown', function (event) {
const keyDiv = document.getElementById("key")


if (event.key === 'a') {
colorActual = 'pink'
keyDiv.style.backgroundColor = 'pink'


} else if (event.key === 's') {
colorActual = 'orange'
keyDiv.style.backgroundColor = 'orange'


} else if (event.key === 'd') {
colorActual = 'lightblue'
keyDiv.style.backgroundColor = 'lightblue'


} else if (event.key === 'q') {
crearDiv('purple')


} else if (event.key === 'w') {
crearDiv('gray')


} else if (event.key === 'e') {
crearDiv('brown')
}
})


function crearDiv(color) {
const nuevo = document.createElement("div")
nuevo.style.width = "200px"
nuevo.style.height = "200px"
nuevo.style.backgroundColor = color
nuevo.style.border = "1px solid black"
nuevo.style.marginTop = "10px"
document.body.appendChild(nuevo)
}