# Exemplo 1 do roteiro da Prof.ª Waldinelly Costa (13/11/2026)
import tkinter as tk
from tkinter import messagebox


# Função executada ao clicar no botão
def botao_click():
    nome = entry_nome.get()  # obtém o texto digitado na caixa de entrada

    if nome.strip() != "":  # valida se o campo não está vazio
        messagebox.showinfo("Mensagem", f"Olá, {nome}! Bem-vindo(a) à interface.")
    else:
        messagebox.showwarning("Aviso", "Por favor, digite o seu nome.")


# Configuração da janela principal
janela = tk.Tk()
janela.title("Meu Primeiro App em Python")
janela.geometry("350x200")

# Elementos visuais (widgets)
label_instrucao = tk.Label(janela, text="Digite o seu nome abaixo:", font=("Arial", 11))
label_instrucao.pack(pady=10)

entry_nome = tk.Entry(janela, font=("Arial", 11), width=25)
entry_nome.pack(pady=5)

botao_enviar = tk.Button(
    janela,
    text="Clique Aqui",
    font=("Arial", 10, "bold"),
    bg="#1E3A8A",
    fg="white",
    command=botao_click,
)
botao_enviar.pack(pady=15)

# Mantém a janela em execução
janela.mainloop()
