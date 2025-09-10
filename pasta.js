const titulo = document.getElementById("titulo")
titulo.textContent = "assincrinidade"
const url = "https://dummyjson.com/posts"
const postscontainer = document.getElementById("posts-container")

// async function pegarTodosPosts() {
//     try{
// const resposta = await fetch(url)
//     if(response.ok){
//         throw new Error("Erro na requisiçao" + resposta.status)  
// }
// const dados = await resposta.json()
// console.log((dados,posts))
// }catch(erro){
// console.log("o erro foi: ", erro.message)
// }
// pegartododposts()

async function pegartodosposts(){
    const resposta = await fetch (url)
    const dados  = await resposta.json()

    dados.posts.map((post) => {
        const div = document.createElement("div")
        const titulo = document.createElement("h2")
        const texto = document.createElement("p")
        const link = document.createElement("a")

        titulo.innerText = post.title
        texto.innerText = post.body
        link.innerText = "ler"
        link.setAttribute("href", `/post.html?id=${post.id}`)
    console.log(post)
div.appendChild(titulo)
        postscontainer.appendChild(div)
    
    
 } )
}
pegartodosposts()