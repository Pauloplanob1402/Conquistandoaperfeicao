import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getPerfil } from '@/lib/supabase/server';
import { Frase } from '@/components/Frase';

// A pessoa é a heroína (fábrica, loja, escritório); a plataforma é o guia.
// Benefício antes de funcionalidade, próximo passo sempre óbvio.
const PASSOS = [
  { titulo: 'Crie seu acesso', texto: 'Nome, e-mail e a sua unidade. Leva um minuto.' },
  { titulo: 'Aguarde a aprovação', texto: 'O conteúdo é interno: seu acesso é liberado depois de aprovado.' },
  { titulo: 'Comece pelo mês', texto: 'Prática do mês, uma pergunta de liderança e o que deu certo na sua unidade.' },
];

const DIA_A_DIA = [
  { titulo: 'Uma dúvida no seu turno?', texto: 'Leve a situação real, do jeito que aconteceu, e receba orientação prática de liderança.', onde: 'Conversa de liderança' },
  { titulo: 'O que praticar este mês?', texto: 'Ações claras para o seu setor, para marcar como feitas e levar ao encontro.', onde: 'Práticas do mês' },
  { titulo: 'Quer crescer aqui dentro?', texto: 'Cultura, ética, liderança e excelência em temas curtos, para ler entre uma tarefa e outra.', onde: 'Conhecimento' },
];

const BENEFICIOS = [
  { titulo: 'Para você', texto: 'Quem aprende mais cresce por inteiro: ganha voz, responsabilidade e novas portas dentro da empresa.' },
  { titulo: 'Para a sua equipe', texto: 'Gente bem formada erra menos e entrega mais. Cada setor com o seu objetivo, todos na mesma direção.' },
  { titulo: 'Para quem vem depois', texto: 'O saber não fica com um só. Hoje você é aluno, amanhã é professor de quem está chegando.' },
  { titulo: 'Para o cliente', texto: 'Equipe alinhada cuida da qualidade em cada par e atende melhor quem entra na loja.' },
];

const PILARES = [
  { nome: 'Ser', lema: 'Fidelidade ao projeto da empresa', dia: 'Conheça a cultura e os valores que orientam a liderança.', onde: 'Conhecimento' },
  { nome: 'Saber', lema: 'Inteligência, estratégia e estudo', dia: 'Leve uma situação real do seu dia e receba uma orientação prática.', onde: 'Conversa de liderança' },
  { nome: 'Fazer', lema: 'Ação e trabalho de verdade', dia: 'Pratique as ações do mês, registre o que deu certo e leve ao encontro do Conquistando a Perfeição.', onde: 'Práticas do mês · Minha jornada' },
];

export default async function Home() {
  const { user } = await getPerfil();
  if (user) redirect('/inicio');
  return (
    <main className="pagina">
      <section className="hero grande">
        <p className="kicker">Calçados Beira Rio · Conquistando a Perfeição</p>
        <h1 className="destaque">Cresça onde você <span>trabalha</span></h1>
        <p className="hero-sub">
          Formação para quem faz a Beira Rio todos os dias, na fábrica, na loja e no escritório.
          Dia a dia na fronteira da perfeição, desde 2009.
        </p>
        <div className="botoes">
          <Link className="botao" href="/cadastro">Criar meu acesso</Link>
          <Link className="botao claro" href="/login">Já tenho acesso, entrar</Link>
        </div>
        <p className="hero-nota">Acesso interno, liberado depois de aprovação. Sem custo para você.</p>
      </section>

      <section className="secao" aria-label="Como entrar">
        <h2>Entrar é simples</h2>
        <ol className="passos-entrada">
          {PASSOS.map((p, i) => (
            <li key={p.titulo}>
              <span className="passo-numero" aria-hidden="true">{i + 1}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="secao">
        <h2>Feito para o seu dia de trabalho</h2>
        <p className="secao-sub">Nada de teoria solta. Você entra com uma situação real e sai com o próximo passo.</p>
        <div className="grade">
          {DIA_A_DIA.map(d => (
            <section className="area" key={d.titulo}>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
              <p className="onde">Na plataforma: {d.onde}</p>
            </section>
          ))}
        </div>
      </section>

      <Frase />

      <section className="secao">
        <h2>Ser, saber e fazer: o ciclo do dia a dia</h2>
        <p className="secao-sub">Três pilares sustentam o crescimento de todos. É isso que a plataforma coloca na sua rotina.</p>
        <ol className="pilares">
          {PILARES.map(p => (
            <li key={p.nome}>
              <h3>{p.nome}</h3>
              <p className="lema">{p.lema}</p>
              <p>{p.dia}</p>
              <p className="onde">Na plataforma: {p.onde}</p>
            </li>
          ))}
        </ol>
        <p className="secao-sub">O que você faz vira apresentação no encontro do mês e volta para o ser e o saber. O ciclo não termina.</p>
      </section>

      <section className="secao historia">
        <h2>Como nasceu</h2>
        <p>Em 23 de maio de 2009, o fundador e presidente da Calçados Beira Rio, Sr. Roberto Argenta, lançou o primeiro Conquistando a Perfeição, na filial 12, em Roca Sales (RS).</p>
        <p>Hoje é rotina em todas as unidades e setores. Todo mês, as pessoas apresentam o que deu certo, analisam com os colegas e apontam melhorias. Todos são alunos e professores.</p>
      </section>

      <Frase texto="“A fé sem obras é morta. Achei que deveria me empenhar em fazer coisas, gerar emprego e bem-estar.”" />

      <section className="secao">
        <h2>O que o Conquistando constrói</h2>
        <p className="secao-sub">Desde 2009, formar pessoas dentro da própria empresa dá frutos em quatro lugares.</p>
        <div className="grade">
          {BENEFICIOS.map(b => (
            <section className="area" key={b.titulo}>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </section>
          ))}
        </div>
        <Frase compacta texto="“[…] buscar a perfeição continuamente, em cada ação […]”" />
      </section>

      <section className="secao chamada-final">
        <h2>Seu próximo passo cabe num minuto</h2>
        <p>Crie seu acesso com a sua unidade. Depois da aprovação, a prática do mês já estará esperando por você.</p>
        <div className="botoes">
          <Link className="botao" href="/cadastro">Criar meu acesso</Link>
          <Link className="botao claro" href="/login">Já tenho acesso, entrar</Link>
        </div>
      </section>
    </main>
  );
}
