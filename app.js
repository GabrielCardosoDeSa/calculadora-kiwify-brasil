// Tabela oficial Kiwify (kiwify.com.br e ajuda.kiwify.com.br, conferida em 16/12/2026): 8,99% + R$ 2,49 por venda aprovada; saque R$ 3,67 por solicitação.
var PCT=8.99,FIXA=2.49,SAQUE=3.67;
function r2(v){return Math.round(v*100)/100;}
function calcula(o){
  var taxa=r2(o.preco*PCT/100)+FIXA, antec=r2(o.preco*(o.antec||0)/100);
  var saque=o.vendasPorSaque>0?r2(SAQUE/o.vendasPorSaque):0;
  var afil=r2(o.preco*(o.afiliado||0)/100), imp=r2(o.preco*(o.imposto||0)/100);
  var liquido=r2(o.preco-taxa-antec-afil), lucro=r2(liquido-saque-imp-o.custo);
  return {taxa:r2(taxa),antec:antec,saque:saque,afil:afil,imp:imp,liquido:liquido,lucro:lucro,margem:o.preco?lucro/o.preco*100:0};
}
if(typeof module!=='undefined')module.exports={calcula:calcula};
if(typeof document!=='undefined'){
  var f=function(v){return 'R$ '+v.toFixed(2).replace('.',',');},g=function(i){return document.getElementById(i);};
  function ler(){return {preco:+g('preco').value||0,custo:+g('custo').value||0,afiliado:+g('afiliado').value||0,imposto:+g('imposto').value||0,antec:+g('antec').value||0,vendasPorSaque:+g('saque').value||0};}
  function render(){var r=calcula(ler());
    g('r').innerHTML='<div class="g">Lucro: '+f(r.lucro)+' ('+r.margem.toFixed(1).replace('.',',')+'%)</div>Taxa Kiwify (8,99% + R$ 2,49): '+f(r.taxa)+'<br>Antecipação: '+f(r.antec)+'<br>Afiliado: '+f(r.afil)+'<br>Você recebe da venda: '+f(r.liquido)+'<br>Saque por venda: '+f(r.saque)+'<br>Imposto: '+f(r.imp)+'<br><small>Valores conforme a página oficial de taxas da Kiwify; confira antes de precificar.</small>';}
  document.addEventListener('input',render);document.addEventListener('change',render);render();
}
