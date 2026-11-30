"""Etapa 1: construtores, atributos privados/protegidos, getters e setters."""


class Produtor:
    def __init__(self, nome, cpf):
        self.nome = nome  # passa pelo setter e já é validado
        self.__cpf = cpf  # sem setter: não muda depois do cadastro

    @property
    def nome(self):
        return self.__nome

    @nome.setter
    def nome(self, valor):
        if not valor.strip():
            raise ValueError("O nome é obrigatório.")
        self.__nome = valor.strip()

    @property
    def cpf(self):
        return self.__cpf


class Talhao:
    def __init__(self, identificacao, area):
        if area <= 0:
            raise ValueError("A área deve ser maior que zero.")
        self.identificacao = identificacao
        self.__area = area

    @property
    def area(self):
        return self.__area


class Fazenda:
    def __init__(self, nome, cidade, area_total, produtor):
        self.nome = nome
        self.cidade = cidade
        self.area_total = area_total
        self.__produtor = produtor
        self.__talhoes = []

    @property
    def area_total(self):
        return self.__area_total

    @area_total.setter
    def area_total(self, valor):
        if valor <= 0:
            raise ValueError("A área total deve ser maior que zero.")
        self.__area_total = valor

    @property
    def produtor(self):
        return self.__produtor

    @property
    def talhoes(self):
        # Devolve uma cópia: a lista interna continua protegida
        return tuple(self.__talhoes)


class Safra:
    def __init__(self, cultura, plantio, previsao_colheita):
        self.cultura = cultura
        self.__plantio = plantio
        self.__previsao_colheita = previsao_colheita

    @property
    def plantio(self):
        return self.__plantio

    @property
    def previsao_colheita(self):
        return self.__previsao_colheita


class Insumo:
    def __init__(self, nome, unidade, dose_por_hectare):
        self.nome = nome
        self.unidade = unidade
        self._dose_por_hectare = dose_por_hectare  # protegido: usado pelas filhas
        self.__estoque = 0

    @property
    def estoque(self):
        return self.__estoque


class Silo:
    def __init__(self, grao, capacidade):
        self.grao = grao
        self.__capacidade = capacidade
        self.__estoque = 0

    @property
    def capacidade(self):
        return self.__capacidade

    @property
    def estoque(self):
        return self.__estoque
