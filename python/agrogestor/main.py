"""Etapa 4: simulação do AgroGestor no console, com dados fictícios."""

from datetime import date

from insumos import Defensivo, Fertilizante, Semente
from modelos import CadastroProdutores, Fazenda, Produtor, Silo


def testar_bloqueio(descricao, acao, *argumentos):
    """Executa uma operação inválida e mostra a regra que a bloqueou."""
    try:
        acao(*argumentos)
    except ValueError as erro:
        print(f"[BLOQUEADO] {descricao}: {erro}")
    else:
        raise RuntimeError(f"A operação deveria ser bloqueada: {descricao}")


def main():
    print("=== AGROGESTOR ===")

    print("\n--- Cadastros ---")
    cadastro = CadastroProdutores()
    produtor = Produtor("Produtor Exemplo", "000.000.000-00")
    cadastro.cadastrar(produtor)
    fazenda = Fazenda("Boa Terra", "Indaiatuba", 100, produtor)
    talhao = fazenda.criar_talhao("T-01", 40)
    for item in (produtor, fazenda, talhao):
        print(item)  # chama o __str__ de cada classe

    print("\n--- Safra e insumos ---")
    safra = talhao.iniciar_safra("Soja", date(2026, 1, 10), date(2026, 5, 10))
    print(safra)
    insumos = [
        Semente("Soja", "kg", 50),
        Fertilizante("NPK", "kg", 200),
        Defensivo("Produto Exemplo", "L", 2, 30),
    ]
    for insumo in insumos:
        insumo.adicionar(10000)
        # Polimorfismo: a mesma chamada usa a regra de cada classe
        quantidade = insumo.calcular_quantidade(talhao.area)
        safra.aplicar_insumo(insumo, quantidade)
        print(f"{insumo.nome}: {quantidade:.1f} {insumo.unidade}; {insumo.orientacao()}")
        print(f"  Estoque restante: {insumo}")

    print("\n--- Colheita e armazenamento ---")
    safra.registrar_colheita(date(2026, 5, 12), 2400)
    print(safra)
    print(f"Produtividade: {safra.calcular_produtividade():.2f} sacas/ha")
    silo = Silo("Soja", 3000)
    silo.armazenar(2400)
    silo.retirar(400)
    print(silo)

    print("\n--- Teste das regras de negócio ---")
    repetido = Produtor("Outro Exemplo", "00000000000")
    testar_bloqueio("CPF repetido", cadastro.cadastrar, repetido)
    testar_bloqueio("Talhão sem área livre", fazenda.criar_talhao, "T-02", 70)
    testar_bloqueio("Insumo após a colheita", safra.aplicar_insumo, insumos[0], 10)
    testar_bloqueio("Silo acima do limite", silo.armazenar, 1500)


if __name__ == "__main__":
    main()
