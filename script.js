function cafe(){
     fetch('dados.json')
     .then(reponse=> reponse.json())
     .then(dadinho=>{

     })
     document.getElementById('destino').innerText=
     dados.nome + dados.idade + dados.cidade
        
     }





