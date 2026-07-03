import { useParams, Link } from 'react-router-dom';

function Aluno() {
  const { slug } = useParams();

  const dados = {
    'aluno-04': { nome: 'Alexandre', texto: 'Mestre dos Slugs' },
    'o-guia-do-axios': { nome: 'O Guia do Axios', texto: 'Tutorial insano' },
    'troca-aqui': { nome: 'Troca Aqui', texto: 'Página de teste' }
  };

  const pagina = dados;

  if (!pagina) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>404 - Slug não encontrado</h1>
        <p>O slug /aluno/{slug} não existe</p>
        <Link to="/">Voltar pra Home</Link>
      </div>
    )
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{pagina.nome}</h1>
      <p>{pagina.texto}</p>
      <p>Slug ativo: {slug}</p>
      <Link to="/">Voltar pra Home</Link>
    </div>
  );
}

export default Aluno;