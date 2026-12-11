(function(){
"use strict";
var C=window.Gratidao5Core, CHAVE="luduran.diario-gratidao-5-minutos.v1", estado={entradas:[]};
try{var lido=JSON.parse(localStorage.getItem(CHAVE)||"null");if(lido&&Array.isArray(lido.entradas))estado=lido;}catch(e){}
function $(s){return document.querySelector(s);}
function salvar(){try{localStorage.setItem(CHAVE,JSON.stringify(estado));}catch(e){alert("Eu não consegui salvar neste navegador. Baixe o CSV e libere espaço.");}}
function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,9);}
function hoje(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function dataBR(s){var p=String(s||"").split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:s;}
function baixar(nome,conteudo){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([conteudo],{type:"text/csv;charset=utf-8"}));a.download=nome;a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},500);}
function numeros(itens){$("#resumo").innerHTML=itens.map(function(x){return '<div class="numero"><strong>'+C.escapeHtml(x[1])+"</strong>"+C.escapeHtml(x[0])+"</div>";}).join("");}
function campo(rotulo,valor){return valor?"<p><strong>"+C.escapeHtml(rotulo)+":</strong> "+C.escapeHtml(valor)+"</p>":"";}
$("#imprimir").addEventListener("click",function(){window.print();});
$("#apagar-tudo").addEventListener("click",function(){if(confirm("Apagar todos os dados deste aparelho? Eu não consigo desfazer.")){localStorage.removeItem(CHAVE);location.reload();}});

function render(){var r=C.resumo(estado.entradas,hoje());numeros([["Dias registrados",r.dias],["Dias completos",r.completos],["Dias seguidos até hoje ou ontem",r.sequencia],["Dias nesta semana",r.semana]]);
var lista=estado.entradas.slice().sort(function(a,b){return b.data.localeCompare(a.data);});
$("#lista").innerHTML=lista.length?lista.map(function(a){var s=C.situacao(a);return '<article class="cartao"><span class="etiqueta">'+C.escapeHtml(s.rotulo)+"</span><h3>"+dataBR(a.data)+"</h3><p><strong>Manhã ("+s.manha+" de 4):</strong> "+C.escapeHtml([a.grato1,a.grato2,a.grato3,a.intencao].filter(Boolean).join(" · ")||"em branco")+"</p><p><strong>Noite ("+s.noite+" de 4):</strong> "+C.escapeHtml([a.boa1,a.boa2,a.boa3,a.ajuste].filter(Boolean).join(" · ")||"em branco")+"</p>"+'<div class="acoes"><button type="button" data-editar="'+C.escapeHtml(a.id)+'">Editar</button><button type="button" class="secundario" data-apagar="'+C.escapeHtml(a.id)+'">Apagar</button></div></article>';}).join(""):"<p>Nenhum dia registrado ainda.</p>";}

$("#form").addEventListener("submit",function(ev){ev.preventDefault();var f=ev.target,d={};new FormData(f).forEach(function(v,k){d[k]=v;});d.id=d.id||id();var a=C.normalizar(d),er=C.validar(a,estado.entradas);$("#erro").textContent=er.join("\n");if(er.length)return;var i=estado.entradas.findIndex(function(x){return x.id===a.id;});if(i>=0)estado.entradas[i]=a;else estado.entradas.push(a);salvar();f.reset();if(f.data)f.data.value=hoje();render();});
var cancelar=$("#cancelar");if(cancelar)cancelar.addEventListener("click",function(){$("#form").reset();$("#form").data.value=hoje();render();});
["busca","filtro","mes"].forEach(function(i){var e=document.getElementById(i);if(e)e.addEventListener("input",render);});
$("#csv").addEventListener("click",function(){baixar("diario-da-gratidao-5-minutos.csv",C.gerarCSV(estado.entradas));});
document.addEventListener("click",function(ev){var e=ev.target.closest("[data-editar],[data-apagar]");if(!e)return;
if(e.dataset.editar){var a=estado.entradas.find(function(x){return x.id===e.dataset.editar;}),f=$("#form");Object.keys(a).forEach(function(k){if(f[k])f[k].value=Array.isArray(a[k])?a[k].join(", "):a[k];});f.scrollIntoView();}
if(e.dataset.apagar&&confirm("Apagar este registro?")){estado.entradas=estado.entradas.filter(function(x){return x.id!==e.dataset.apagar;});salvar();render();}});

var timer=null,restam=300;
function mostrarTempo(){$("#relogio").textContent=C.relogio(restam);}
$("#iniciar").addEventListener("click",function(){if(timer)return;restam=300;mostrarTempo();$("#aviso-tempo").textContent="Contando. Escreva curto e sem caprichar.";timer=setInterval(function(){restam--;mostrarTempo();if(restam<=0){clearInterval(timer);timer=null;$("#aviso-tempo").textContent="Os 5 minutos acabaram. Salve do jeito que ficou, sem culpa.";}},1000);});
$("#parar").addEventListener("click",function(){clearInterval(timer);timer=null;restam=300;mostrarTempo();});

if($("#form").data)$("#form").data.value=hoje();render();
})();
