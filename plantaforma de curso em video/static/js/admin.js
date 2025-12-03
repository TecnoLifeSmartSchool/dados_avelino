const conteiner_dashboard = document.querySelector(".conteiner-dashboard")
const conteiner_sala = document.querySelector(".conteiner-sala")
const conteiner_curso = document.querySelector(".conteiner-curso")
const conteiner_da_notificar = document.querySelector(".conteiner-da-notificar")
const conteiner_pagamento = document.querySelector(".conteiner_pagamento")
const conteiner_chat_de_conversa = document.querySelector(".conteiner-chat-de-conversa")
//----------------------------------------------------------------------------------
const conteiner_principal_scroll_pagamento = document.querySelector(".conteiner-principal-scroll-pagamento")
const conteiner_scroll_N_pagaram = document.querySelector(".conteiner-scroll-N-pagaram")
const conteiner_scroll_dividas = document.querySelector(".conteiner-scroll-dividas")
const conteiner_scroll_hostorico = document.querySelector(".conteiner-scroll-hostorico")
//-----------------------------------------------------------------------------------------------------------------
const conteiner_adicional = document.querySelector(".conteiner-adicional")
const conteier_adicionar_curso = document.querySelector(".conteier-adicionar-curso")
function dashboard(){
    conteiner_dashboard.style.display = "block"
    conteiner_curso.style.display = "none"
    conteiner_da_notificar.style.display = "none"
    conteiner_pagamento.style.display = "none"
    conteiner_sala.style.display = "none"
    conteiner_chat_de_conversa.style.display = "none"
}
function salas(){
    conteiner_dashboard.style.display = "none"
    conteiner_curso.style.display = "none"
    conteiner_da_notificar.style.display = "none"
    conteiner_pagamento.style.display = "none"
    conteiner_sala.style.display = "block"
    conteiner_chat_de_conversa.style.display = "none"
}
function curso(){
 
    conteiner_dashboard.style.display = "none"
    conteiner_curso.style.display = "block"
    conteiner_da_notificar.style.display = "none"
    conteiner_pagamento.style.display = "none"
    conteiner_sala.style.display = "none"
    conteiner_chat_de_conversa.style.display = "none"
    
}
function notificação(){

    conteiner_dashboard.style.display = "none"
    conteiner_curso.style.display = "none"
    conteiner_da_notificar.style.display = "block"
    conteiner_pagamento.style.display = "none"
    conteiner_sala.style.display = "none"
    conteiner_chat_de_conversa.style.display = "none"

}
function pagamentos(){

    conteiner_dashboard.style.display = "none"
    conteiner_curso.style.display = "none"
    conteiner_da_notificar.style.display = "none"
    conteiner_pagamento.style.display = "block"
    conteiner_sala.style.display = "none"
    conteiner_chat_de_conversa.style.display = "none"

}
//--------------------------------------------------------------------------------------------------------------------

function pagaram(){
    conteiner_principal_scroll_pagamento.style.display = "block"
    conteiner_scroll_N_pagaram.style.display = "none"
    conteiner_scroll_dividas.style.display = "none"
    conteiner_scroll_hostorico.style.display = "none"
    conteiner_chat_de_conversa.style.display = "none"

}
function não_pagaram(){
    conteiner_principal_scroll_pagamento.style.display = "none"
    conteiner_scroll_N_pagaram.style.display = "block"
    conteiner_scroll_dividas.style.display = "none"
    conteiner_scroll_hostorico.style.display = "none"
    conteiner_chat_de_conversa.style.display = "none"

}
function dividas(){
    conteiner_principal_scroll_pagamento.style.display = "none"
    conteiner_scroll_N_pagaram.style.display = "none"
    conteiner_scroll_dividas.style.display = "block"
    conteiner_scroll_hostorico.style.display = "none"
    conteiner_chat_de_conversa.style.display = "none"

}
function historico(){
    conteiner_principal_scroll_pagamento.style.display = "none"
    conteiner_scroll_N_pagaram.style.display = "none"
    conteiner_scroll_dividas.style.display = "none"
    conteiner_scroll_hostorico.style.display = "block"

}
function chat(){

    conteiner_dashboard.style.display = "none"
    conteiner_curso.style.display = "none"
    conteiner_da_notificar.style.display = "none"
    conteiner_pagamento.style.display = "none"
    conteiner_sala.style.display = "none"
    conteiner_chat_de_conversa.style.display = "block"

}
function sair(){
    conteiner_adicional.style.display = "none"
    conteier_adicionar_curso.style.display = "none"

}
function Adicionar_curso(){
    conteiner_adicional.style.display = "flex"
    conteier_adicionar_curso.style.display = "block"

}