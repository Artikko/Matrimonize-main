export function calcularAlertaOrcamento(totalPago = 0, orcamentoTotal = 0) {
  if (!orcamentoTotal) {
    return {
      percentualGasto: 0,
      percentualReal: 0,
      mensagemAlerta: '',
      corAlerta: '#4CAF50',
    };
  }

  const percentualReal = (totalPago / orcamentoTotal) * 100;
  const percentualGasto = Math.min(100, Math.round(percentualReal));

  if (percentualReal >= 100) {
    return {
      percentualGasto,
      percentualReal,
      mensagemAlerta: '\u26A0\uFE0F Aten\u00E7\u00E3o: o or\u00E7amento foi ultrapassado!',
      corAlerta: '#FF5252',
    };
  }

  if (percentualReal >= 80) {
    return {
      percentualGasto,
      percentualReal,
      mensagemAlerta: `\u26A0\uFE0F Aviso: voc\u00EA j\u00E1 utilizou ${percentualGasto}% do or\u00E7amento.`,
      corAlerta: '#FFA726',
    };
  }

  return {
    percentualGasto,
    percentualReal,
    mensagemAlerta: '',
    corAlerta: '#4CAF50',
  };
}
