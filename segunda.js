//recuperar data de LocalStorage
const LoQueGuarde = localStorage.getItem(`textoGuardadoEn1`)

//Llamo al lugar para imprimir
const ElDivParaImprimir = document.getElementById(`LugarParaImprimir`)

//Imprimo
ElDivParaImprimir.innerHTML = `Su nombre es: ${LoQueGuarde}`