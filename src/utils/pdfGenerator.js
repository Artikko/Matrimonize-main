import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

function formatarMoeda(valor) {
  return `R$ ${(Number(valor) || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export async function gerarPdfFinanceiro({ evento, totais, categorias, contagem }) {
  const orcamento = Number(evento?.orcamentoTotal) || 0;
  const saldo = orcamento - totais.totalPago;
  const utilizado = orcamento > 0 ? Math.round((totais.totalPago / orcamento) * 100) : 0;
  const dataRelatorio = new Date().toLocaleDateString('pt-BR');

  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; }
          .header { text-align: center; border-bottom: 2px solid #5B1E82; padding-bottom: 20px; margin-bottom: 30px; }
          .title { color: #5B1E82; font-size: 28px; font-weight: bold; margin: 0; }
          .subtitle { color: #666; font-size: 16px; margin-top: 5px; }
          .summary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
          .card { background-color: #F8F9FA; padding: 15px; border-radius: 10px; border-left: 5px solid #7B6CF6; }
          .card-label { font-size: 12px; color: #666; text-transform: uppercase; font-weight: bold; }
          .card-value { font-size: 20px; font-weight: bold; color: #333; margin-top: 5px; }
          .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          .table th { background-color: #5B1E82; color: white; text-align: left; padding: 12px; font-size: 14px; }
          .table td { border-bottom: 1px solid #EEE; padding: 12px; font-size: 14px; }
          .footer { margin-top: 50px; text-align: center; color: #999; font-size: 12px; border-top: 1px solid #EEE; padding-top: 20px; }
          .status-ok { color: #43A047; }
          .status-error { color: #E53935; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1 class="title">Relatório Financeiro Matrimonize</h1>
          <p class="subtitle">Evento: ${evento.nome} | Data do Relatório: ${dataRelatorio}</p>
        </div>

        <div class="summary-grid">
          <div class="card">
            <div class="card-label">Orçamento Total</div>
            <div class="card-value">${formatarMoeda(orcamento)}</div>
          </div>
          <div class="card">
            <div class="card-label">Total Pago</div>
            <div class="card-value">${formatarMoeda(totais.totalPago)}</div>
          </div>
          <div class="card">
            <div class="card-label">Saldo Restante</div>
            <div class="card-value ${saldo < 0 ? 'status-error' : 'status-ok'}">${formatarMoeda(saldo)}</div>
          </div>
          <div class="card">
            <div class="card-label">Uso do Orçamento</div>
            <div class="card-value">${utilizado}%</div>
          </div>
        </div>

        <h2 style="color: #5B1E82; font-size: 18px;">Detalhamento por Categoria</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Categoria</th>
              <th>Itens</th>
              <th>Previsto</th>
              <th>Pago</th>
            </tr>
          </thead>
          <tbody>
            ${categorias.map(c => `
              <tr>
                <td>${c.categoria}</td>
                <td>${c.quantidade}</td>
                <td>${formatarMoeda(c.totalPrevisto)}</td>
                <td>${formatarMoeda(c.totalPago)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div style="margin-top: 30px; background-color: #EEEAFE; padding: 15px; border-radius: 10px;">
          <p style="margin: 0; color: #5B1E82; font-weight: bold;">
            Custo Médio por Pessoa Confirmada: ${formatarMoeda(contagem.confirmados > 0 ? orcamento / contagem.confirmados : 0)}
          </p>
          <p style="margin: 5px 0 0 0; color: #666; font-size: 12px;">
            Baseado em ${contagem.confirmados} convidados confirmados.
          </p>
        </div>

        <div class="footer">
          Gerado pelo aplicativo Matrimonize - Organizando seu sonho.
        </div>
      </body>
    </html>
  `;

  try {
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
    return { success: true };
  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    return { success: false, error: 'Não foi possível gerar o arquivo PDF.' };
  }
}

export async function gerarPdfGuiaPadrinhos({ evento, paleta, trajes }) {
  const dataEvento = evento?.data || 'A definir';
  
  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 0; margin: 0; background-color: #F1F1F5; }
          .container { background-color: #FFF; min-height: 100%; }
          .header { background-color: #5B1E82; padding: 60px 40px; text-align: center; color: #FFF; border-bottom-left-radius: 50px; border-bottom-right-radius: 50px; }
          .title { font-size: 32px; font-weight: bold; margin: 0; letter-spacing: 1px; }
          .subtitle { font-size: 18px; margin-top: 10px; opacity: 0.9; }
          .content { padding: 40px; }
          .section-title { color: #5B1E82; font-size: 22px; font-weight: bold; margin-bottom: 20px; border-bottom: 1px solid #EEE; padding-bottom: 10px; }
          .paleta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 40px; }
          .swatch-card { text-align: center; }
          .swatch { width: 100%; aspect-ratio: 1; border-radius: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); margin-bottom: 10px; }
          .swatch-hex { font-weight: bold; color: #333; font-size: 14px; }
          .swatch-pantone { color: #999; font-size: 12px; }
          .traje-item { background-color: #F8F9FA; padding: 20px; border-radius: 15px; margin-bottom: 15px; border-left: 5px solid #7B6CF6; }
          .traje-desc { font-size: 16px; color: #333; font-weight: bold; line-height: 22px; }
          .traje-ref { font-size: 14px; color: #666; margin-top: 8px; font-style: italic; }
          .footer { padding: 40px; text-align: center; color: #999; font-size: 14px; }
          .heart { color: #E53935; font-size: 24px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 class="title">Guia dos Padrinhos</h1>
            <p class="subtitle">Casamento: ${evento.nome}</p>
            <p style="margin-top: 15px; font-weight: bold;">${dataEvento}</p>
          </div>

          <div class="content">
            <h2 class="section-title">Nossa Paleta de Cores</h2>
            <div class="paleta-grid">
              ${paleta.map(p => `
                <div class="swatch-card">
                  <div class="swatch" style="background-color: ${p.corHex};"></div>
                  <div class="swatch-hex">${p.corHex}</div>
                  ${p.corPantone ? `<div class="swatch-pantone">${p.corPantone}</div>` : ''}
                </div>
              `).join('')}
            </div>

            <h2 class="section-title">Orientações de Traje</h2>
            ${trajes.length === 0 ? '<p style="color: #999;">Nenhuma orientação cadastrada ainda.</p>' : trajes.map(t => `
              <div class="traje-item">
                <div class="traje-desc">${t.descricao}</div>
                ${t.referenciaVisual ? `<div class="traje-ref">Ref: ${t.referenciaVisual}</div>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="footer">
            <p>Estamos muito felizes em ter vocês ao nosso lado!</p>
            <div class="heart">❤</div>
            <p style="margin-top: 20px; font-size: 12px;">Gerado por Matrimonize</p>
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
    return { success: true };
  } catch (error) {
    console.error('Erro ao gerar Guia:', error);
    return { success: false, error: 'Não foi possível gerar o guia.' };
  }
}

