const blocosContainer = document.getElementById('blocosContainer');
const adicionarBlocoBtn = document.getElementById('adicionarBloco');
const pesoTotalInput = document.getElementById('pesoTotal');
const calcularBtn = document.getElementById('calcularBtn');
const resultado = document.getElementById('resultado');
const nomeSacoInput = document.getElementById('nomeSaco');
const historicoList = document.getElementById('historico');

// Função para adicionar um novo bloco
adicionarBlocoBtn.addEventListener('click', () => {
    const novoBloco = document.createElement('div');
    novoBloco.classList.add('bloco');
    novoBloco.innerHTML = `
       <label>Bloco (unidades):</label>
        <input type="number" class="blocoQtd" value="1" min="1" />
        <label>Peso por unidade (g):</label>
        <input type="number" class="pesoUnidade" step="0.01" value="0.5" />
        <button class="removerBloco"><i class="fa fa-trash"></i>Remover</button>
    `;
    blocosContainer.appendChild(novoBloco);

    // Evento para remover bloco com animação
    novoBloco.querySelector('.removerBloco').addEventListener('click', () => {
        novoBloco.classList.add('removing');
        setTimeout(() => novoBloco.remove(), 500);
    });
});

// Função para calcular quantidade total
function calcularQuantidadeTotal() {
    const blocoQtds = document.querySelectorAll('.blocoQtd');
    const pesoUnidades = document.querySelectorAll('.pesoUnidade');
    const pesoTotal = parseFloat(pesoTotalInput.value);
    const nomeSaco = nomeSacoInput.value.trim() || "Saco sem nome";

    if (isNaN(pesoTotal) || pesoTotal <= 0) {
        resultado.innerText = 'Digite um peso total válido.';
        return;
    }

    let quantidadeTotal = 0;
    let detalhesBlocos = [];

    for (let i = 0; i < blocoQtds.length; i++) {
        const bloco = parseInt(blocoQtds[i].value);
        const pesoUnidade = parseFloat(pesoUnidades[i].value);

        if (isNaN(bloco) || isNaN(pesoUnidade) || bloco <= 0 || pesoUnidade <= 0) {
            resultado.innerText = 'Digite valores válidos em todos os blocos.';
            return;
        }

        quantidadeTotal += (pesoTotal / (pesoUnidade * bloco)) * bloco;
        detalhesBlocos.push(`${bloco} unidade(s) x ${pesoUnidade} g`);
    }

    resultado.innerText = `Quantidade total de unidades no ${nomeSaco}: ${quantidadeTotal.toFixed(2)}`;

    // Adiciona ao histórico com animação
    const dataHora = new Date().toLocaleString();
    const historicoItem = document.createElement('li');
    historicoItem.innerText = `[${dataHora}] ${nomeSaco} → Peso total: ${pesoTotal} g → Quantidade: ${quantidadeTotal.toFixed(2)} | Blocos: ${detalhesBlocos.join(", ")}`;
    
    // Animação de slide
    historicoItem.style.opacity = 0;
    historicoItem.style.transform = "translateY(-20px)";
    historicoList.prepend(historicoItem);

    setTimeout(() => {
        historicoItem.style.transition = "all 0.5s ease-out";
        historicoItem.style.opacity = 1;
        historicoItem.style.transform = "translateY(0)";
    }, 10);
}

// Evento do botão calcular
calcularBtn.addEventListener('click', calcularQuantidadeTotal);

// Captura Enter em todos os inputs
function enterParaCalcular(event) {
    if (event.key === "Enter") {
        calcularQuantidadeTotal();
    }
}

// Adiciona listener a todos os inputs
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', enterParaCalcular);
});

// Limpar histórico
document.getElementById('limparHistorico').addEventListener('click', () => {
    historicoList.innerHTML = '';
});
// Captura Enter para calcular em qualquer input dentro do body
document.body.addEventListener('keypress', function(event) {
    if (event.key === "Enter" && event.target.tagName === "INPUT") {
        calcularQuantidadeTotal();
    }
});
// Anima todos os blocos existentes
document.querySelectorAll('.bloco').forEach(bloco => {
    bloco.classList.remove('blocos-animados'); // reinicia animação
    void bloco.offsetWidth; // força reflow para reiniciar
    bloco.classList.add('blocos-animados');
});
