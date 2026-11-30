class Funcionario:
    def __init__(self, nome, salario):
        self.nome = nome
        self.salario = salario

    def trabalhar(self):
        return f"{self.nome} está trabalhando."


class Gerente(Funcionario):
    def __init__(self, nome, salario, senha_sistema):
        super().__init__(nome, salario)  # reaproveita o construtor da classe pai
        self.senha_sistema = senha_sistema  # atributo exclusivo de Gerente

    def gerenciar(self):
        return f"{self.nome} está gerenciando a equipe."


if __name__ == "__main__":
    gerente = Gerente("Marina", 7500.0, "senha-de-exemplo")
    print(f"{gerente.nome} recebe R$ {gerente.salario:.2f}")  # atributos herdados
    print(gerente.trabalhar())  # método herdado
    print(gerente.gerenciar())  # método exclusivo
    # Acessa o atributo exclusivo sem mostrar a senha na tela
    print("Senha cadastrada:", "sim" if gerente.senha_sistema else "não")
