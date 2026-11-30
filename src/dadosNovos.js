// =====================================================
//  CONTEÚDO DE OUTUBRO A DEZEMBRO DE 2026
//  Os códigos ficam na pasta python/ e são importados
//  com "?raw". Para mudar um código, edite o arquivo .py.
// =====================================================
import lampada from "../python/conceitos/lampada.py?raw";
import funcionarioGerente from "../python/conceitos/funcionario_gerente.py?raw";
import aparelhos from "../python/conceitos/aparelhos.py?raw";
import cofrinho from "../python/conceitos/cofrinho.py?raw";
import classes from "../python/roteiro/classes.py?raw";
import objetos from "../python/roteiro/objetos.py?raw";
import heranca from "../python/roteiro/heranca.py?raw";
import polimorfismo from "../python/roteiro/polimorfismo.py?raw";
import biblioteca from "../python/biblioteca/biblioteca.py?raw";
import interfaceExemplo from "../python/tkinter_aula/interface_exemplo.py?raw";
import cadastroAluno from "../python/tkinter_aula/cadastro_aluno.py?raw";
import produtividade from "../python/bibliotecas_gui/produtividade.py?raw";
import presenca from "../python/presenca/presenca_evento_aluno.py?raw";
import etapa1 from "../python/agrogestor/etapa1_classes_base.py?raw";
import validacoes from "../python/agrogestor/validacoes.py?raw";
import modelos from "../python/agrogestor/modelos.py?raw";
import insumos from "../python/agrogestor/insumos.py?raw";
import principal from "../python/agrogestor/main.py?raw";
import testes from "../python/agrogestor/test_agrogestor.py?raw";
import saidaAgrogestor from "../python/agrogestor/saida.txt?raw";

import telaInterface from "./assets/telas/interface_exemplo.png";
import telaCadastro from "./assets/telas/cadastro_aluno.png";
import telaProdutividade from "./assets/telas/produtividade.png";
import telaPresenca from "./assets/telas/presenca_evento_aluno.png";

// -----------------------------------------------------
// 2. DIÁRIO DE BORDO
//    Baseado nos materiais da disciplina. Para registrar
//    o que aconteceu em aula, acrescente em cada bloco:
//      duvidas: "...",
//      discussoes: "...",
//      dinamica: "...",
//    Campos que não existem não aparecem na página.
// -----------------------------------------------------
export const diarioNovo = [
  {
    data: "Out/Nov 2026",
    titulo: "Conceitos de POO e exercícios",
    conceitos: ["Classes", "Objetos", "Herança", "Polimorfismo", "Encapsulamento"],
    conteudo:
      "Revisão dos pilares da POO em Python: construtor, self, métodos de instância, super(), métodos com o mesmo nome em classes diferentes e atributos públicos e privados.",
    proposta: "Quatro exercícios, cada um em um arquivo: lâmpada, funcionário e gerente, aparelhos e cofrinho (atividade 8).",
  },
  {
    data: "06/11/2026",
    titulo: "Roteiro de práticas de POO",
    conceitos: ["Classes", "Objetos", "Herança", "Polimorfismo"],
    conteudo: "Roteiro dividido em quatro blocos, que começa na criação de classes e chega ao polimorfismo.",
    proposta: "Vinte exercícios práticos em Python, cinco por bloco (atividades 9 a 12).",
  },
  {
    data: "13/11/2026",
    titulo: "Sistema de biblioteca e interfaces gráficas",
    conceitos: ["Classe abstrata", "Tratamento de exceções", "Tkinter", "Widgets", "Eventos"],
    conteudo:
      "Dois materiais: um estudo de caso de biblioteca, com classes abstratas e cálculo de multa, e um roteiro de Tkinter, com janelas, campos, botões e caixas de mensagem.",
    proposta: "Sistema de biblioteca no console (atividade 13) e dois exemplos com Tkinter (atividade 14).",
  },
  {
    data: "27/11/2026",
    titulo: "Bibliotecas de interface gráfica",
    conceitos: ["Tkinter", "CustomTkinter", "PyQt / PySide", "Kivy"],
    conteudo: "Pesquisa sobre origem, propósito, vantagens, desvantagens e usos de bibliotecas gráficas em Python.",
    proposta: "Explicação conceitual, exemplo prático e roteiro passo a passo, com entrega marcada para esta data (atividade 15).",
  },
  {
    data: "Até 04/12/2026",
    titulo: "Estudo de caso e entregas finais",
    conceitos: ["Tkinter", "SQLite", "Projeto em Python", "Documentação"],
    conteudo:
      "Estudo de caso sobre gravar dados de uma interface gráfica em um banco local, além das orientações para concluir a disciplina.",
    proposta: "Registro de presença (atividade 16), Avaliação II em quatro etapas, vídeo do projeto e atualização do portfólio.",
  },
];

