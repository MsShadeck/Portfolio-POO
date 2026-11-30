# Adaptado do gabarito da Prof.ª Waldinelly Costa (13/11/2026)
from abc import ABC, abstractmethod


class Usuario(ABC):
    """Classe base abstrata: não pode ser instanciada diretamente."""

    def __init__(self, nome, identificacao):
        self.nome = nome
        self.__identificacao = identificacao
        self.__livros_emprestados = 0

    def obter_identificacao(self):
        return self.__identificacao

    def obter_livros_emprestados(self):
        return self.__livros_emprestados

    def emprestar_livro(self):
        self.__livros_emprestados += 1

    def devolver_livro(self):
        if self.__livros_emprestados == 0:
            raise ValueError(f"{self.nome} não possui livros emprestados.")
        self.__livros_emprestados -= 1

    @abstractmethod
    def calcular_multa(self, dias_atraso):
        """Cada perfil calcula a multa com a própria taxa."""


class Aluno(Usuario):
    def __init__(self, nome, identificacao, curso):
        super().__init__(nome, identificacao)
        self.curso = curso

    def calcular_multa(self, dias_atraso):
        return dias_atraso * 2.00


class Professor(Usuario):
    def __init__(self, nome, identificacao, departamento):
        super().__init__(nome, identificacao)
        self.departamento = departamento

    def calcular_multa(self, dias_atraso):
        return dias_atraso * 1.00


class Livro:
    def __init__(self, titulo, autor):
        self.titulo = titulo
        self.autor = autor
        self.__disponivel = True

    def esta_disponivel(self):
        return self.__disponivel

    def emprestar(self):
        if not self.__disponivel:
            raise ValueError(f"'{self.titulo}' já está emprestado.")
        self.__disponivel = False

    def devolver(self):
        self.__disponivel = True


def ler_opcao(mensagem, opcoes):
    """Repete a pergunta até receber uma das opções válidas."""
    while True:
        resposta = input(mensagem).strip().upper()
        if resposta in opcoes:
            return resposta
        print("Opção inválida.")


def ler_dias(mensagem):
    """Aceita somente números inteiros a partir de zero."""
    while True:
        try:
            dias = int(input(mensagem))
            if dias >= 0:
                return dias
        except ValueError:
            pass  # letras também caem na mensagem abaixo
        print("Digite um número inteiro igual ou maior que zero.")


def cadastrar_usuario():
    tipo = ler_opcao("Você é [1] Aluno ou [2] Professor? ", ("1", "2"))
    nome = input("Nome completo: ").strip()
    if tipo == "1":
        return Aluno(nome, input("RA: ").strip(), input("Curso: ").strip())
    return Professor(nome, input("ID: ").strip(), input("Departamento: ").strip())


def main():
    print("=== SISTEMA DE BIBLIOTECA ===")
    catalogo = [
        Livro("Engenharia de Software", "Ian Sommerville"),
        Livro("Python para Análise de Dados", "Wes McKinney"),
        Livro("Banco de Dados Relacionais", "Elmasri & Navathe"),
    ]
    for numero, livro in enumerate(catalogo, start=1):
        status = "Disponível" if livro.esta_disponivel() else "Emprestado"
        print(f"[{numero}] {livro.titulo} - {livro.autor} ({status})")

    usuario = cadastrar_usuario()
    escolha = int(ler_opcao("Número do livro (1 a 3): ", ("1", "2", "3")))
    livro = catalogo[escolha - 1]
    livro.emprestar()
    usuario.emprestar_livro()
    print(f"'{livro.titulo}' emprestado para {usuario.nome}.")

    if ler_opcao("Devolver agora? (S/N): ", ("S", "N")) == "S":
        dias = ler_dias("Dias de atraso: ")
        livro.devolver()
        usuario.devolver_livro()
        print(f"Livro devolvido. Multa: R$ {usuario.calcular_multa(dias):.2f}")
    else:
        print("Empréstimo mantido ativo.")


if __name__ == "__main__":
    main()
