(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.Gratidao5Core=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var s=String(v==null?"":v).trim();if(s.indexOf(",")>=0)s=s.replace(/\./g,"").replace(",",".");var n=Number(s);return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){s=texto(s);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function somarDias(s,n){var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function inicioSemana(s){var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2])),dia=d.getUTCDay();d.setUTCDate(d.getUTCDate()-(dia===0?6:dia-1));return d.toISOString().slice(0,10);}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csv(linhas){return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
function etiquetas(v){return texto(Array.isArray(v)?v.join(","):v).split(",").map(function(x){return x.trim();}).filter(Boolean);}
function sequencia(datas,hoje){var s={};(datas||[]).forEach(function(d){s[d]=1;});var atual=s[hoje]?hoje:somarDias(hoje,-1),n=0;while(s[atual]){n++;atual=somarDias(atual,-1);}return n;}
function contagem(itens,chave){var m={};(itens||[]).forEach(function(i){var k=texto(i[chave])||"Sem categoria";m[k]=(m[k]||0)+1;});return m;}

var CAMPOS=["grato1","grato2","grato3","intencao","boa1","boa2","boa3","ajuste"];
function validar(a,ents){var e=[];a=a||{};if(!dataValida(a.data))e.push("Informe uma data válida.");if(!CAMPOS.some(function(k){return texto(a[k]);}))e.push("Preencha pelo menos um campo curto.");CAMPOS.forEach(function(k){if(texto(a[k]).length>140)e.push("Cada campo curto tem no máximo 140 caracteres.");});if((ents||[]).some(function(x){return x.data===a.data&&x.id!==a.id;}))e.push("Este dia já tem um ritual. Edite o registro do dia em vez de criar outro.");return e;}
function normalizar(a){var o={id:texto(a.id),data:texto(a.data)};CAMPOS.forEach(function(k){o[k]=texto(a[k]);});return o;}
function situacao(a){var m=["grato1","grato2","grato3","intencao"].filter(function(k){return texto(a[k]);}).length,n=["boa1","boa2","boa3","ajuste"].filter(function(k){return texto(a[k]);}).length;return {manha:m,noite:n,completo:m===4&&n===4,rotulo:m===4&&n===4?"Dia completo":m&&n?"Manhã e noite começadas":m?"Só a manhã":"Só a noite"};}
function resumo(ents,ref){ents=ents||[];return {dias:ents.length,completos:ents.filter(function(a){return situacao(a).completo;}).length,sequencia:sequencia(ents.map(function(a){return a.data;}),ref),semana:ents.filter(function(a){var i=inicioSemana(ref);return a.data>=i&&a.data<=somarDias(i,6);}).length};}
function relogio(segundos){segundos=Math.max(0,Math.floor(segundos));return Math.floor(segundos/60)+":"+String(segundos%60).padStart(2,"0");}
function gerarCSV(ents){var l=[["Data","Grato 1","Grato 2","Grato 3","Intenção do dia","Coisa boa 1","Coisa boa 2","Coisa boa 3","Um ajuste para amanhã","Situação"]];(ents||[]).forEach(function(a){l.push([a.data,a.grato1,a.grato2,a.grato3,a.intencao,a.boa1,a.boa2,a.boa3,a.ajuste,situacao(a).rotulo]);});return csv(l);}

return {escapeHtml:escapeHtml,dataValida:dataValida,validar:validar,normalizar:normalizar,situacao:situacao,resumo:resumo,relogio:relogio,gerarCSV:gerarCSV};
});
