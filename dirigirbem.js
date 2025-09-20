//Código Digigir Bem com dados sendo passados no ato dde criação do código

class Aluno {//Início da estrutura da classe Aluno {},a função deve sem escrita dentro dos {}.
  constructor(nome) {//Toda classe e como uma função porém ao invés de function e usado constructor e ().
    this.nome = nome; //Dentro dos () e colocado os parâmetros ou atributos da classe que foi criada.
    this.nivel = 'iniciante';//Cada atributo recebe o this. e nome do atributo da classe seguido de = e o nome do atributo;
    this.aulasRealizadas = 0;
  }//Fim do bloco da "função inicial que e a constructor".

//Foi definida dois metodos registrarAula,MostrarProgresso e staAptoParaExame para realizar o acompanhamento do,
//usúario com bases nas aulas feitas. Será acrescentados metódos que são ações,que também será uma 
 // função porém sem a palavra function,apenas com o nome da ação e (){}.

  registrarAula() {//Início da função ação registrarAula.
    this.aulasRealizadas++;//Variável aulasRealizadas recebendo o incremento.

//Está sendo utilizado a condicional If..Else para atrelar o nivél a partir da quantidade de aulas realizadas pelo usúario
    if (this.aulasRealizadas >= 10) {//Início da condicional relacionando nivél com a quantidade de aulas realizadas.
      this.nivel = 'avançado';//Em cassos >= 10 Avançado 
    } else if (this.aulasRealizadas >= 5) {
      this.nivel = 'intermediário';//Em cassos >= 5 intermediário.
    }//Fim do bloco da condicional.
  }//Fim do bloco da ação registrarAula.

//Já aqui está sendo utilizado o console.log,dentro da ação mostrarRegistro,para exibir a informação  na tela.
  mostrarProgresso() {//Início da função ação mostrarProgresso.
    console.log(`Aluno: ${this.nome}`);//Atrela o nome Aluno a variável this.nome e exibe a informação na tela.
    console.log(`Aulas realizadas: ${this.aulasRealizadas}`);//Atrela a quantidade de aulas realizadas a variável this.aulasRealizadas e exibe a informação na tela.
    console.log(`Nível atual: ${this.nivel}`);//Atrela o nível a variável this.nivel e exibe a informação na tela.
    console.log(`Apto para o exame prático: ${this.estaAptoParaExame() ? 'Sim' : 'Não'}`);//Atrela a informação se esta apto para o exame,
    console.log('-----------------------------');//a variável this.estaAptoParaExame e exibe a informação na tela.
  }//Fim do bloco da ação mostrarProgresso.

  estaAptoParaExame() {//Início da função ação staAptoParaExame.
    return this.nivel === 'avançado';//Relaciona a variável this.nivel ao estatus avançado.
  }//Fim do bloco da ação staAptoParaExame.
}//Fim do bloco da classe Aluno.

const aluno1 = new Aluno("Eduardo");//Variável com aluno de exemplo,atrela e chama a classe aluno através do comando new Aluno.

aluno1.mostrarProgresso();//Chama a variável aluno1 e mostra o progresso do aluno na tela.

for (let i = 0; i < 10; i++) {//Declaração do laço de repetição For,iniciando o incremento em 0 e agregando mais 1 a cada execução,e mostrando o resultado na tela.
  aluno1.registrarAula();//Variável que registra a informação.
  aluno1.mostrarProgresso();//Variável que mostra a informação na tela.
}//Fim do bloco do laço de repetição for.
