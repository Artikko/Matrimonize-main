import { calcularAlertaOrcamento } from '../src/utils/budgetRules.js';

describe('calcularAlertaOrcamento', () => {
  it('gera alerta ao atingir 80% do orçamento', () => {
    const alerta = calcularAlertaOrcamento(8000, 10000);

    expect(alerta.percentualGasto).toBe(80);
    expect(alerta.mensagemAlerta).toContain('80%');
    expect(alerta.corAlerta).toBe('#FFA726');
  });

  it('nao gera alerta abaixo de 80%', () => {
    const alerta = calcularAlertaOrcamento(7999, 10000);

    expect(alerta.percentualGasto).toBe(80);
    expect(alerta.mensagemAlerta).toBe('');
    expect(alerta.corAlerta).toBe('#4CAF50');
  });
});