// -----------------------------------------------------
// 3. ATIVIDADES
//    "codigos" aceita vários arquivos por atividade.
// -----------------------------------------------------
export const atividadesNovas = [
  {
    numero: 8,
    titulo: "Exercícios dos conceitos de POO",
    tipo: "Quatro exercícios práticos",
    data: "Out/Nov 2026",
    enunciado:
      "Criar um arquivo Python para cada exercício: uma lâmpada que acende (classe e objeto), um gerente que herda de funcionário (herança), aparelhos que respondem ao mesmo método ligar (polimorfismo) e um cofrinho com saldo privado (encapsulamento).",
    codigos: [
      { arquivo: "lampada.py", codigo: lampada },
      { arquivo: "funcionario_gerente.py", codigo: funcionarioGerente },
      { arquivo: "aparelhos.py", codigo: aparelhos },
      { arquivo: "cofrinho.py", codigo: cofrinho },
    ],
    explicacao:
      "Lampada começa desligada e muda de estado no método acender. Gerente usa super() para reaproveitar nome e salário e acrescenta a senha e o método gerenciar. A função ativar_aparelho recebe qualquer objeto que tenha o método ligar, sem verificar a classe. Em Cofrinho, o saldo privado só muda por depositar, que recusa zero e valores negativos, e é consultado por ver_saldo.",
  },
  {
    numero: 9,
    titulo: "Roteiro de POO: classes",
    tipo: "Bloco 1, exercícios 1 a 5",
    data: "06/11/2026",
    enunciado:
      "Criar as classes Email, Produto, Smartphone, Funcionario e LivroBiblioteca, com seus atributos e um método cada: enviar, valor_total_estoque, carregar, promover e emprestar.",
    codigos: [{ arquivo: "classes.py", codigo: classes }],
    explicacao:
      "O construtor de cada classe recebe os dados do objeto. Alguns métodos só usam esses dados, como valor_total_estoque. Outros mudam o estado do objeto: promover troca o cargo e o salário, e emprestar marca o livro como indisponível ou avisa que ele já está emprestado.",
  },
  {
    numero: 10,
    titulo: "Roteiro de POO: objetos",
    tipo: "Bloco 2, exercícios 6 a 10",
    data: "06/11/2026",
    enunciado:
      "Criar objetos com as classes do bloco 1: dois e-mails, três produtos, dois smartphones, um funcionário que será promovido e um livro com duas tentativas seguidas de empréstimo.",
    codigos: [{ arquivo: "objetos.py", codigo: objetos }],
    explicacao:
      "As classes são importadas de classes.py, então os dois arquivos precisam ficar na mesma pasta. Cada objeto guarda os próprios valores, mesmo quando vem da mesma classe. A promoção mostra os dados antes e depois da mudança, e o segundo empréstimo é recusado porque disponivel já passou para False.",
  },
  {
    numero: 11,
    titulo: "Roteiro de POO: herança",
    tipo: "Bloco 3, exercícios 11 a 15",
    data: "06/11/2026",
    enunciado:
      "Criar cinco pares de classe base e classe filha: Usuario e Administrador, Veiculo e Caminhao, Eletrodomestico e Microondas, ContaBancaria e ContaPoupanca, Animal e Gato.",
    codigos: [{ arquivo: "heranca.py", codigo: heranca }],
    explicacao:
      "As classes filhas chamam super().__init__ para preencher os atributos da classe base e depois acrescentam o que têm de específico. ContaPoupanca usa o saldo herdado para calcular o rendimento. Gato também sobrescreve emitir_som para retornar \"Miau!\".",
  },
  {
    numero: 12,
    titulo: "Roteiro de POO: polimorfismo",
    tipo: "Bloco 4, exercícios 16 a 20",
    data: "06/11/2026",
    enunciado:
      "Aplicar polimorfismo em notificações, impressão de documentos, cálculo de frete, instrumentos musicais e bônus salariais.",
    codigos: [{ arquivo: "polimorfismo.py", codigo: polimorfismo }],
    explicacao:
      "Notificações, instrumentos e cargos usam uma classe base, e cada classe filha sobrescreve o método. Documentos e fretes funcionam sem classe base: imprimir_documento e mostrar_frete só precisam que o objeto tenha o método esperado. As tarifas e as regras de bônus são valores de exemplo.",
  },
  {
    numero: 13,
    titulo: "Sistema de biblioteca",
    tipo: "Estudo de caso com gabarito",
    data: "13/11/2026",
    enunciado:
      "Automatizar empréstimos e devoluções da biblioteca para alunos e professores. O sistema usa uma classe base Usuario, protege a identificação e a disponibilidade dos livros e calcula a multa por dia de atraso: R$ 2,00 para alunos e R$ 1,00 para professores.",
    tituloCodigo: "Código adaptado do gabarito da professora",
    codigos: [{ arquivo: "biblioteca.py", codigo: biblioteca }],
    explicacao:
      "As classes seguem o gabarito da professora. Usuario é abstrata e obriga Aluno e Professor a implementar calcular_multa. Nesta adaptação, a leitura dos dados foi separada em funções: opções inválidas, letras e dias negativos não encerram o programa, e a pergunta é repetida. As classes também lançam ValueError se um livro indisponível for emprestado ou se não houver livro para devolver.",
  },
  {
    numero: 14,
    titulo: "Primeiras telas com Tkinter",
    tipo: "Roteiro prático com dois exemplos",
    data: "13/11/2026",
    enunciado:
      "Reproduzir os dois exemplos do roteiro: uma janela que cumprimenta o usuário pelo nome e um cadastro de alunos que calcula a média de duas notas e informa a situação.",
    tituloCodigo: "Códigos do roteiro da professora",
    codigos: [
      { arquivo: "interface_exemplo.py", codigo: interfaceExemplo },
      { arquivo: "cadastro_aluno.py", codigo: cadastroAluno },
    ],
    imagens: [
      { src: telaInterface, largura: 350, altura: 200, legenda: "Primeira janela, com o campo de nome preenchido" },
      { src: telaCadastro, largura: 380, altura: 320, legenda: "Cadastro de alunos com dados de exemplo" },
    ],
    explicacao:
      "O parâmetro command liga o botão à função executada no clique, e mainloop mantém a janela aberta à espera de eventos. O primeiro exemplo verifica se o nome foi preenchido. O segundo também converte as notas para float, usa try/except para tratar textos inválidos e considera aprovado quem tem média a partir de 6.",
  },
  {
    numero: 15,
    titulo: "Bibliotecas gráficas: Tkinter",
    tipo: "Pesquisa, exemplo prático e roteiro",
    data: "27/11/2026",
    enunciado:
      "Escolher uma biblioteca de interface gráfica em Python, explicar sua origem, propósito, vantagens, desvantagens e usos, desenvolver um exemplo e documentar o passo a passo. A biblioteca deste estudo é o Tkinter.",
    tituloQuestoes: "Explicação conceitual",
    questoes: [
      { pergunta: "Qual é a origem do Tkinter?", resposta: "O nome vem de \"Tk interface\". Ele é a ligação do Python com o Tk, um conjunto de ferramentas gráficas criado por John Ousterhout para a linguagem Tcl, e faz parte da biblioteca padrão do Python." },
      { pergunta: "Para que ele serve e quando usar?", resposta: "Serve para criar programas de desktop com janelas, campos e botões. É indicado para estudos, protótipos, formulários e pequenos sistemas internos." },
      { pergunta: "Quais são as vantagens?", resposta: "É simples para quem está começando, roda em Windows, Linux e macOS e costuma vir com o Python, sem instalação pelo pip. Em algumas distribuições Linux, é preciso instalar o pacote do sistema." },
      { pergunta: "Quais são as desvantagens?", resposta: "O visual padrão é simples, há menos componentes prontos do que no Qt e ele não é voltado para aplicativos de celular." },
      { pergunta: "Como ele se compara às outras opções?", resposta: "O CustomTkinter moderniza o visual do Tkinter. PyQt e PySide usam o Qt e atendem sistemas maiores. O Kivy é voltado para telas de toque e também funciona em Android e iOS." },
    ],
    passos: [
      "Instale o Python e abra o PyCharm.",
      "No terminal, execute python -m tkinter. Se uma janela de teste abrir, o Tkinter está pronto para uso.",
      "Crie um projeto e, dentro dele, o arquivo produtividade.py.",
      "Importe o tkinter e o ttk e crie uma classe que herde de tk.Tk.",
      "No construtor, adicione os rótulos, os campos e o botão e organize tudo com grid.",
      "Crie o método calcular, que lê os campos, valida os números e mostra o resultado. Ligue o método ao botão com command.",
      "Chame mainloop no fim do arquivo e execute com Shift + F10.",
      "Teste com 2400 sacas e 40 hectares: o resultado deve ser 60.00 sacas/ha. Depois, teste com letras e com zero para ver a mensagem de erro.",
    ],
    codigos: [{ arquivo: "produtividade.py", codigo: produtividade }],
    imagens: [
      { src: telaProdutividade, largura: 273, altura: 166, legenda: "Resultado para 2400 sacas em 40 hectares" },
    ],
    explicacao:
      "O exemplo calcula a produtividade de uma lavoura, uma das regras do AgroGestor. A janela é uma classe que herda de tk.Tk, o que une a interface gráfica à POO. A função ler_positivo aceita vírgula decimal e recusa textos, zero e números negativos. Conclusão do estudo: o Tkinter atende bem a programas pequenos e permite praticar eventos, validação e herança sem instalar outras bibliotecas.",
  },
  {
    numero: 16,
    titulo: "Presença em evento com SQLite",
    tipo: "Estudo de caso final",
    data: "Nov/Dez 2026",
    enunciado:
      "Registrar a chegada dos participantes de um workshop ou palestra. A janela recebe o nome e a turma, o curso ou o e-mail, impede campos vazios, salva os dados em presencas.db e atualiza a lista após cada registro.",
    tituloCodigo: "Código fornecido no estudo de caso",
    codigos: [{ arquivo: "presenca_evento_aluno.py", codigo: presenca }],
    imagens: [
      { src: telaPresenca, largura: 410, altura: 360, legenda: "Lista atualizada após dois registros fictícios" },
    ],
    explicacao:
      "iniciar_banco cria a tabela na primeira execução. registrar_presenca valida os campos e grava os dados com INSERT. Os marcadores (?, ?) separam os valores do comando SQL e evitam injeção de SQL. exibir_presencas limpa a lista e busca os registros do mais novo para o mais antigo. Como os dados ficam em um arquivo, eles continuam salvos depois que a janela é fechada.",
  },
];

