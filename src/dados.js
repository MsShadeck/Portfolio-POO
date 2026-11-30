// =====================================================
//  TODOS OS TEXTOS DO PORTFÓLIO FICAM AQUI
//  Troque o que está entre aspas pelo seu conteúdo.
//  Para adicionar uma aula, atividade, integrante ou
//  regra, copie um bloco { ... } inteiro e cole abaixo,
//  separado por vírgula.
// =====================================================

// -----------------------------------------------------
// 1. APRESENTAÇÃO INSTITUCIONAL
// -----------------------------------------------------
export const instituicao = {
  nome: "Fatec Indaiatuba",
  nomeCompleto: "Faculdade de Tecnologia de Indaiatuba",
  curso: "Curso Superior de Tecnologia em Desenvolvimento de Software Multiplataforma (DSM)",
  disciplina: "Técnicas de Programação I (TP I)",
  docente: "Prof.ª Waldinelly Costa",
  semestre: "2º semestre de 2026",
};

// -----------------------------------------------------
// 1. APRESENTAÇÃO PESSOAL
// -----------------------------------------------------
export const discente = {
  nome: "Moisés Shadeck",
  ra: "1051392611012",
  email: "moises.shadeck@aluno.cps.sp.gov.br",
  periodo: "Matinal",

  // Cada item vira um parágrafo do perfil
  perfil: [
    "Sou Moisés Shadeck e curso duas graduações ao mesmo tempo: estou no 2º semestre de Desenvolvimento de Software Multiplataforma (DSM) na Fatec Indaiatuba e no 2º semestre de Engenharia Agronômica.",
  ],

  // Cartão estilo diagrama de classe (UML) sobre a foto
  atributos: [
    { nome: "cursos", tipo: "String[]", valor: '{"DSM", "Eng. Agronômica"}' },
    { nome: "semestre", tipo: "int", valor: "2" },
    { nome: "faculdade", tipo: "String", valor: '"Fatec Indaiatuba"' },
  ],
  metodos: ["programar()", "cultivar()", "treinar()"],

  contatos: [
    { rotulo: "GitHub", link: "https://github.com/MsShadeck" },
    { rotulo: "LinkedIn", link: "https://linkedin.com/in/moisesshadeck" },
    { rotulo: "E-mail", link: "mailto:moises.shadeck@aluno.cps.sp.gov.br" },
  ],
};

