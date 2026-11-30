# Exemplo 2 do roteiro da Prof.ª Waldinelly Costa (13/11/2026)
import tkinter as tk
from tkinter import messagebox


# Função executada ao clicar em cadastrar
def cadastrar_aluno():
    nome = entry_nome.get()
    nota1 = entry_nota1.get()
    nota2 = entry_nota2.get()

    # Validação de campos vazios
    if nome.strip() == "" or nota1.strip() == "" or nota2.strip() == "":
        messagebox.showerror("Erro", "Preencha todos os campos!")
        return

    try:
        # Conversão das notas e cálculo da média
        n1 = float(nota1)
        n2 = float(nota2)
        media = (n1 + n2) / 2
        situacao = "Aprovado(a)" if media >= 6.0 else "Reprovado(a)"

        mensagem = f"Aluno(a): {nome}\nMédia: {media:.2f}\nSituação: {situacao}"
        messagebox.showinfo("Cadastro Realizado", mensagem)

        # Limpeza dos campos após o cadastro
        entry_nome.delete(0, tk.END)
        entry_nota1.delete(0, tk.END)
        entry_nota2.delete(0, tk.END)

    except ValueError:
        messagebox.showerror("Erro de Formato", "Digite apenas números válidos nas notas.")


# Janela principal
janela = tk.Tk()
janela.title("Sistema Acadêmico - Cadastro de Alunos")
janela.geometry("380x320")
janela.config(bg="#F1F5F9")

# Rótulo e campo: nome
tk.Label(
    janela, text="Nome do Aluno:", bg="#F1F5F9", font=("Arial", 10, "bold")
).pack(anchor="w", padx=40, pady=(20, 2))
entry_nome = tk.Entry(janela, font=("Arial", 11), width=28)
entry_nome.pack(padx=40)

# Rótulo e campo: nota 1
tk.Label(
    janela, text="Nota 1:", bg="#F1F5F9", font=("Arial", 10, "bold")
).pack(anchor="w", padx=40, pady=(10, 2))
entry_nota1 = tk.Entry(janela, font=("Arial", 11), width=28)
entry_nota1.pack(padx=40)

# Rótulo e campo: nota 2
tk.Label(
    janela, text="Nota 2:", bg="#F1F5F9", font=("Arial", 10, "bold")
).pack(anchor="w", padx=40, pady=(10, 2))
entry_nota2 = tk.Entry(janela, font=("Arial", 11), width=28)
entry_nota2.pack(padx=40)

botao_cadastrar = tk.Button(
    janela,
    text="Cadastrar Aluno",
    font=("Arial", 11, "bold"),
    bg="#1E3A8A",
    fg="white",
    width=23,
    command=cadastrar_aluno,
)
botao_cadastrar.pack(pady=25)

janela.mainloop()
