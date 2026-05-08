//const titulo = document.querySelector('h1')
//console.log(titulo)
//
//titulo.textContent = "Novo Título"
//
//const div = document.querySelector("#Container")
//
//console.log(div)
//
//div.innerHTML = '<p>Parágrafo</p>'
//
//const imagem = document.querySelector("img")
//
//imagem.src = "/images/profile.jpg"
//
//const caixa = vdocument.querySelector('.box')
//
//caixa.style.width = "100px"
//caixa.style.height = "100px"
//
//caixa.style.backgroundColor = 'lightgreen'
//caixa.style.border = '10px solid back'
//
//caixa.classList.add("Oculto")
//caixa.classList.remove("Oculto")
//
//const botao = document.getElementById("botao")
//
//botao.addEventListener("Click", () => {
//    alert("Clicou")
//})

//Callback é passa um função como parâmetro de outra função(Função / Parâmetro / Função)

localStorage.setItem('nome', "João")
localStorage.setItem('nome2', "Daniel")
localStorage.setItem('nome3', "Thiago")

const nome = localStorage.getItem('nome')
console.group(nome)

localStorage.removItem('nome')

localStorage.clear()

const usuario = {nome: "Daniel", idade: 36}

localStorage.setItem('usuario', JSON.stringify(usuario))



