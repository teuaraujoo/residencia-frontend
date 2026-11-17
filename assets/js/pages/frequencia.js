

/* 1. FILTROS DA TABELA */
function filtrarFrequencia() {
    var campoBusca = document.getElementById('campo-busca');
    var filtroTurma = document.getElementById('filtro-turma');
    var filtroDisciplina = document.getElementById('filtro-disciplina');
    var filtroStatus = document.getElementById('filtro-status');

    var termo = campoBusca ? campoBusca.value.trim().toLowerCase() : '';
    var turma = filtroTurma ? filtroTurma.value : 'todas';
    var disciplina = filtroDisciplina ? filtroDisciplina.value : 'todas';
    var status = filtroStatus ? filtroStatus.value : 'todos';

    var linhas = document.querySelectorAll('.linha-frequencia');
    var visiveis = 0;

    linhas.forEach(function (linha) {
        var texto = linha.textContent.toLowerCase();
        var combinaTexto = termo === '' || texto.indexOf(termo) !== -1;
        var combinaTurma = turma === 'todas' || linha.dataset.turma === turma;
        var combinaDisciplina = disciplina === 'todas' || linha.dataset.disciplina === disciplina;
        var combinaStatus = status === 'todos' || linha.dataset.status === status;

        if (combinaTexto && combinaTurma && combinaDisciplina && combinaStatus) {
            linha.style.display = '';
            visiveis++;
        } else {
            linha.style.display = 'none';
        }
    });

    atualizarContador(visiveis);
}

function atualizarContador(total) {
    var contador = document.getElementById('contador-tabela');
    if (!contador) {
        return;
    }

    var quantidade = total;

    if (typeof quantidade !== 'number') {
        quantidade = document.querySelectorAll('.linha-frequencia').length;
        document.querySelectorAll('.linha-frequencia').forEach(function (linha) {
            if (linha.style.display === 'none') {
                quantidade--;
            }
        });
    }

    var texto = quantidade === 1 ? 'residente' : 'residentes';
    contador.textContent = 'Mostrando ' + quantidade + ' de ' + document.querySelectorAll('.linha-frequencia').length + ' ' + texto;
}

function limparFiltros() {
    var campoBusca = document.getElementById('campo-busca');
    if (campoBusca) {
        campoBusca.value = '';
    }

    var filtroTurma = document.getElementById('filtro-turma');
    if (filtroTurma) {
        filtroTurma.value = 'todas';
    }

    var filtroDisciplina = document.getElementById('filtro-disciplina');
    if (filtroDisciplina) {
        filtroDisciplina.value = 'todas';
    }

    var filtroStatus = document.getElementById('filtro-status');
    if (filtroStatus) {
        filtroStatus.value = 'todos';
    }

    filtrarFrequencia();
}

/* 2. MODAL DE REGISTRO DE CHAMADA */
function abrirChamada() {
    var modal = document.getElementById('modal-chamada');
    if (modal && typeof modal.showModal === 'function') {
        modal.showModal();
    }
}

function fecharChamada() {
    var modal = document.getElementById('modal-chamada');
    if (modal && typeof modal.close === 'function') {
        modal.close();
    }
}

function fecharAoClicarFora(event) {
    var modal = event.currentTarget;
    if (event.target === modal) {
        modal.close();
    }
}

function marcarPresenca(botao, tipo) {
    var grupo = botao.parentElement;

    grupo.querySelectorAll('.opcao-presenca').forEach(function (opcao) {
        opcao.classList.remove('ativo', 'presente', 'atrasado', 'ausente');
    });

    botao.classList.add('ativo', tipo);
    atualizarResumoChamada();
}

function atualizarResumoChamada() {
    var resumo = document.getElementById('resumo-chamada');
    if (!resumo) {
        return;
    }

    var presentes = document.querySelectorAll('.opcao-presenca.ativo.presente').length;
    var atrasados = document.querySelectorAll('.opcao-presenca.ativo.atrasado').length;
    var ausentes = document.querySelectorAll('.opcao-presenca.ativo.ausente').length;

    resumo.innerHTML =
        '<span>Presentes: <strong>' + presentes + '</strong></span>' +
        '<span>Atrasos: <strong>' + atrasados + '</strong></span>' +
        '<span>Faltas: <strong>' + ausentes + '</strong></span>';
}