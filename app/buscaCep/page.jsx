'use client';
import { useState } from "react";
import Header from "../components/header";

export default function BuscaCep() {
    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState(null);

    const search = async () => {
        if (!cep) return; 

        try {
            // CORREÇÃO OBRIGATÓRIA DA URL:
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await resposta.json();
            
            setEndereco(dados); 
            console.log("Dados recebidos da API:", dados);
        } catch (e) {
            console.error('Não foi possível acessar a api', e);
        }
    };

    return (
        <div className="page-wrapper">
            <Header />
            <main className="main-container">
                <div className="search-card">
                    <div className="title-wrapper">
    <h1 className="title">ZIP<span>CODE</span></h1>
    <p className="title-tagline">Rastreador de rotas & códigos postais</p>
</div>

                    
                    <div className="search-box">
                        <input 
                            type="text" 
                            value={cep} 
                            onChange={(e) => setCep(e.target.value)} 
                            placeholder="Digite o CEP (ex: 01001000)"
                            className="input-field"
                        />
                        <button type="button" onClick={search} className="search-btn">
                            Buscar
                        </button>
                    </div>

                    {endereco && !endereco.erro && (
                        <div className="result-box">
                            <div className="result-item">
                                <span className="label">CEP</span>
                                <span className="value">{endereco.cep}</span>
                            </div>
                            <div className="result-item">
                                <span className="label">Rua</span>
                                <span className="value">{endereco.logradouro || 'Não informado'}</span>
                            </div>
                            <div className="result-item">
                                <span className="label">Cidade</span>
                                <span className="value">{endereco.localidade}</span>
                            </div>
                            <div className="result-item">
                                <span className="label">UF</span>
                                <span className="value">{endereco.uf}</span>
                            </div>
                        </div>
                    )}

                    {endereco && endereco.erro && (
                        <p className="error-text">CEP não encontrado na base de dados.</p>
                    )}
                </div>
            </main>
        </div>
    );
}