// -----------------------------------------------------
// 2. DIÁRIO DE BORDO (5 aulas, em ordem)
// -----------------------------------------------------
export const diario = [
  {
    aula: 1,
    data: "07/08/2026",
    titulo: "Apresentação da disciplina",
    conceitos: ["Python", "POO", "Engenharia de Software", "UML", "Design Patterns", "Tratamento de exceções", "Testes de software", "Interfaces gráficas"],
    cenario: "Aula expositiva, sem cenário prático. Foi apresentado o que será desenvolvido ao longo do semestre.",
    duvidas:
      "Surgiu a dúvida sobre por que a disciplina usa Python e não uma linguagem com tipagem obrigatória. A professora explicou que Python permite aplicar todos os pilares da POO com uma sintaxe mais simples, deixando o foco no conceito e não na escrita do código. Também perguntamos o que são Design Patterns, e ficou combinado que serão vistos mais adiante.",
    discussoes:
      "A disciplina tem foco no desenvolvimento de aplicações em Python com os princípios da POO e boas práticas de Engenharia de Software: estruturar sistemas de forma organizada, reutilizável e robusta, organizar a arquitetura com UML e Design Patterns e garantir qualidade com tratamento de exceções, testes e interfaces gráficas.",
    dinamica: "Apresentação da disciplina pela professora: objetivos, conteúdos e o que será produzido durante o semestre.",
  },
  {
    aula: 2,
    data: "14/08/2026",
    titulo: "Atividade de revisão de POO",
    conceitos: ["Classes", "Objetos", "Herança", "Polimorfismo", "Encapsulamento"],
    cenario:
      "Análise de cenários de sistemas reais para identificar os cinco pilares da POO. Registrei a atividade com cenários próprios: a frota de máquinas de uma cooperativa agrícola e o catálogo de um viveiro de mudas (atividades 1 e 2).",
    duvidas:
      "A principal dúvida foi como diferenciar o que é classe e o que é objeto na leitura de um cenário. A resposta foi observar os nomes entre aspas ou com valores específicos, que costumam ser objetos, enquanto os tipos gerais são as classes. Outra dúvida foi se todo atributo precisa ser privado, e ficou claro que só os dados que exigem proteção ou validação.",
    discussoes:
      "Diferença entre a classe geral e as classes especializadas, como encontrar os objetos no texto de um cenário, polimorfismo como uma mesma ação que se comporta de formas diferentes e encapsulamento como proteção de dados sigilosos com regras para alteração.",
    dinamica: "Atividade prática: leitura de cenários e resposta a cinco questões, uma para cada pilar da POO.",
  },
  {
    aula: 3,
    data: "21/08/2026",
    titulo: "Conceitos de POO e boas práticas",
    conceitos: ["Classe base e subclasses", "Objetos", "Herança", "Polimorfismo", "Encapsulamento", "Boas práticas de código"],
    cenario:
      "Cinco cenários de sistemas diferentes, cada um descrito e implementado em Python aplicando os pilares da POO. Minhas versões estão nas atividades 3 a 7: hotel, aplicativo de transporte, streaming de música, estacionamento e sensores de uma horta.",
    duvidas:
      "Tive dúvida sobre quando criar uma subclasse e quando apenas adicionar um atributo na classe existente. A orientação foi criar subclasse quando o comportamento muda, e não só o valor. Também perguntei como marcar um atributo como privado em Python, e a resposta foi usar dois sublinhados antes do nome.",
    discussoes:
      "Como escolher a classe base, quando usar herança, sobrescrita de métodos para aplicar polimorfismo e boas práticas como nomes claros, validação de dados e atributos privados.",
    dinamica: "Atividade prática: descrição de cinco cenários e implementação dos códigos de cada um.",
  },
  {
    aula: 4,
    data: "28/08/2026",
    titulo: "Apresentação das atividades",
    conceitos: ["Revisão dos pilares da POO", "Leitura de código", "Comunicação técnica"],
    cenario: "Apresentação dos cenários e códigos desenvolvidos na atividade prática da aula anterior.",
    duvidas:
      "A dúvida foi sobre o quanto detalhar o código durante a apresentação. A orientação foi explicar primeiro o cenário e depois mostrar onde cada pilar aparece, sem ler o código linha por linha.",
    discussoes:
      "A professora reforçou a importância de justificar as escolhas de modelagem, e não apenas mostrar o código pronto. Percebi que vários colegas resolveram cenários parecidos de formas diferentes, o que mostra que não existe uma única modelagem correta.",
    dinamica: "Os alunos apresentaram suas atividades para a turma e para a professora.",
  },
  {
    aula: 5,
    data: "04/09/2026",
    titulo: "Prova 1",
    conceitos: ["Classes", "Objetos", "Atributos", "Métodos", "Encapsulamento", "Relações entre classes"],
    cenario: "Avaliação com questões conceituais, análise de cenários e escrita de código orientado a objetos, baseada nas atividades feitas em aula.",
    duvidas:
      "Na preparação, a maior dúvida foi diferenciar polimorfismo de sobrescrita simples de método e saber quando usar super() dentro de uma subclasse. Revisei os exemplos das atividades anteriores para esclarecer os dois pontos.",
    discussoes:
      "A parte conceitual e a identificação de classes e objetos nos cenários foram mais tranquilas. A escrita do código do zero exigiu mais atenção, principalmente na ordem dos parâmetros do construtor. Preciso reforçar a prática de escrever código sem consultar exemplos.",
    dinamica: "Prova individual e presencial, realizada no horário regular da aula.",
  },
];

