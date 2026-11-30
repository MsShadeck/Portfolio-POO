# Atividade 1
class Email:
    def __init__(self, remetente, destinatario, assunto):
        self.remetente = remetente
        self.destinatario = destinatario
        self.assunto = assunto

    def enviar(self):
        return f"De {self.remetente} para {self.destinatario}: '{self.assunto}' enviado."


# Atividade 2
class Produto:
    def __init__(self, nome, preco, quantidade_estoque):
        self.nome = nome
        self.preco = preco
        self.quantidade_estoque = quantidade_estoque

    def valor_total_estoque(self):
        return self.preco * self.quantidade_estoque


# Atividade 3
class Smartphone:
    def __init__(self, marca, modelo, capacidade_bateria):
        self.marca = marca
        self.modelo = modelo
        self.capacidade_bateria = capacidade_bateria  # em mAh

    def carregar(self, minutos):
        print(f"{self.marca} {self.modelo} está carregando por {minutos} minutos.")


# Atividade 4
class Funcionario:
    def __init__(self, nome, cargo, salario):
        self.nome = nome
        self.cargo = cargo
        self.salario = salario

    def promover(self, novo_cargo, novo_salario):
        self.cargo = novo_cargo
        self.salario = novo_salario


# Atividade 5
class LivroBiblioteca:
    def __init__(self, titulo, autor):
        self.titulo = titulo
        self.autor = autor
        self.disponivel = True

    def emprestar(self):
        if not self.disponivel:
            return f"'{self.titulo}' já está emprestado."
        self.disponivel = False
        return f"'{self.titulo}' emprestado com sucesso."
