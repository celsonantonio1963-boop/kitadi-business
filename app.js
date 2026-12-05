// Configurar o número principal confirmado pela KITADI BUSINESS.
// Formato: indicativo internacional + número, apenas dígitos (ex.: 244XXXXXXXXX).
const WHATSAPP_NUMBER = "";

const steps = [
 {key:"article",title:"Que artigo de ouro pretende vender?",type:"options",options:["Barras","Anéis","Correntes","Moedas","Brincos","Outro"]},
 {key:"condition",title:"Qual é o estado do artigo?",type:"options",options:["Novo","Usado","Danificado"]},
 {key:"weight",title:"Sabe o peso aproximado do artigo?",type:"weight"},
 {key:"name",title:"Como se chama?",type:"text",placeholder:"O seu nome completo"},
 {key:"phone",title:"Qual é o seu número de telefone?",type:"tel",placeholder:"Ex.: 9XX XXX XXX"},
 {key:"clientType",title:"Está a vender como particular ou empresa?",type:"options",options:["Particular","Empresa"]},
 {key:"terms",title:"Confirmação e autorização de contacto",type:"terms"}
];
const answers={};let current=0;let summaryMode=false;
const wizard=document.getElementById("wizard"),content=document.getElementById("step-content"),error=document.getElementById("error"),next=document.getElementById("next"),back=document.getElementById("back");
document.getElementById("year").textContent=new Date().getFullYear();
function start(){current=0;summaryMode=false;wizard.hidden=false;render();wizard.scrollIntoView({behavior:"smooth",block:"start"});}
document.getElementById("start").addEventListener("click",start);
document.getElementById("start-secondary").addEventListener("click",start);
document.getElementById("close").addEventListener("click",()=>wizard.hidden=true);
function render(){
 const s=steps[current],pct=Math.round((current+1)/steps.length*100);
 document.getElementById("step-title").textContent=s.title;
 document.getElementById("step-count").textContent=`Passo ${current+1} de ${steps.length}`;
 document.getElementById("percent").textContent=pct+"%";
 document.getElementById("fill").style.width=pct+"%";
 back.style.visibility=current===0?"hidden":"visible";next.textContent=current===steps.length-1?"Ver resumo →":"Continuar →";error.textContent="";
 if(s.type==="options")content.innerHTML=`<fieldset><legend class="question">${s.title}</legend><div class="options">${s.options.map(v=>`<label class="option"><input type="radio" name="${s.key}" value="${v}" ${answers[s.key]===v?"checked":""}><span>${v}</span></label>`).join("")}</div></fieldset>`;
 if(s.type==="weight")content.innerHTML=`<label class="field-label" for="weight">Peso aproximado (gramas)</label><input class="field" id="weight" type="number" min="0" step="0.01" placeholder="Ex.: 10" value="${answers.weight&&answers.weight!=="Não sei"?answers.weight:""}"><label class="option"><input id="unknown" type="checkbox" ${answers.weight==="Não sei"?"checked":""}><span>Não sei o peso</span></label><p class="hint">Informação opcional, apenas para preparar o atendimento.</p>`;
 if(s.type==="weight")document.getElementById("unknown").addEventListener("change",e=>{document.getElementById("weight").disabled=e.target.checked;if(e.target.checked)document.getElementById("weight").value="";});
 if(s.type==="text"||s.type==="tel")content.innerHTML=`<label class="field-label" for="entry">${s.title}</label><input class="field" id="entry" type="${s.type}" autocomplete="${s.type==="tel"?"tel":"name"}" placeholder="${s.placeholder}" value="${answers[s.key]||""}">`;
 if(s.type==="terms")content.innerHTML=`<p class="hint">Confirme que podemos utilizar os dados fornecidos para responder a esta solicitação.</p><label class="check"><input id="terms" type="checkbox" ${answers.terms?"checked":""}><span>Li e aceito os Termos e Condições e autorizo a KITADI BUSINESS a contactar-me sobre esta solicitação.</span></label><p class="hint">Os documentos legais definitivos devem estar disponíveis no website antes do lançamento.</p>`;
}
function capture(){
 const s=steps[current];
 if(s.type==="options"){const v=content.querySelector('input[type="radio"]:checked');if(!v)return"Seleccione uma opção.";answers[s.key]=v.value;}
 if(s.type==="weight"){const unknown=document.getElementById("unknown").checked,v=document.getElementById("weight").value.trim();answers.weight=unknown?"Não sei":(v&&Number(v)>0?v+" g":"Não informado");}
 if(s.type==="text"||s.type==="tel"){const v=document.getElementById("entry").value.trim();if(!v)return"Preencha este campo.";if(s.type==="tel"&&v.replace(/\D/g,"").length<7)return"Introduza um número de telefone válido.";answers[s.key]=v;}
 if(s.type==="terms"){if(!document.getElementById("terms").checked)return"É necessário aceitar os termos e autorizar o contacto.";answers.terms=true;}
 return"";
}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));}
function showSummary(){
 summaryMode=true;document.getElementById("step-title").textContent="Confirme os seus dados.";document.getElementById("step-count").textContent="Resumo";document.getElementById("percent").textContent="100%";document.getElementById("fill").style.width="100%";
 const rows=[["Artigo",answers.article],["Estado",answers.condition],["Peso aproximado",answers.weight||"Não informado"],["Nome",answers.name],["Telefone",answers.phone],["Tipo de cliente",answers.clientType]];
 content.innerHTML='<div class="summary">'+rows.map(([k,v])=>`<div class="summary-row"><span>${k}</span><span>${esc(v)}</span></div>`).join("")+'</div><p class="hint">A avaliação e qualquer proposta dependem da verificação do artigo e confirmação pela KITADI BUSINESS.</p>';
 next.textContent="Continuar no WhatsApp →";back.style.visibility="visible";
}
next.addEventListener("click",()=>{
 if(summaryMode){
  if(!WHATSAPP_NUMBER){error.textContent="O número oficial de WhatsApp ainda não foi configurado. Contacte a equipa responsável.";return;}
  const msg=["Olá, KITADI BUSINESS. Pretendo vender um artigo de ouro.",`Artigo: ${answers.article}`,`Estado: ${answers.condition}`,`Peso aproximado: ${answers.weight||"Não informado"}`,`Nome: ${answers.name}`,`Telefone: ${answers.phone}`,`Tipo de cliente: ${answers.clientType}`,"Gostaria de saber como funciona o processo de avaliação."].join("\n");
  window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");return;
 }
 const problem=capture();if(problem){error.textContent=problem;return;}
 if(current<steps.length-1){current++;render();}else showSummary();
});
back.addEventListener("click",()=>{if(summaryMode){summaryMode=false;current=steps.length-1;render();return;}if(current>0){current--;render();}});