// -----------------------------------------------------
// 3. REPOSITÓRIO DE ATIVIDADES E RESOLUÇÕES
//    "questoes" é opcional: use nas atividades de análise.
// -----------------------------------------------------
export const atividades = [
  {
    numero: 1,
    titulo: "Frota de máquinas de uma cooperativa",
    tipo: "Atividade de revisão, cenário 1 (Aula 2)",
    data: "14/08/2026",
    enunciado:
      "Uma cooperativa agrícola controla sua frota de máquinas. Toda máquina tem código de patrimônio, modelo e horas de uso. A frota é dividida em Trator, Colheitadeira e Pulverizador. As horas de uso só podem aumentar e são atualizadas apenas pelo registro de uso. Quando o sistema aciona a ação \"Realizar manutenção\", cada máquina age de um jeito: o trator faz troca de óleo, a colheitadeira revisa a plataforma de corte e o pulverizador calibra os bicos. Hoje foram cadastrados o trator \"T-01\" e a colheitadeira \"C-07\".",
    questoes: [
      { pergunta: "Quais seriam as classes deste sistema?", resposta: "A classe geral é Maquina. Trator, Colheitadeira e Pulverizador são as classes especializadas." },
      { pergunta: "Identifique os objetos citados no texto.", resposta: "O trator \"T-01\" e a colheitadeira \"C-07\"." },
      { pergunta: "Onde está ocorrendo a herança?", resposta: "Trator, Colheitadeira e Pulverizador herdam de Maquina o código, o modelo e as horas de uso." },
      { pergunta: "Onde está ocorrendo o polimorfismo?", resposta: "Na ação \"Realizar manutenção\": o nome é o mesmo para todas as máquinas, mas cada uma executa um procedimento diferente." },
      { pergunta: "Como o encapsulamento foi aplicado?", resposta: "As horas de uso ficam protegidas e só mudam pelo registro de uso, que bloqueia valores negativos. Assim o horímetro nunca volta para trás." },
    ],
    linguagem: "Python",
    tituloCodigo: "Modelagem em Python",
    arquivo: "frota.py",
    codigo: `
class Maquina:
    """Classe geral: tudo o que toda máquina da frota tem em comum."""

    def __init__(self, codigo, modelo):
        self.codigo = codigo
        self.modelo = modelo
        self.__horas_uso = 0  # atributo privado (encapsulamento)

    def registrar_uso(self, horas):
        # As horas de uso só podem aumentar
        if horas <= 0:
            raise ValueError("As horas de uso devem ser positivas")
        self.__horas_uso += horas

    @property
    def horas_uso(self):
        # Permite ler o valor, mas não alterar diretamente
        return self.__horas_uso

    def realizar_manutencao(self):
        raise NotImplementedError("Cada máquina define sua manutenção")


# Herança: as subclasses reaproveitam tudo de Maquina
class Trator(Maquina):
    def realizar_manutencao(self):  # polimorfismo
        return f"{self.codigo}: troca de óleo"


class Colheitadeira(Maquina):
    def realizar_manutencao(self):
        return f"{self.codigo}: revisão da plataforma de corte"


class Pulverizador(Maquina):
    def realizar_manutencao(self):
        return f"{self.codigo}: calibração dos bicos"


# Objetos citados no cenário
frota = [Trator("T-01", "TR-75"), Colheitadeira("C-07", "CH-550")]

for maquina in frota:
    print(maquina.realizar_manutencao())
`,
    explicacao:
      "Maquina concentra os atributos comuns e declara realizar_manutencao, que cada subclasse sobrescreve com seu próprio procedimento. As horas de uso usam dois sublinhados (__horas_uso), o que as torna privadas: só registrar_uso altera o valor, e a @property permite apenas a leitura. O laço final chama o mesmo método em objetos de classes diferentes, mostrando o polimorfismo na prática.",
  },
  {
    numero: 2,
    titulo: "Catálogo de um viveiro de mudas",
    tipo: "Atividade de revisão, cenário 2 (Aula 2)",
    data: "14/08/2026",
    enunciado:
      "O viveiro \"Raiz Forte\" criou um catálogo digital. Toda muda tem código, nome e preço de venda. O custo de produção é sigiloso: os vendedores não enxergam esse valor e apenas o administrador, informando uma senha, consegue alterá-lo. As mudas são divididas em Frutífera (com anos até a primeira produção), Ornamental (se precisa de sombra) e Hortaliça (dias até a colheita). Quando o cliente fecha a compra, o sistema aciona \"Preparar para entrega\": a frutífera é amarrada em um tutor, a ornamental é embrulhada em papel e a hortaliça vai em bandeja. Hoje um cliente comprou um \"Limoeiro Tahiti\" e uma \"Alface crespa\".",
    questoes: [
      { pergunta: "Quais seriam as classes deste sistema?", resposta: "A classe mãe é Muda. As subclasses são Frutifera, Ornamental e Hortalica." },
      { pergunta: "Identifique os objetos citados no texto.", resposta: "O \"Limoeiro Tahiti\" e a \"Alface crespa\"." },
      { pergunta: "Onde está ocorrendo a herança?", resposta: "As subclasses herdam de Muda o código, o nome e o preço, e cada uma acrescenta seu próprio atributo." },
      { pergunta: "Onde está ocorrendo o polimorfismo?", resposta: "Em \"Preparar para entrega\": a ação tem o mesmo nome para todas as mudas, mas o preparo muda conforme o tipo." },
      { pergunta: "Como o encapsulamento foi aplicado?", resposta: "O custo de produção é privado e só pode ser alterado pelo administrador por meio de um método que exige senha." },
    ],
    linguagem: "Python",
    tituloCodigo: "Modelagem em Python",
    arquivo: "viveiro.py",
    codigo: `
class Muda:
    """Classe mãe do catálogo do viveiro."""

    def __init__(self, codigo, nome, preco_venda, custo_producao):
        self.codigo = codigo
        self.nome = nome
        self.preco_venda = preco_venda
        self.__custo_producao = custo_producao  # sigiloso

    def alterar_custo(self, novo_custo, senha):
        # Só o administrador, com a senha, altera o custo
        if senha != "admin123":
            raise PermissionError("Acesso negado")
        self.__custo_producao = novo_custo

    def preparar_entrega(self):
        raise NotImplementedError


class Frutifera(Muda):
    def __init__(self, codigo, nome, preco_venda, custo_producao, anos_ate_produzir):
        super().__init__(codigo, nome, preco_venda, custo_producao)  # herança
        self.anos_ate_produzir = anos_ate_produzir

    def preparar_entrega(self):  # polimorfismo
        return f"{self.nome}: amarrar em tutor"


class Ornamental(Muda):
    def __init__(self, codigo, nome, preco_venda, custo_producao, precisa_sombra):
        super().__init__(codigo, nome, preco_venda, custo_producao)
        self.precisa_sombra = precisa_sombra

    def preparar_entrega(self):
        return f"{self.nome}: embrulhar em papel"


class Hortalica(Muda):
    def __init__(self, codigo, nome, preco_venda, custo_producao, dias_ate_colheita):
        super().__init__(codigo, nome, preco_venda, custo_producao)
        self.dias_ate_colheita = dias_ate_colheita

    def preparar_entrega(self):
        return f"{self.nome}: acomodar em bandeja"


compra = [
    Frutifera("F10", "Limoeiro Tahiti", 45.0, 18.0, 3),
    Hortalica("H02", "Alface crespa", 2.5, 0.8, 45),
]

for muda in compra:
    print(muda.preparar_entrega())
`,
    explicacao:
      "Cada subclasse chama super().__init__ para reaproveitar o construtor de Muda e depois adiciona o atributo que só ela tem. O custo de produção é privado e o único caminho para alterá-lo é alterar_custo, que confere a senha e lança PermissionError se ela estiver errada. O método preparar_entrega é sobrescrito em cada tipo de muda.",
  },
  {
    numero: 3,
    titulo: "Reservas de um hotel",
    tipo: "Atividade prática, cenário 1 (Aula 3)",
    data: "21/08/2026",
    enunciado:
      "O sistema do hotel possui a classe Quarto, com as categorias Standard e Suíte, e objetos que representam cada quarto, como o 101 e a suíte 305. A herança organiza as categorias, o polimorfismo calcula a diária de forma diferente para cada uma (a suíte inclui café da manhã) e o encapsulamento protege a situação do quarto, que só muda pelo check-in e pelo check-out.",
    linguagem: "Python",
    arquivo: "hotel.py",
    codigo: `
class Quarto:
    def __init__(self, numero, valor_base):
        self.numero = numero
        self.valor_base = valor_base
        self.__ocupado = False  # só muda por check-in/check-out

    def check_in(self):
        if self.__ocupado:
            raise ValueError(f"Quarto {self.numero} já está ocupado")
        self.__ocupado = True

    def check_out(self):
        self.__ocupado = False

    @property
    def ocupado(self):
        return self.__ocupado

    def calcular_diaria(self):
        return self.valor_base


class Standard(Quarto):
    pass  # usa a diária da classe mãe


class Suite(Quarto):
    CAFE_DA_MANHA = 60.0

    def calcular_diaria(self):  # polimorfismo
        return self.valor_base + self.CAFE_DA_MANHA


quartos = [Standard(101, 250.0), Suite(305, 480.0)]
for quarto in quartos:
    print(quarto.numero, quarto.calcular_diaria())
`,
    explicacao:
      "Standard não precisa reescrever nada e usa a diária de Quarto, enquanto Suite sobrescreve calcular_diaria para somar o café da manhã. A situação de ocupação é privada: o check_in impede ocupar um quarto já ocupado, garantindo que o estado do objeto seja sempre válido.",
  },
  {
    numero: 4,
    titulo: "Aplicativo de transporte",
    tipo: "Atividade prática, cenário 2 (Aula 3)",
    data: "21/08/2026",
    enunciado:
      "O aplicativo possui a classe Corrida, que serve de base para CorridaEconomica e CorridaExecutiva. As corridas de Ana e de Bruno são objetos dessas classes. O polimorfismo faz com que o método calcular_tarifa tenha preço por quilômetro diferente em cada categoria, e o encapsulamento protege a avaliação do motorista, que só aceita notas de 1 a 5.",
    linguagem: "Python",
    arquivo: "transporte.py",
    codigo: `
class Corrida:
    TAXA_FIXA = 5.0

    def __init__(self, passageiro, distancia_km):
        self.passageiro = passageiro
        self.distancia_km = distancia_km
        self.__avaliacao = None  # protegida

    def avaliar(self, nota):
        # Validação: a nota precisa estar entre 1 e 5
        if not 1 <= nota <= 5:
            raise ValueError("A nota deve ser de 1 a 5")
        self.__avaliacao = nota

    def calcular_tarifa(self):
        raise NotImplementedError


class CorridaEconomica(Corrida):
    def calcular_tarifa(self):
        return self.TAXA_FIXA + self.distancia_km * 1.80


class CorridaExecutiva(Corrida):
    def calcular_tarifa(self):
        return self.TAXA_FIXA + self.distancia_km * 3.20


corridas = [CorridaEconomica("Ana", 8), CorridaExecutiva("Bruno", 8)]
for corrida in corridas:
    print(corrida.passageiro, round(corrida.calcular_tarifa(), 2))
`,
    explicacao:
      "A taxa fixa é um atributo de classe compartilhado por todas as corridas. As duas subclasses implementam calcular_tarifa com valores próprios por quilômetro, então a mesma distância gera preços diferentes. A avaliação é privada e o método avaliar rejeita qualquer nota fora do intervalo permitido.",
  },
  {
    numero: 5,
    titulo: "Streaming de música",
    tipo: "Atividade prática, cenário 3 (Aula 3)",
    data: "21/08/2026",
    enunciado:
      "O serviço de streaming possui a classe Assinatura, com os planos Gratuito e Premium, e objetos representando cada assinante. A herança organiza os planos a partir de uma classe base, o polimorfismo define como cada plano reproduz uma música (o gratuito toca um anúncio antes) e o encapsulamento protege a senha da conta, que só pode ser trocada informando a senha atual.",
    linguagem: "Python",
    arquivo: "streaming.py",
    codigo: `
class Assinatura:
    def __init__(self, usuario, senha):
        self.usuario = usuario
        self.__senha = senha  # nunca fica exposta

    def trocar_senha(self, senha_atual, nova_senha):
        if senha_atual != self.__senha:
            raise PermissionError("Senha atual incorreta")
        if len(nova_senha) < 8:
            raise ValueError("A nova senha precisa de 8 caracteres")
        self.__senha = nova_senha

    def reproduzir(self, musica):
        return f"Tocando {musica}"


class Gratuito(Assinatura):
    def reproduzir(self, musica):  # polimorfismo
        return "Anúncio... " + super().reproduzir(musica)


class Premium(Assinatura):
    def reproduzir(self, musica):
        return super().reproduzir(musica) + " em alta qualidade"


assinantes = [Gratuito("carla", "12345678"), Premium("davi", "senha2026")]
for assinante in assinantes:
    print(assinante.usuario, "->", assinante.reproduzir("Música X"))
`,
    explicacao:
      "Os planos sobrescrevem reproduzir, mas reaproveitam o comportamento da classe mãe com super(): o gratuito adiciona o anúncio antes e o premium adiciona a qualidade depois. A senha é privada e trocar_senha aplica duas regras: confirmar a senha atual e exigir no mínimo 8 caracteres na nova.",
  },
  {
    numero: 6,
    titulo: "Estacionamento",
    tipo: "Atividade prática, cenário 4 (Aula 3)",
    data: "21/08/2026",
    enunciado:
      "O sistema do estacionamento possui a classe Veiculo, com as categorias Carro e Moto, e objetos que representam cada veículo que entra. A herança organiza as categorias, o polimorfismo calcula o valor a pagar com tarifas por hora diferentes para carro e moto e o encapsulamento protege a placa, que não pode ser alterada depois da entrada.",
    linguagem: "Python",
    arquivo: "estacionamento.py",
    codigo: `
class Veiculo:
    def __init__(self, placa):
        self.__placa = placa.upper()

    @property
    def placa(self):
        # Só leitura: não existe setter, então a placa não muda
        return self.__placa

    def calcular_valor(self, horas):
        raise NotImplementedError


class Carro(Veiculo):
    def calcular_valor(self, horas):
        return 10.0 + (horas - 1) * 6.0 if horas > 1 else 10.0


class Moto(Veiculo):
    def calcular_valor(self, horas):
        return horas * 4.0


patio = [Carro("abc1d23"), Moto("xyz9k88")]
for veiculo in patio:
    print(veiculo.placa, veiculo.calcular_valor(3))
`,
    explicacao:
      "A placa é privada e exposta apenas por uma @property sem setter, então tentar mudá-la gera erro. O carro paga um valor pela primeira hora e outro pelas seguintes, enquanto a moto paga um valor fixo por hora: o mesmo método calcular_valor, com regras diferentes em cada classe.",
  },
  {
    numero: 7,
    titulo: "Sensores de uma horta",
    tipo: "Atividade prática, cenário 5 (Aula 3)",
    data: "21/08/2026",
    enunciado:
      "O sistema de monitoramento de uma horta possui a classe Sensor, com as subclasses SensorUmidade e SensorTemperatura, e objetos representando cada sensor instalado nos canteiros. A herança organiza os tipos de sensor, o polimorfismo faz cada um gerar um alerta diferente a partir da sua leitura e o encapsulamento protege o ajuste de calibração, que só aceita valores entre -5 e 5.",
    linguagem: "Python",
    arquivo: "horta.py",
    codigo: `
class Sensor:
    def __init__(self, canteiro):
        self.canteiro = canteiro
        self.__calibracao = 0.0  # ajuste protegido

    def calibrar(self, ajuste):
        if not -5 <= ajuste <= 5:
            raise ValueError("Ajuste fora do limite permitido")
        self.__calibracao = ajuste

    def ler(self, valor_bruto):
        # A leitura final sempre considera a calibração
        return valor_bruto + self.__calibracao

    def gerar_alerta(self, valor_bruto):
        raise NotImplementedError


class SensorUmidade(Sensor):
    def gerar_alerta(self, valor_bruto):
        if self.ler(valor_bruto) < 30:
            return f"Canteiro {self.canteiro}: solo seco, ligar irrigação"
        return f"Canteiro {self.canteiro}: umidade adequada"


class SensorTemperatura(Sensor):
    def gerar_alerta(self, valor_bruto):
        if self.ler(valor_bruto) > 35:
            return f"Canteiro {self.canteiro}: calor excessivo, acionar sombrite"
        return f"Canteiro {self.canteiro}: temperatura adequada"


sensores = [SensorUmidade("A1"), SensorTemperatura("B2")]
sensores[0].calibrar(2)
print(sensores[0].gerar_alerta(25))
print(sensores[1].gerar_alerta(37))
`,
    explicacao:
      "O método ler, herdado por todos os sensores, aplica a calibração privada antes de devolver o valor. Cada subclasse implementa gerar_alerta com o seu próprio limite e mensagem. A calibração só pode ser ajustada pelo método calibrar, que bloqueia valores fora do intervalo seguro.",
  },
];

