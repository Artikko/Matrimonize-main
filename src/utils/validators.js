const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function emailValido(email) {
  return EMAIL_RX.test(String(email || '').trim());
}

export function senhaValida(senha) {
  return typeof senha === 'string' && senha.length >= 6;
}

export function cpfValido(cpf) {
  if (!cpf) return false;

  const numeros = String(cpf).replace(/\D/g, '');

  if (numeros.length !== 11) return false;

  if (/^(\d)\1{10}$/.test(numeros)) return false;

  let soma = 0;
  let multiplicador = 10;

  for (let i = 0; i < 9; i++) {
    soma += parseInt(numeros[i]) * multiplicador;
    multiplicador--;
  }

  let resto = soma % 11;
  const primeiroDigito = resto < 2 ? 0 : 11 - resto;

  if (parseInt(numeros[9]) !== primeiroDigito) return false;

  soma = 0;
  multiplicador = 11;

  for (let i = 0; i < 10; i++) {
    soma += parseInt(numeros[i]) * multiplicador;
    multiplicador--;
  }

  resto = soma % 11;
  const segundoDigito = resto < 2 ? 0 : 11 - resto;

  if (parseInt(numeros[10]) !== segundoDigito) return false;

  return true;
}

export function detectarBandeiraCartao(numero) {
  const numeros = String(numero || '').replace(/\D/g, '');

  if (/^4/.test(numeros)) {
    return 'visa';
  }
  if (/^5[1-5]/.test(numeros)) {
    return 'mastercard';
  }

  return null;
}

export function numeroCartaoValido(numero) {
  if (!numero) return false;

  const numeros = String(numero).replace(/\D/g, '');

  // Verifica o comprimento
  if (numeros.length < 13 || numeros.length > 16) return false;

  // Verifica se é Visa ou Mastercard
  const bandeira = detectarBandeiraCartao(numeros);
  return bandeira !== null;
}

