function imprimir(){

    //Takin data from the input
    const textoEnImput = document.getElementById('TextoEnInput').value;
    

    //save to LocalStorage
    localStorage.setItem('textoGuardadoEn1', textoEnImput)

    //Go to the next page
    window.location.href = `segunda.html`
}