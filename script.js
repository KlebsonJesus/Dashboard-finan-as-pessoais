let listaDeCategorias = [];
let chartInstance = null;

// Inicializa o gráfico assim que a página carrega
window.onload = () => {
    const ctx = document.getElementById('meuGrafico').getContext('2d');
    chartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Saldo Disponível'],
            datasets: [{
                data: [100],
                backgroundColor: ['#2ecc71', '#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#e67e22']
            }]
        }
    });
    recalcular();
};

// Função para criar o campo dinamicamente
function criarNovoCampo() {
    const nome = document.getElementById('nome-cat').value;
    const valor = parseFloat(document.getElementById('valor-cat').value) || 0;

    if (!nome) return alert("Dê um nome à categoria!");

    // Adiciona banco de dados temporário
    listaDeCategorias.push({ nome, valor });

    // Limpa os campos de entrada
    document.getElementById('nome-cat').value = "";
    document.getElementById('valor-cat').value = "";

    renderizarLista();
    recalcular();
}

// 3. Desenha os inputs na tela
function renderizarLista() {
    const container = document.getElementById('container-campos');
    container.innerHTML = "";

    listaDeCategorias.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'item-gasto';
        div.innerHTML = `
            <strong>${item.nome}</strong>
            <div>
                R$ <input type="number" value="${item.valor}" oninput="atualizarValor(${index}, this.value)">
            </div>
        `;
        container.appendChild(div);
    });
}

// Atualiza o valor 
function atualizarValor(index, novoValor) {
    listaDeCategorias[index].valor = parseFloat(novoValor) || 0;
    recalcular();
}

// cálculo e gráfico
function recalcular() {
    const salario = parseFloat(document.getElementById('input-salario').value) || 0;
    const totalGasto = listaDeCategorias.reduce((soma, item) => soma + item.valor, 0);
    const saldo = salario - totalGasto;

    // Atualiza os textos
    document.getElementById('total-gasto').innerText = `R$ ${totalGasto.toFixed(2)}`;
    document.getElementById('saldo-livre').innerText = `R$ ${saldo.toFixed(2)}`;
    document.getElementById('saldo-livre').style.color = saldo < 0 ? 'red' : '#2ecc71';

    // Atualiza o gráfico
    const nomes = listaDeCategorias.map(i => i.nome);
    const valores = listaDeCategorias.map(i => i.valor);

    chartInstance.data.labels = ['Saldo Livre', ...nomes];
    chartInstance.data.datasets[0].data = [saldo < 0 ? 0 : saldo, ...valores];
    chartInstance.update();
}