// -----------------------------------------------------
// 4. AVALIAÇÃO II: PROJETO EM QUATRO ETAPAS
// -----------------------------------------------------
export const avaliacao = {
  repositorio: "https://github.com/MsShadeck/Portfolio-POO/tree/main/python/agrogestor",

  // Cole aqui o link do vídeo (YouTube ou outra plataforma).
  // Enquanto estiver vazio, o botão não aparece no site.
  video: "",

  etapas: [
    {
      titulo: "Modelagem e classes base",
      descricao:
        "A primeira etapa define Produtor, Fazenda, Talhao, Safra, Insumo e Silo. Os construtores criam atributos privados e protegidos, e as propriedades (@property) funcionam como getters e setters. Dados como o CPF e o estoque só têm leitura.",
      codigos: [{ arquivo: "etapa1_classes_base.py", codigo: etapa1 }],
    },
    {
      titulo: "Métodos e comportamentos",
      descricao:
        "As classes recebem as regras de negócio, indicadas nos comentários pelos códigos RN01 a RN10, e o método __str__ para exibir os objetos. CadastroProdutores impede CPFs repetidos. As regras de estoque dos insumos (RN06 e RN07) ficam em insumos.py, na etapa 3.",
      codigos: [
        { arquivo: "modelos.py", codigo: modelos },
        { arquivo: "validacoes.py", codigo: validacoes },
      ],
    },
    {
      titulo: "Herança e polimorfismo",
      descricao:
        "Insumo passa a ser uma classe abstrata, e Semente, Fertilizante e Defensivo herdam o controle de estoque. Semente sobrescreve calcular_quantidade para incluir a reserva de replantio, e cada classe tem a própria orientacao.",
      codigos: [{ arquivo: "insumos.py", codigo: insumos }],
    },
    {
      titulo: "Teste e execução",
      descricao:
        "O main.py simula o uso do sistema com dados fictícios, do cadastro ao armazenamento dos grãos, e tenta quatro operações inválidas para mostrar os bloqueios. O arquivo de testes verifica as dez regras de negócio, a herança e o polimorfismo.",
      codigos: [
        { arquivo: "main.py", codigo: principal },
        { arquivo: "test_agrogestor.py", codigo: testes },
      ],
    },
  ],

  versaoFinal:
    "A versão final reúne modelos.py, insumos.py, validacoes.py e main.py. O arquivo da etapa 1 mostra a estrutura inicial e não é usado na execução. Para rodar, abra a pasta agrogestor e execute python main.py. Para rodar os testes, execute python -m unittest -v.",
  saida: saidaAgrogestor,
};