// -----------------------------------------------------
// 4. ESCOPO DO PROJETO POO
// -----------------------------------------------------
export const projeto = {
  tema: "AgroGestor: sistema de gestão de lavouras",
  contexto:
    "Pequenos e médios produtores rurais costumam controlar talhões, safras, insumos e colheitas em cadernos ou planilhas soltas, o que dificulta saber quanto foi gasto e quanto cada área produziu. O AgroGestor organiza essas informações em um só lugar: o produtor cadastra suas fazendas e talhões, registra cada safra do plantio à colheita, controla o estoque de insumos e de grãos e acompanha a produtividade de cada área.",

  equipe: [
    { nome: "Moisés Shadeck", ra: "1051392611012", responsabilidade: "Modelagem das classes, diagrama UML e documentação" },
    { nome: "Homer Betinatti", ra: "105139261016", responsabilidade: "Implementação das regras de negócio, validações e testes" },
  ],

  // Os códigos RN01, RN02... são gerados automaticamente
  regras: [
    "Todo produtor deve ser cadastrado com nome e CPF, e não pode existir dois produtores com o mesmo CPF.",
    "Toda fazenda deve ter exatamente um produtor responsável. Um produtor pode ter várias fazendas.",
    "A área de um talhão deve ser maior que zero, e a soma das áreas dos talhões não pode ultrapassar a área total da fazenda.",
    "Cada talhão pode ter apenas uma safra em andamento por vez.",
    "Toda safra deve informar cultura, data de plantio e previsão de colheita. A data de colheita não pode ser anterior à data de plantio.",
    "Aplicações de insumo só podem ser registradas em safras em andamento, com quantidade maior que zero.",
    "O estoque de um insumo nunca pode ficar negativo: cada aplicação desconta automaticamente do estoque e é bloqueada se não houver quantidade suficiente.",
    "Registrar a colheita encerra a safra. Depois de encerrada, a safra não aceita novas aplicações de insumo.",
    "O silo não pode receber grãos acima da sua capacidade, e retiradas não podem ser maiores que o estoque armazenado.",
    "A produtividade da safra (sacas por hectare) é calculada pelo sistema, dividindo a produção colhida pela área do talhão.",
  ],

  // Classes previstas para o sistema (primeira versão da modelagem)
  classes: [
    { nome: "Produtor", descricao: "Nome, CPF e contato. Pode ser responsável por várias fazendas." },
    { nome: "Fazenda", descricao: "Nome, cidade e área total. Tem um produtor responsável e reúne vários talhões." },
    { nome: "Talhao", descricao: "Identificação e área em hectares. Guarda o histórico de safras daquela área." },
    { nome: "Safra", descricao: "Cultura, datas de plantio e colheita, situação e produção colhida. Calcula a produtividade." },
    { nome: "Insumo", descricao: "Nome, tipo (semente, fertilizante, defensivo), unidade e quantidade em estoque." },
    { nome: "Silo", descricao: "Grão armazenado, capacidade e estoque. Controla entradas e retiradas com validação." },
  ],
};
