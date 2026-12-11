"use strict";const assert=require("assert");const C=require("../assets/core.js");let n=0;function t(a,f){f();n++;console.log("ok "+n+" - "+a);}
t("escape",()=>assert.strictEqual(C.escapeHtml("<b>"),"&lt;b&gt;"));
const cheio={id:"1",data:"2026-12-10",grato1:"a",grato2:"b",grato3:"c",intencao:"d",boa1:"e",boa2:"f",boa3:"g",ajuste:"h"};
t("válido",()=>assert.deepStrictEqual(C.validar(cheio,[]),[]));
t("dia vazio falha",()=>assert.ok(C.validar({data:"2026-12-10"},[]).length));
t("campo curto limitado",()=>assert.ok(C.validar({data:"2026-12-10",grato1:"x".repeat(141)},[]).length));
t("um ritual por dia",()=>assert.ok(C.validar({id:"2",data:"2026-12-10",grato1:"x"},[cheio]).some(e=>e.includes("já tem"))));
t("editar o mesmo dia pode",()=>assert.deepStrictEqual(C.validar(cheio,[cheio]),[]));
t("dia completo",()=>assert.strictEqual(C.situacao(cheio).completo,true));
t("só manhã",()=>assert.strictEqual(C.situacao({grato1:"a"}).rotulo,"Só a manhã"));
t("relógio",()=>{assert.strictEqual(C.relogio(300),"5:00");assert.strictEqual(C.relogio(65),"1:05");assert.strictEqual(C.relogio(-3),"0:00");});
t("resumo",()=>assert.deepStrictEqual(C.resumo([cheio,{id:"2",data:"2026-12-09",grato1:"a"}],"2026-12-10"),{dias:2,completos:1,sequencia:2,semana:2}));
t("normaliza campos fixos",()=>assert.strictEqual(C.normalizar({grato1:" a "}).ajuste,""));
t("CSV seguro",()=>assert.ok(C.gerarCSV([{...cheio,grato1:"=2+2"}]).includes("'=2+2")));
console.log(n+"/"+n+" testes passaram.");
