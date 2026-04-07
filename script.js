
let seuVotoPara = document.querySelector('.d-1-1 span');
let cargo = document.querySelector('.d-1-2 span');
let descricao = document.querySelector('.d-1-4');
let aviso = document.querySelector('.d-2');
let lateral = document.querySelector('.d-1-right');
let numeros = document.querySelector('.d-1-3');

let etapaAtual = 0;
let numero = '';
let votoBranco = false;
let votos = [];


//  CONFIRMA COM LOCALSTORAGE FUNCIONANDO
function confirma() {
    let etapa = etapas[etapaAtual];

    let votoConfirmado = false;
    let somConfirma = new Audio("audios/confirma.mp3");

    if(votoBranco === true) {
        votoConfirmado = true;
        somConfirma.play();

        votos.push({
            etapa: etapa.titulo,
            voto: 'branco'
        });

    } else if(numero.length === etapa.numeros) {
        votoConfirmado = true;
        somConfirma.play();

        votos.push({
            etapa: etapa.titulo,
            voto: numero
        });
    }

    if(votoConfirmado) {
        etapaAtual++;

        if(etapas[etapaAtual] !== undefined) {
            comecarEtapa();
        } else {

            //  PEGA VOTOS ANTIGOS OU CRIA ARRAY VAZIO
            let votosExistentes = JSON.parse(localStorage.getItem('votos')) || [];

            //  JUNTA COM OS NOVOS
            votosExistentes = votosExistentes.concat(votos);

            //  SALVA
            localStorage.setItem('votos', JSON.stringify(votosExistentes));

            //  MOSTRA RESULTADO
            exibirResultados();
        }
    }
}

//  MOSTRAR RESULTADOS
function exibirResultados() {
    let votosStorage = JSON.parse(localStorage.getItem('votos')) || [];
    let resultados = {};

    votosStorage.forEach((voto) => {
        if(voto.voto !== 'branco') {
            let candidato = getCandidato(voto.etapa, voto.voto);
            if(candidato) {
                resultados[candidato.nome] = (resultados[candidato.nome] || 0) + 1;
            }
        }
    });

    let resultadosHTML = '';

    if(Object.keys(resultados).length === 0){
        resultadosHTML = '<p>Nenhum voto registrado</p>';
    } else {
        Object.keys(resultados).forEach((nome) => {
            resultadosHTML += `<p>${nome}: ${resultados[nome]} votos</p>`;
        });
    }

    document.querySelector('.tela').innerHTML =
        `<div class="aviso--gigante pisca">RESULTADOS</div>${resultadosHTML}`;
}

//VALIDACAO MOSTRAR RESULTADOS
const SENHA_ADMIN2 = "0bj";

// abre modal
function pedirSenhaResultados() {
    document.getElementById('modalSenha').style.display = 'flex';
}

// fecha modal
function fecharModal() {
    document.getElementById('modalSenha').style.display = 'none';
    document.getElementById('inputSenha').value = '';
}

// valida senha
function validarSenha() {
    let senha = document.getElementById('inputSenha').value;

    if(senha === SENHA_ADMIN2) {
        fecharModal();
        exibirResultados(); // 🔥 chama sua função aqui
    } else {
        alert('Senha incorreta!');
    }
}

//  BUSCAR CANDIDATO
function getCandidato(etapa, numero) {
    let candidatos = etapas.find((e) => e.titulo === etapa)?.candidatos || [];
    return candidatos.find((c) => c.numero === numero);
}

//  COMEÇAR ETAPA
function comecarEtapa() {
    let etapa = etapas[etapaAtual];

    let numeroHTML = '';
    numero = '';
    votoBranco = false;

    for(let i = 0; i < etapa.numeros; i++) {
        numeroHTML += (i === 0)
            ? '<div class="numero pisca"></div>'
            : '<div class="numero"></div>';
    }

    seuVotoPara.style.display = 'none';
    cargo.innerHTML = etapa.titulo;
    descricao.innerHTML = '';
    aviso.style.display = 'none';
    lateral.innerHTML = '';
    numeros.innerHTML = numeroHTML;
}

//  ATUALIZA INTERFACE
function atualizaInterface(){
    let etapa = etapas[etapaAtual];

    let candidato = etapa.candidatos.find(item => item.numero === numero);

    if(candidato) {
        seuVotoPara.style.display = 'block';
        aviso.style.display = 'block';

        descricao.innerHTML =
            'Nome: ' + candidato.nome + '<br/>Partido: ' + candidato.partido;

        let fotosHTML = '';

        for(let i in candidato.fotos){
            let foto = candidato.fotos[i];

            fotosHTML += `
                <div class="d-1-image ${foto.small ? 'small' : ''}">
                    <img src="Images/${foto.url}" />
                    ${foto.legenda}
                </div>
            `;
        }

        lateral.innerHTML = fotosHTML;

    } else {
        seuVotoPara.style.display = 'block';
        aviso.style.display = 'block';
        descricao.innerHTML = '<div class="aviso--grande pisca">VOTO NULO</div>';
    }
}

//  CLICAR NÚMERO
function clicou(n) {
    let somNumeros = new Audio("audios/numeros.mp3");
    somNumeros.play();

    let elNumero = document.querySelector('.numero.pisca');

    if(elNumero !== null) {
        elNumero.innerHTML = n;
        numero += n;

        elNumero.classList.remove('pisca');

        if(elNumero.nextElementSibling !== null){
            elNumero.nextElementSibling.classList.add('pisca');
        } else {
            atualizaInterface();
        }
    }
}

//  VOTO EM BRANCO (CORRIGIDO)
function branco() {
    numero = ''; //  CORRIGIDO
    votoBranco = true;

    seuVotoPara.style.display = 'block';
    aviso.style.display = 'block';
    numeros.innerHTML = '';
    descricao.innerHTML = '<div class="aviso--grande pisca">VOTO EM BRANCO</div>';
    lateral.innerHTML = '';
}

//  CORRIGE
function corrige() {
    let somCorrige = new Audio("audios/corrige.mp3");
    somCorrige.play();
    comecarEtapa();
}

//ZERA A URNA 
const SENHA_ADMIN = "0bj3t1v0";

function limparVotos() {
    let senha = prompt('Digite a senha para limpar a urna:');

    if(senha === SENHA_ADMIN) {
        if(confirm('Tem certeza que deseja apagar TODOS os votos?')) {
            localStorage.removeItem('votos');
            alert('Urna limpa com sucesso!');
            location.reload();
        }
    } else {
        alert('Senha incorreta!');
    }
}

//  INICIAR
comecarEtapa();