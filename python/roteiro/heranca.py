# Atividade 11
class Usuario:
    def __init__(self, nome, email):
        self.nome = nome
        self.email = email


class Administrador(Usuario):
    def __init__(self, nome, email, nivel_acesso):
        super().__init__(nome, email)
        self.nivel_acesso = nivel_acesso

    def exibir_permissoes(self):
        return f"{self.nome} (nível {self.nivel_acesso}): criar, editar e excluir usuários."


# Atividade 12
class Veiculo:
    def __init__(self, marca, ano):
        self.marca = marca
        self.ano = ano


class Caminhao(Veiculo):
    def __init__(self, marca, ano, capacidade_carga_toneladas):
        super().__init__(marca, ano)
        self.capacidade_carga_toneladas = capacidade_carga_toneladas

    def descrever(self):
        return f"Caminhão {self.marca} ({self.ano}), carga de {self.capacidade_carga_toneladas} t."


# Atividade 13
class Eletrodomestico:
    def __init__(self, voltagem, preco):
        self.voltagem = voltagem
        self.preco = preco


class Microondas(Eletrodomestico):
    def __init__(self, voltagem, preco, potencia_watts):
        super().__init__(voltagem, preco)
        self.potencia_watts = potencia_watts

    def aquecer(self, segundos):
        return f"Micro-ondas {self.voltagem} V: {segundos} s a {self.potencia_watts} W."


# Atividade 14
class ContaBancaria:
    def __init__(self, titular, saldo):
        self.titular = titular
        self.saldo = saldo


class ContaPoupanca(ContaBancaria):
    def __init__(self, titular, saldo, taxa_rendimento):
        super().__init__(titular, saldo)
        self.taxa_rendimento = taxa_rendimento  # 0.01 representa 1%

    def aplicar_rendimento(self):
        self.saldo += self.saldo * self.taxa_rendimento


# Atividade 15
class Animal:
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

    def emitir_som(self):
        return "Som de animal"


class Gato(Animal):
    def __init__(self, nome, idade, raca):
        super().__init__(nome, idade)
        self.raca = raca

    def emitir_som(self):  # sobrescreve o método de Animal
        return "Miau!"


if __name__ == "__main__":
    print(Administrador("Ana", "ana@example.com", 3).exibir_permissoes())
    print(Caminhao("Marca C", 2022, 14).descrever())
    print(Microondas(127, 650.0, 1200).aquecer(30))

    poupanca = ContaPoupanca("Bruno", 1000.0, 0.01)
    poupanca.aplicar_rendimento()
    print(f"Saldo de {poupanca.titular}: R$ {poupanca.saldo:.2f}")

    gato = Gato("Mingau", 2, "Siamês")
    print(f"{gato.nome} ({gato.raca}): {gato.emitir_som()}")
