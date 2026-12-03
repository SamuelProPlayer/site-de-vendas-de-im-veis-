// Módulo de API - Requisições assíncronas
const API = {
  BASE_URL: 'http://localhost:3000',
  VIACEP_URL: 'https://viacep.com.br/ws',

  async buscarImoveis() {
    const response = await fetch(`${this.BASE_URL}/imoveis`);
    if (!response.ok) throw new Error('Não foi possível carregar os imóveis.');
    return response.json();
  },

  async buscarImovelPorId(id) {
    const response = await fetch(`${this.BASE_URL}/imoveis/${id}`);
    if (!response.ok) throw new Error('Não foi possível carregar os detalhes do imóvel.');
    return response.json();
  },

  async adicionarImovel(imovel) {
    const response = await fetch(`${this.BASE_URL}/imoveis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(imovel)
    });
    if (!response.ok) throw new Error('Não foi possível cadastrar o imóvel.');
    return response.json();
  },

  async adicionarProposta(proposta) {
    const response = await fetch(`${this.BASE_URL}/propostas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(proposta)
    });
    if (!response.ok) throw new Error('Não foi possível enviar a proposta.');
    return response.json();
  },

  async buscarEnderecoPorCEP(cep) {
    const cepLimpo = String(cep).replace(/\D/g, '');

    if (!/^\d{8}$/.test(cepLimpo)) {
      throw new Error('Digite um CEP válido com 8 dígitos.');
    }

    const response = await fetch(`${this.VIACEP_URL}/${cepLimpo}/json`);
    if (!response.ok) throw new Error('Não foi possível consultar o ViaCEP.');

    const data = await response.json();
    if (data.erro) throw new Error('CEP não encontrado. Preencha o endereço manualmente.');

    return data;
  }
};
