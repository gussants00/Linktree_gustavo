document.addEventListener("DOMContentLoaded", () => {
    const titulo = document.querySelector('Header h1');
    const textooriginal = "[GUSTAVO_SYSTEM_V7.9]";
    titulo.innerText = '';

    let i = 0;
    const  velocidade = 100;
    function digitar() {
        if (i < textooriginal.length) {
            titulo.innerText += textooriginal.charAt(i);
            i++;
            setTimeout(digitar, velocidade);
        } else {
            const cursor = document.createElement('span');
            cursor.classList.add('cursor');
            cursor.innerText = '';
            titulo.appendChild(cursor);
        }
    }
    digitar();
})