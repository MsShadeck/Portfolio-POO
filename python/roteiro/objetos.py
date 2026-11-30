from classes import Email, Funcionario, LivroBiblioteca, Produto, Smartphone

print("--- Atividade 6: e-mails ---")
email_1 = Email("ana@example.com", "bruno@example.com", "Reunião")
email_2 = Email("carla@example.com", "davi@example.com", "Relatório")
print(email_1.enviar())
print(email_2.enviar())

print("--- Atividade 7: estoque ---")
produtos = [
    Produto("Teclado", 120.0, 10),
    Produto("Mouse", 60.0, 25),
    Produto("Monitor", 900.0, 4),
]
for produto in produtos:
    print(f"{produto.nome}: R$ {produto.valor_total_estoque():.2f}")

print("--- Atividade 8: smartphones ---")
celular_1 = Smartphone("Marca A", "A10", 4500)
celular_2 = Smartphone("Marca B", "B20", 5000)
for celular, minutos in [(celular_1, 30), (celular_2, 45)]:
    print(f"{celular.marca} {celular.modelo}: {celular.capacidade_bateria} mAh")
    celular.carregar(minutos)

print("--- Atividade 9: promoção ---")
funcionario = Funcionario("Elisa", "Analista", 4000.0)
print(f"Antes: {funcionario.nome}, {funcionario.cargo}, R$ {funcionario.salario:.2f}")
funcionario.promover("Coordenadora", 5500.0)
print(f"Depois: {funcionario.nome}, {funcionario.cargo}, R$ {funcionario.salario:.2f}")

print("--- Atividade 10: empréstimo ---")
livro = LivroBiblioteca("Dom Casmurro", "Machado de Assis")
print(livro.emprestar())
print(livro.emprestar())  # a segunda tentativa é recusada
