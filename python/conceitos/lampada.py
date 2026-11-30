class Lampada:
    """Molde para as lâmpadas de um sistema residencial."""

    def __init__(self, cor):
        self.cor = cor
        self.ligada = False  # toda lâmpada começa apagada

    def acender(self):
        self.ligada = True
        return f"A lâmpada {self.cor} acendeu."


if __name__ == "__main__":
    lampada = Lampada("amarela")
    print("Cor:", lampada.cor)
    print(lampada.acender())
