"""Validações compartilhadas pelas classes do AgroGestor."""

import math


def exigir_texto(valor, campo):
    if not valor or not valor.strip():
        raise ValueError(f"{campo}: preenchimento obrigatório.")
    return valor.strip()


def exigir_positivo(valor, campo):
    if not math.isfinite(valor) or valor <= 0:
        raise ValueError(f"{campo}: o valor deve ser maior que zero.")
    return valor
