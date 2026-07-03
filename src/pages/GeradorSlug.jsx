import { useState } from 'react';
import { Link } from 'react-router-dom';

function slugify(texto) {
  return texto
    .toLowerCase()                              // <-- ESSA LINHA QUE FALTA
    .normalize('NFD')                           // <-- E ESSA TAMBÉM
    .replace(/[\u0300-\u036f]/g, '')           // Remove acentos
    .replace(/[^\w\s-]/g, '')                  // Remove símbolos
    .trim()                                    // Tira espaço das pontas
    .replace(/\s+/g, '-')                      // Espaço vira hífen
    .replace(/-+/g, '-');                      // Hífen duplo vira um só
}

function GeradorSlug() {
  const [titulo, setTitulo] = useState('');
  const [slug, setSlug] = useState('');

  function gerarSlug() {
    const slugGerado = slugify(titulo);
    setSlug(slugGerado);
  }

  function copiarSlug() {
    navigator.clipboard.writeText(slug);
    alert('Slug copiado: ' + slug);
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
      <h1>Gerador de Slug pra Links</h1>
      
      <input 
        type="text" 
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Digite o título: O guia do Axios!"
        style={{ padding: '10px', width: '300px', fontSize: '16px' }}
      />
      
      <br /><br />
      
      <button onClick={gerarSlug} style={{ padding: '10px 20px', fontSize: '16px' }}>
        Gerar Slug
      </button>

      {slug && (
        <div style={{ marginTop: '30px' }}>
          <h3>Resultado:</h3>
          <p style={{ fontSize: '20px', color: 'green' }}>{slug}</p>
          <button onClick={copiarSlug}>Copiar</button>
          <br /><br />
          <Link to={`/aluno/${slug}`}>Testar Link: /aluno/{slug}</Link>
        </div>
      )}
      
      <br /><br />
      <Link to="/">Voltar pra Home</Link>
    </div>
  );
}

export default GeradorSlug;