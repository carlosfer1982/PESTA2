let horaInicio = null;
let ultimoDado = null; // mantém o último JSON recebido do servidor para usar no "finalizar"

function atualizarDados() {
  fetch('/api/micro/data')
    .then(res => res.json())
    .then(data => {
      document.getElementById('dados').textContent = JSON.stringify(data, null, 2);
      document.getElementById('of').textContent = data.of ? `Ordem de Fabrico: ${data.of}` : 'Ordem de Fabrico: N/A';
      document.getElementById('total').textContent = data.total ? `Quantidade Total: ${data.total}` : 'Quantidade Total: 0';
      document.getElementById('entrada').textContent = data.entrada ? `Entrada: ${data.entrada}` : 'Entrada: N/A';
      document.getElementById('saida').textContent = data.saida ? `Saída: ${data.saida}` : 'Saída: N/A';
      document.getElementById('producao').textContent = data.producao ? `Total Produzido: ${data.producao}` : 'Total Produzido: 0';
      document.getElementById('desperdicio').textContent = data.desperdicio ? `Desperdício: ${data.desperdicio}` : 'Desperdício: 0';
      document.getElementById('ativo').textContent = data.ativo ? `Ativo: ${data.ativo}` : 'Ativo: 0';

      document.getElementById('m_producao').textContent = data.Maquina_em_Producao ? `Máquina em Produção: ${data.Maquina_em_Producao}` : 'Máquina em Produção: 0';
      document.getElementById('m_erro').textContent = data.Maquina_em_erro ? `Máquina em Erro: ${data.Maquina_em_erro}` : 'Máquina em Erro: 0';
      document.getElementById('m_normal').textContent = data.Maquina_em_normal ? `Máquina em Estado Normal: ${data.Maquina_em_normal}` : 'Máquina em Estado Normal: 0';
      document.getElementById('m_ligada').textContent = data.Maquina_ligada ? `Máquina Ligada: ${data.Maquina_ligada}` : 'Máquina Ligada: 0';


    })
    .catch(err => {
      document.getElementById('dados').textContent = 'Erro ao carregar dados';
    });
}

function enviarComando(cmd) {
  let payload = { cmd };
  if (cmd === 'of') {
    payload.of = prompt("Ordem de Fabrico:", "OF2025");
  }
  if (cmd === 'setq') {
    payload.setq = parseInt(prompt("Quantidade a produzir:", "100"), 10);
  }


  
  fetch('/api/micro/cmd', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}


function finalizarProducao(){
  
  fetch('/api/db/producao', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({"teste":"teste website"})
    });
    alert("Producao Finalizada!");
}


setInterval(atualizarDados, 1000);
