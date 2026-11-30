class TV:
    def ligar(self):
        return "TV: carregando a tela inicial."


class ArCondicionado:
    def ligar(self):
        return "Ar-condicionado: iniciando a refrigeração."


def ativar_aparelho(aparelho):
    # Não importa a classe: basta o objeto ter o método ligar()
    print(aparelho.ligar())


if __name__ == "__main__":
    ativar_aparelho(TV())
    ativar_aparelho(ArCondicionado())
