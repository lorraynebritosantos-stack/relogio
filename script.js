// Data de nascimento: 15 de julho de 2009
const dataNascimento = new Date('2009-07-15T00:00:00');

function atualizarRelogio() {
    const agora = new Date();
    const diferencaEmMilisegundos = agora - dataNascimento;

    // Converte a diferença de tempo para as unidades
    const segundosTotais = Math.floor(diferencaEmMilisegundos / 1000);
    const minutosTotais = Math.floor(segundosTotais / 60);
    const horasTotais = Math.floor(minutosTotais / 60);
    const diasTotais = Math.floor(horasTotais / 24);
    
    // Cálculos para exibir em anos, meses, dias, etc.
    const anos = agora.getFullYear() - dataNascimento.getFullYear();
    const meses = agora.getMonth() - dataNascimento.getMonth() + (12 * anos);
    const dias = Math.floor(diferencaEmMilisegundos / (1000 * 60 * 60 * 24));
    
    // Para um cálculo mais preciso, vamos usar as diferenças exatas
    let tempDate = new Date(dataNascimento);
    let anosExatos = 0;
    let mesesExatos = 0;
    let diasExatos = 0;
    let horasExatas = 0;
    let minutosExatos = 0;
    let segundosExatos = 0;

    const umSegundo = 1000;
    const umMinuto = umSegundo * 60;
    const umaHora = umMinuto * 60;
    const umDia = umaHora * 24;

    let tempoRestante = diferencaEmMilisegundos;

    anosExatos = Math.floor(tempoRestante / (umDia * 365.25));
    tempoRestante %= (umDia * 365.25);
    
    mesesExatos = Math.floor(tempoRestante / (umDia * 30.44));
    tempoRestante %= (umDia * 30.44);

    diasExatos = Math.floor(tempoRestante / umDia);
    tempoRestante %= umDia;
    
    horasExatas = Math.floor(tempoRestante / umaHora);
    tempoRestante %= umaHora;

    minutosExatos = Math.floor(tempoRestante / umMinuto);
    tempoRestante %= umMinuto;

    segundosExatos = Math.floor(tempoRestante / umSegundo);

    // Atualiza o conteúdo HTML
    document.getElementById('anos').innerText = anosExatos;
    document.getElementById('meses').innerText = mesesExatos;
    document.getElementById('dias').innerText = diasExatos;
    document.getElementById('horas').innerText = horasExatas;
    document.getElementById('minutos').innerText = minutosExatos;
    document.getElementById('segundos').innerText = segundosExatos;
}

// Atualiza o relógio a cada segundo
setInterval(atualizarRelogio, 1000);

// Chama a função uma vez para carregar imediatamente
atualizarRelogio();