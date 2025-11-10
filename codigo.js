const formulario = document.querySelector(".miformulario")

formulario.addEventListener("submit", function (event) {
    event.preventDefault()

    let puntos = 0

    const nombre = document.querySelector("input[name='nombre']")
    const r1 = document.querySelector("input[name='pregunta1']:checked")
    const r2 = document.querySelector("input[name='pregunta2']")
    const r3 = document.querySelector("select[name='pregunta3']")
    const r4 = document.querySelector("input[name='pregunta4']:checked")
    const r5 = document.querySelector("select[name='pregunta5']")
    const r6 = document.querySelector("input[name='pregunta6']")
    const r7 = document.querySelector("input[name='pregunta7']:checked")
    const r8 = document.querySelector("input[name='pregunta8']")
    const r9 = document.querySelector("select[name='pregunta9']")
    const r10 = document.querySelector("input[name='pregunta10']:checked")
    const mensaje = document.querySelector(".mensaje")

    if (r1 && r1.value == "soloJS") puntos++
    if (r2.value.trim().toLowerCase() == "javascript") puntos++
    if (r3 && r3.value == "correcta") puntos++
    if (r4 && r4.value == "correcta") puntos++
    if (r5 && r5.value == "correcta") puntos++
    if (r6.value.trim().toLowerCase() == "function") puntos++
    if (r7 && r7.value == "correcta") puntos++
    if (r8.value.trim().toLowerCase() == "console.log") puntos++
    if (r9 && r9.value == "correcta") puntos++
    if (r10 && r10.value == "correcta") puntos++

    mensaje.classList.remove("aprobado", "desaprobado")
    mensaje.style.display = "block"


if (puntos >= 6) {
    mensaje.textContent = `¡Felicidades ${nombre.value}, aprobaste el test! ^_^`
    mensaje.classList.add("aprobado")
} else {
    mensaje.textContent = `No lograste superar el test, ${nombre.value}... TᴖT`
    mensaje.classList.add("desaprobado")
}

})
