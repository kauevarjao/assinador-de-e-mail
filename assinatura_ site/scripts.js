document.getElementById('btnCriar').addEventListener('click', criarAssinatura);  //Seleciona o botão com id btnCriar e registra um listener de clique que chama a função criarAssnatura
document.getElementById('btnBaixar').addEventListener('click', baixarHTML); // Seleciona o botão com id btnBaixar, chamando baixarHTML ao clicar

function criarAssinatura() {                                   //Declaração de função que monta a assinatura
    const nome = document.getElementById('nome').value;        //Lê o valor do campo nome
    const funcao = document.getElementById('funcao').value;    //Lê o valor do campo funcao
    const tel = document.getElementById('telefone').value;     //Lê o campo do valor função
    const cel = document.getElementById('celular').value;      // Lê o valor do campo telefone
    const incluirTel = document.getElementById('incluirTel').checked;       //Lê se o checkbox inclurTel está marcado (booleano)
    const incluirCel = document.getElementById('incluirCel').checked;       //Lê se incluirCel está marcado

    let assinatura = `
<table style="width:500px; background:#black; color:black; font-family:Arial, sans-serif; padding:15px;">
  <tr>
    <td style="width:140px; text-align:center; border-right:2px solid #f4f4f4; padding-right:10px;">
      <a href= "https://apetece.com.br/"><img src="https://i.imgur.com/tqhN6Vz.gif" width="240">
    </td>
    <td style="padding-left:15px;">
      <div style="font-size:16px; font-weight:bold; margin-bottom:4px;">
        ${nome}
      </div>
      <div style="font-size:14px; color:#black; margin-bottom:10px;">
        ${funcao}
      </div>
      ${tel && incluirTel ? `<div style="color:#ccc">📞 ${tel}</div>` : ""}
      ${cel && incluirCel ? `<div style="color:#ccc">📱 ${cel}</div>` : ""}
      <div style="margin-top:10px;">
        <a href="https://www.apetece.com.br" target="_blank" style="color:#ff4d4d; text-decoration:none;">
          www.apetece.com.br
        </a>
      </div>
    </td>
  </tr>
</table>
<div style="
  font-size:12px;
  font-family:Italic, sans-serif;
  color:black;
  margin-top:15px;
  line-height:1.2;
  text-align:justify;
">
  <em>Este e-mail pode conter informações confidenciais e dados pessoais protegidos pela Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018). A APETECE está comprometida com a privacidade e a proteção dos dados. Para saber mais sobre como tratamos suas informações, acesse nossa <a href= https://apetece.com.br/politica-de-privacidade/>Política de Privacidade.<a><br><br>
  <strong>Aviso de Confidencialidade:</strong> Esta mensagem e seus anexos são destinados exclusivamente à pessoa ou entidade a quem foram endereçados e podem conter informações confidenciais e/ou legalmente protegidas. Se você não for o destinatário pretendido, por favor, notifique o remetente imediatamente, não divulgue, não copie, não distribua este e-mail e exclua-o de seu sistema. </em>
</div>

`;



    document.getElementById('resultado').innerHTML = assinatura;        //Insere o html gerado dentro do divresultado, mostrando a preview
}

function baixarHTML() {
    const conteudo = document.getElementById('resultado').innerHTML;        //Pega o html exxibido no preview
    const blob = new Blob([conteudo], { type: 'text/html' });               // Cria um objeto binário
    const url = URL.createObjectURL(blob);                                  //Cria um url temporaria que aponta para o blob
    const a = document.createElement('a');                                  //Cria dinamicamente um elemento <a> link
    a.href = url;                                                           //Define o href do link para URL do BLOP
    a.download = 'assinatura.html';                                         //Define o nome do arquivo que será baixado
    a.click();                                                              //Programa um clique no link para iniciar o download automaticamente
    URL.revokeObjectURL(url);                                               //Libera a URL temporaria criada para liberar memória                
}
