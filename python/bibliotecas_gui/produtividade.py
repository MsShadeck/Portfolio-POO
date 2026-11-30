import math  # usado para recusar valores como "nan" e "inf"
import tkinter as tk  # biblioteca gráfica que acompanha o Python
from tkinter import ttk  # widgets do Tkinter com suporte a temas


def ler_positivo(texto):
    numero = float(texto.replace(",", "."))  # aceita vírgula decimal
    if not math.isfinite(numero) or numero <= 0:  # valida o número
        raise ValueError("O valor deve ser positivo")
    return numero


class AppProdutividade(tk.Tk):  # a janela herda os recursos de tk.Tk
    def __init__(self):
        super().__init__()  # inicializa a janela
        self.title("Produtividade da lavoura")  # texto da barra de título
        self.resizable(False, False)  # mantém o tamanho da janela

        quadro = ttk.Frame(self, padding=20)  # área com margem interna
        quadro.grid()  # coloca a área na janela

        # Linha 0: rótulo e campo da produção
        ttk.Label(quadro, text="Produção (sacas):").grid(row=0, column=0, sticky="w")
        self.producao = ttk.Entry(quadro)
        self.producao.grid(row=0, column=1, padx=(10, 0), pady=5)

        # Linha 1: rótulo e campo da área
        ttk.Label(quadro, text="Área (hectares):").grid(row=1, column=0, sticky="w")
        self.area = ttk.Entry(quadro)
        self.area.grid(row=1, column=1, padx=(10, 0), pady=5)

        # command recebe o método sem parênteses: ele só roda no clique
        botao = ttk.Button(quadro, text="Calcular", command=self.calcular)
        botao.grid(row=2, column=0, columnspan=2, sticky="ew", pady=10)

        # StringVar atualiza o texto do rótulo automaticamente
        self.resultado = tk.StringVar(value="Informe os dados da colheita.")
        saida = ttk.Label(quadro, textvariable=self.resultado)
        saida.grid(row=3, column=0, columnspan=2, sticky="w")

        self.producao.focus()  # o cursor começa no primeiro campo

    def calcular(self):
        try:
            producao = ler_positivo(self.producao.get())  # lê e valida
            area = ler_positivo(self.area.get())
            self.resultado.set(f"Resultado: {producao / area:.2f} sacas/ha")
        except ValueError:  # texto inválido, zero ou valor negativo
            self.resultado.set("Digite números maiores que zero.")


if __name__ == "__main__":
    AppProdutividade().mainloop()  # abre a janela e aguarda os eventos
