function toggleServico(element){

const servico = element.parentElement;

const conteudo =
servico.querySelector(
".servico-expandido"
);

const simbolo =
element.querySelector(
"span"
);

conteudo.classList.toggle(
"ativo"
);

if(
conteudo.classList.contains(
"ativo"
)
){

simbolo.innerHTML="−";

}

else{

simbolo.innerHTML="+";

}

}










/* ANIMAÇÃO AO APARECER */

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(

(entry)=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0px)";

}

}

)

},

{
threshold:0.15
}

);










document
.querySelectorAll(

".servico,.mini-card,.feedback-preview img,.contacto-card"

)

.forEach(

(item)=>{

item.style.opacity="0";

item.style.transform=
"translateY(40px)";

item.style.transition=
"0.7s";

observer.observe(item);

}

);