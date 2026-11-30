"""Etapa 3: herança e polimorfismo aplicados aos insumos."""

from abc import ABC, abstractmethod

from validacoes import exigir_positivo, exigir_texto


class Insumo(ABC):
    def __init__(self, nome, unidade, dose_por_hectare):
        self.nome = exigir_texto(nome, "Nome do insumo")
        self.unidade = exigir_texto(unidade, "Unidade")
        self._dose_por_hectare = exigir_positivo(dose_por_hectare, "Dose")
        self.__estoque = 0

    @property
    def estoque(self):
        return self.__estoque

    def adicionar(self, quantidade):
        self.__estoque += exigir_positivo(quantidade, "Entrada de insumo")

    def retirar(self, quantidade):
        # RN06: a quantidade aplicada deve ser maior que zero
        quantidade = exigir_positivo(quantidade, "Quantidade aplicada")
        # RN07: o estoque nunca fica negativo
        if quantidade > self.__estoque:
            raise ValueError(f"Estoque insuficiente de {self.nome}.")
        self.__estoque -= quantidade

    def calcular_quantidade(self, area):
        """Cálculo padrão, que as classes filhas podem especializar."""
        return self._dose_por_hectare * exigir_positivo(area, "Área")

    @abstractmethod
    def orientacao(self):
        """Cada tipo de insumo informa a própria orientação."""

    def __str__(self):
        return f"{type(self).__name__} {self.nome}: {self.estoque:.1f} {self.unidade}"


class Semente(Insumo):
    RESERVA_REPLANTIO = 0.05  # valor de exemplo: 5% a mais

    def calcular_quantidade(self, area):
        return super().calcular_quantidade(area) * (1 + self.RESERVA_REPLANTIO)

    def orientacao(self):
        return "quantidade com 5% de reserva para replantio."


class Fertilizante(Insumo):
    def orientacao(self):
        return "distribuir conforme a análise de solo."


class Defensivo(Insumo):
    def __init__(self, nome, unidade, dose_por_hectare, carencia_dias):
        super().__init__(nome, unidade, dose_por_hectare)
        self.__carencia_dias = exigir_positivo(carencia_dias, "Carência")

    @property
    def carencia_dias(self):
        return self.__carencia_dias

    def orientacao(self):
        return f"usar EPI e respeitar {self.carencia_dias} dias de carência."
