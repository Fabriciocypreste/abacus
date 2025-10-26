import React, { useState } from 'react';

interface ApiKeyModalProps {
  onSave: (apiKey: string) => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onSave }) => {
  const [key, setKey] = useState('');

  const handleSaveClick = () => {
    if (key.trim()) {
      onSave(key.trim());
    } else {
      alert('Por favor, insira uma chave de API válida.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="bg-[#181818] rounded-lg shadow-2xl w-full max-w-md p-8 text-white text-center">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Configuração Necessária</h1>
        <p className="text-gray-300 mb-6">
          Para carregar pôsteres e informações de filmes, este aplicativo precisa de uma chave da API do The Movie Database (TMDb).
        </p>
        <div className="mb-6">
          <label htmlFor="apiKey" className="block text-sm font-medium text-gray-400 mb-2">
            Sua Chave da API do TMDb v3
          </label>
          <input
            id="apiKey"
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Cole sua chave da API aqui"
            className="w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        <button
          onClick={handleSaveClick}
          className="w-full px-6 py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors"
        >
          Salvar e Iniciar
        </button>
        <p className="text-xs text-gray-500 mt-4">
          Não tem uma chave? Obtenha uma gratuitamente em{' '}
          <a
            href="https://www.themoviedb.org/signup"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-400 hover:underline"
          >
            themoviedb.org
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default ApiKeyModal;