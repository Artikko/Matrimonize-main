// Paleta e tipografia oficiais (docs/Paleta de cores Matrimonize.jpeg, docs/Fonte Matrimonize.jpeg).
// Centralizado aqui pra evitar literais espalhados.

export const cores = {
  primaria: '#7B6CF6',
  secundaria: '#5B1E82',
  bordas: '#6451FF',
  fundoPrincipal: '#F1F1F5',
  fundoSecundario: '#FFFFFF',

  // Tons de apoio (derivados, fora da paleta principal mas necessarios para chips, sub-headers, etc.)
  primariaSuave: '#E1DCFB',
  secundariaSuave: '#E1BEE7',
  textoPrimario: '#333',
  textoSecundario: '#666',
  textoTerciario: '#999',

  // Estados
  sucesso: '#43A047',
  sucessoSuave: '#E8F5E9',
  sucessoEscuro: '#2E7D32',
  alerta: '#F9A825',
  alertaSuave: '#FFF3E0',
  alertaEscuro: '#E65100',
  erro: '#E53935',
  erroSuave: '#FFEBEE',
  erroEscuro: '#C62828',
  erroVivo: '#FF5252',
};

export const fontes = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
};

export const tipografia = {
  h1: { fontFamily: fontes.medium, fontSize: 46 },
  h2: { fontFamily: fontes.medium, fontSize: 33 },
  body1: { fontFamily: fontes.regular, fontSize: 14 },
  body2: { fontFamily: fontes.regular, fontSize: 21 },
  body3: { fontFamily: fontes.medium, fontSize: 15 },
};
