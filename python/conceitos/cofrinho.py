class Cofrinho:
    def __init__(self):
        self.__dinheiro = 0.0  # privado: só os métodos da classe alteram

    def depositar(self, valor):
        if valor > 0:
            self.__dinheiro += valor
        else:
            print("Erro: o depósito deve ser maior que zero.")

    def ver_saldo(self):
        return self.__dinheiro


if __name__ == "__main__":
    cofrinho = Cofrinho()
    cofrinho.depositar(25.50)
    cofrinho.depositar(-10)  # recusado pela validação
    print(f"Saldo: R$ {cofrinho.ver_saldo():.2f}")
