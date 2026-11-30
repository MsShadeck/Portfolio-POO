"""Testes das regras RN01 a RN10. Execute: python -m unittest -v"""

import unittest
from datetime import date

from insumos import Defensivo, Fertilizante, Insumo, Semente
from modelos import CadastroProdutores, Fazenda, Produtor, Silo


class TestAgroGestor(unittest.TestCase):
    def setUp(self):
        self.produtor = Produtor("Exemplo", "00000000000")
        self.fazenda = Fazenda("Teste", "Indaiatuba", 100, self.produtor)
        self.talhao = self.fazenda.criar_talhao("T-01", 40)
        self.safra = self.talhao.iniciar_safra("Soja", date(2026, 1, 1), date(2026, 5, 1))
        self.adubo = Fertilizante("NPK", "kg", 200)
        self.adubo.adicionar(100)

    def test_rn01_cpf_unico_mesmo_com_pontuacao(self):
        cadastro = CadastroProdutores()
        cadastro.cadastrar(self.produtor)
        with self.assertRaises(ValueError):
            cadastro.cadastrar(Produtor("Outro", "000.000.000-00"))
        for nome, cpf in ((" ", "00000000000"), ("Nome", "123")):
            with self.assertRaises(ValueError):
                Produtor(nome, cpf)

    def test_rn02_fazenda_exige_um_produtor(self):
        with self.assertRaises(ValueError):
            Fazenda("Sem responsável", "Indaiatuba", 10, None)
        outra = Fazenda("Outra", "Indaiatuba", 10, self.produtor)
        self.assertIs(outra.produtor, self.fazenda.produtor)

    def test_rn03_area_dos_talhoes(self):
        for area in (0, -1, float("nan"), 61):
            with self.assertRaises(ValueError):
                self.fazenda.criar_talhao("X", area)
        with self.assertRaises(ValueError):
            self.fazenda.area_total = 39
        self.fazenda.criar_talhao("T-02", 60)
        self.assertEqual(self.fazenda.area_ocupada, 100)

    def test_rn04_uma_safra_em_andamento(self):
        periodo = (date(2026, 6, 1), date(2026, 9, 1))
        with self.assertRaises(ValueError):
            self.talhao.iniciar_safra("Milho", *periodo)
        self.safra.registrar_colheita(date(2026, 5, 1), 10)
        self.assertTrue(self.talhao.iniciar_safra("Milho", *periodo).em_andamento)

    def test_rn05_dados_e_datas_da_safra(self):
        talhao = self.fazenda.criar_talhao("T-02", 10)
        invalidos = (
            ("", date(2026, 1, 1), date(2026, 2, 1)),
            ("Soja", None, date(2026, 2, 1)),
            ("Soja", date(2026, 1, 1), None),
            ("Soja", date(2026, 2, 1), date(2026, 1, 1)),
        )
        for dados in invalidos:
            with self.assertRaises(ValueError):
                talhao.iniciar_safra(*dados)
        for data_colheita in (None, date(2025, 12, 31)):
            with self.assertRaises(ValueError):
                self.safra.registrar_colheita(data_colheita, 10)
        self.assertTrue(self.safra.em_andamento)

    def test_rn06_quantidade_positiva(self):
        for quantidade in (0, -5):
            with self.assertRaises(ValueError):
                self.safra.aplicar_insumo(self.adubo, quantidade)

    def test_rn07_estoque_nunca_negativo(self):
        self.safra.aplicar_insumo(self.adubo, 60)
        with self.assertRaises(ValueError):
            self.safra.aplicar_insumo(self.adubo, 41)
        self.assertEqual(self.adubo.estoque, 40)
        self.assertEqual(len(self.safra.aplicacoes), 1)

    def test_rn08_colheita_encerra_safra(self):
        self.safra.registrar_colheita(date(2026, 5, 1), 10)
        with self.assertRaises(ValueError):
            self.safra.aplicar_insumo(self.adubo, 1)
        with self.assertRaises(ValueError):
            self.safra.registrar_colheita(date(2026, 5, 2), 20)
        self.assertEqual(self.adubo.estoque, 100)

    def test_rn09_limites_do_silo(self):
        silo = Silo("Soja", 100)
        silo.armazenar(100)
        for acao, sacas in ((silo.armazenar, 1), (silo.retirar, 101), (silo.retirar, 0)):
            with self.assertRaises(ValueError):
                acao(sacas)
        silo.retirar(30)
        self.assertEqual(silo.estoque, 70)

    def test_rn10_produtividade(self):
        with self.assertRaises(ValueError):
            self.safra.calcular_produtividade()
        self.safra.registrar_colheita(date(2026, 5, 1), 2400)
        self.assertEqual(self.safra.calcular_produtividade(), 60)

    def test_heranca_e_polimorfismo(self):
        with self.assertRaises(TypeError):
            Insumo("Genérico", "kg", 1)
        self.assertAlmostEqual(Semente("Soja", "kg", 50).calcular_quantidade(40), 2100)
        self.assertEqual(self.adubo.calcular_quantidade(40), 8000)
        self.assertIn("30 dias", Defensivo("Exemplo", "L", 2, 30).orientacao())


if __name__ == "__main__":
    unittest.main()
