# Atividade 16
class Notificacao:
    def enviar(self):
        raise NotImplementedError("Cada canal define como enviar")


class NotificacaoEmail(Notificacao):
    def enviar(self):
        return "Notificação enviada por e-mail."


class NotificacaoSMS(Notificacao):
    def enviar(self):
        return "Notificação enviada por SMS."


# Atividade 17
class DocumentoPDF:
    def imprimir(self):
        return "Imprimindo documento PDF."


class DocumentoWord:
    def imprimir(self):
        return "Imprimindo documento Word."


def imprimir_documento(documento):
    print(documento.imprimir())


# Atividade 18 (tarifas fictícias)
class FreteSedex:
    def calcular_preco(self, peso):
        return 20.0 + peso * 5.0


class FreteTransportadora:
    def calcular_preco(self, peso):
        return 35.0 + peso * 2.0


def mostrar_frete(frete, peso):
    # O objeto recebido (injetado) define a regra de cálculo
    print(f"{type(frete).__name__}: R$ {frete.calcular_preco(peso):.2f}")


# Atividade 19
class Instrumento:
    def tocar(self):
        raise NotImplementedError("Cada instrumento define seu som")


class Violao(Instrumento):
    def tocar(self):
        return "Violão: dedilhando as cordas."


class Bateria(Instrumento):
    def tocar(self):
        return "Bateria: marcando o ritmo."


# Atividade 20
class Cargo:
    def __init__(self, salario_base):
        self.salario_base = salario_base

    def calcular_bonus(self):
        raise NotImplementedError("Cada cargo define seu bônus")


class Desenvolvedor(Cargo):
    def calcular_bonus(self):
        return self.salario_base * 0.10


class Gerente(Cargo):
    def calcular_bonus(self):
        return self.salario_base * 0.20 + 500.0


if __name__ == "__main__":
    for notificacao in (NotificacaoEmail(), NotificacaoSMS()):
        print(notificacao.enviar())

    for documento in (DocumentoPDF(), DocumentoWord()):
        imprimir_documento(documento)

    for frete in (FreteSedex(), FreteTransportadora()):
        mostrar_frete(frete, 8)

    for instrumento in (Violao(), Bateria()):
        print(instrumento.tocar())

    for cargo in (Desenvolvedor(5000.0), Gerente(8000.0)):
        print(f"{type(cargo).__name__}: bônus de R$ {cargo.calcular_bonus():.2f}")
