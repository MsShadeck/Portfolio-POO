"""Etapa 2: regras de negócio e exibição dos objetos com __str__."""

from validacoes import exigir_positivo, exigir_texto


class Produtor:
    def __init__(self, nome, cpf, contato=""):
        self.nome = nome
        self.contato = contato
        numeros = "".join(c for c in cpf if c in "0123456789")
        if len(numeros) != 11:
            raise ValueError("O CPF deve ter 11 dígitos.")
        self.__cpf = numeros

    @property
    def nome(self):
        return self.__nome

    @nome.setter
    def nome(self, valor):
        self.__nome = exigir_texto(valor, "Nome do produtor")

    @property
    def cpf(self):
        return self.__cpf

    def __str__(self):
        # Mostra só o fim do CPF para não expor o documento
        return f"Produtor: {self.nome} (CPF final {self.cpf[-2:]})"


class CadastroProdutores:
    def __init__(self):
        self.__produtores = {}

    def cadastrar(self, produtor):
        # RN01: o CPF não pode se repetir
        if produtor.cpf in self.__produtores:
            raise ValueError("Já existe um produtor com este CPF.")
        self.__produtores[produtor.cpf] = produtor


class Safra:
    def __init__(self, cultura, plantio, previsao_colheita, area):
        # RN05: cultura e datas são obrigatórias e coerentes
        self.__cultura = exigir_texto(cultura, "Cultura")
        if plantio is None or previsao_colheita is None:
            raise ValueError("Informe o plantio e a previsão de colheita.")
        if previsao_colheita < plantio:
            raise ValueError("A colheita não pode ser anterior ao plantio.")
        self.__plantio = plantio
        self.__previsao_colheita = previsao_colheita
        self.__area = exigir_positivo(area, "Área da safra")
        self.__data_colheita = None
        self.__producao = None
        self.__aplicacoes = []

    @property
    def cultura(self):
        return self.__cultura

    @property
    def plantio(self):
        return self.__plantio

    @property
    def previsao_colheita(self):
        return self.__previsao_colheita

    @property
    def data_colheita(self):
        return self.__data_colheita

    @property
    def em_andamento(self):
        return self.__data_colheita is None

    @property
    def aplicacoes(self):
        return tuple(self.__aplicacoes)

    def aplicar_insumo(self, insumo, quantidade):
        # RN06 e RN08: safra encerrada não recebe insumos
        if not self.em_andamento:
            raise ValueError("A safra já foi encerrada.")
        insumo.retirar(quantidade)  # RN06 e RN07: valida e desconta do estoque
        self.__aplicacoes.append((insumo.nome, quantidade, insumo.unidade))

    def registrar_colheita(self, data_colheita, producao_sacas):
        if not self.em_andamento:
            raise ValueError("A safra já foi encerrada.")
        if data_colheita is None:
            raise ValueError("Informe a data da colheita.")
        if data_colheita < self.__plantio:
            raise ValueError("A colheita não pode ser anterior ao plantio.")
        producao = exigir_positivo(producao_sacas, "Produção")
        self.__data_colheita = data_colheita  # RN08: encerra a safra
        self.__producao = producao

    def calcular_produtividade(self):
        # RN10: sacas por hectare
        if self.em_andamento:
            raise ValueError("Registre a colheita antes de calcular.")
        return self.__producao / self.__area

    def __str__(self):
        situacao = "em andamento" if self.em_andamento else "encerrada"
        return f"Safra de {self.cultura} ({situacao})"


class Talhao:
    def __init__(self, identificacao, area):
        self.identificacao = exigir_texto(identificacao, "Identificação")
        self.__area = exigir_positivo(area, "Área do talhão")
        self.__safras = []

    @property
    def area(self):
        return self.__area

    @property
    def safras(self):
        return tuple(self.__safras)

    def iniciar_safra(self, cultura, plantio, previsao_colheita):
        # RN04: apenas uma safra em andamento por vez
        if any(safra.em_andamento for safra in self.__safras):
            raise ValueError("O talhão já possui uma safra em andamento.")
        safra = Safra(cultura, plantio, previsao_colheita, self.area)
        self.__safras.append(safra)
        return safra

    def __str__(self):
        return f"Talhão {self.identificacao}: {self.area:g} ha"


class Fazenda:
    def __init__(self, nome, cidade, area_total, produtor):
        # RN02: exatamente um responsável por fazenda
        if not isinstance(produtor, Produtor):
            raise ValueError("A fazenda precisa de um produtor responsável.")
        self.nome = exigir_texto(nome, "Nome da fazenda")
        self.cidade = exigir_texto(cidade, "Cidade")
        self.__produtor = produtor
        self.__talhoes = []
        self.area_total = area_total

    @property
    def produtor(self):
        return self.__produtor

    @property
    def talhoes(self):
        return tuple(self.__talhoes)

    @property
    def area_ocupada(self):
        return sum(talhao.area for talhao in self.__talhoes)

    @property
    def area_total(self):
        return self.__area_total

    @area_total.setter
    def area_total(self, valor):
        valor = exigir_positivo(valor, "Área total")
        if valor < self.area_ocupada:
            raise ValueError("A área total não pode ser menor que a dos talhões.")
        self.__area_total = valor

    def criar_talhao(self, identificacao, area):
        talhao = Talhao(identificacao, area)
        # RN03: os talhões precisam caber na fazenda
        if self.area_ocupada + talhao.area > self.area_total:
            raise ValueError("A soma dos talhões ultrapassa a área da fazenda.")
        self.__talhoes.append(talhao)
        return talhao

    def __str__(self):
        return f"Fazenda {self.nome} ({self.cidade}): {self.area_total:g} ha"


class Silo:
    def __init__(self, grao, capacidade):
        self.grao = exigir_texto(grao, "Grão")
        self.__capacidade = exigir_positivo(capacidade, "Capacidade")
        self.__estoque = 0

    @property
    def capacidade(self):
        return self.__capacidade

    @property
    def estoque(self):
        return self.__estoque

    def armazenar(self, sacas):
        sacas = exigir_positivo(sacas, "Entrada")
        # RN09: respeita o limite do silo
        if self.__estoque + sacas > self.__capacidade:
            raise ValueError("Capacidade do silo insuficiente.")
        self.__estoque += sacas

    def retirar(self, sacas):
        sacas = exigir_positivo(sacas, "Retirada")
        # RN09: não retira mais do que existe
        if sacas > self.__estoque:
            raise ValueError("Estoque do silo insuficiente.")
        self.__estoque -= sacas

    def __str__(self):
        return f"Silo de {self.grao}: {self.estoque} de {self.capacidade} sacas"
