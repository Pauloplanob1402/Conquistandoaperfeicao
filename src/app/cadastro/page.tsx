import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

async function cadastrar(fd: FormData) {
  'use server';
  if (fd.get('aceite') !== 'on') redirect('/cadastro?erro=aceite');
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: String(fd.get('email')),
    password: String(fd.get('senha')),
    options: {
      data: { nome: String(fd.get('nome')), unidade_id: String(fd.get('unidade') || ''), aceite: 'sim' },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  });
  if (error) redirect('/cadastro?erro=1');
  redirect('/login?ok=1');
}

export default async function Cadastro({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: unidades } = await supabase.from('unidades').select('id,nome').order('nome');
  return (
    <main className="pagina estreito">
      <h1>Crie seu acesso</h1>
      <p style={{ color: 'var(--cinza)', marginTop: 0 }}>Um minuto: nome, e-mail e a sua unidade. Depois, seu acesso passa por aprovação antes de liberar o conteúdo.</p>
      {sp.erro === 'aceite' && <p className="aviso">Aceite os termos e o aviso de privacidade para continuar.</p>}
      {sp.erro === '1' && <p className="aviso">Não foi possível criar o acesso. Confira o e-mail e use uma senha de 6 ou mais caracteres.</p>}
      <form className="form-cartao" action={cadastrar}>
        <label htmlFor="nome">Seu nome completo</label><input id="nome" name="nome" autoComplete="name" placeholder="Como você é chamado na unidade" required />
        <label htmlFor="email">Seu e-mail</label><input id="email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" required /><p className="campo-ajuda">É para ele que vai a confirmação do cadastro.</p>
        <label htmlFor="unidade">Sua unidade</label>
        <select id="unidade" name="unidade" defaultValue="" required>
          <option value="">Selecione a sua unidade</option>
          {(unidades ?? []).map((u: { id: string; nome: string }) => <option key={u.id} value={u.id}>{u.nome}</option>)}
        </select>
        <label htmlFor="senha">Crie uma senha</label><input id="senha" name="senha" type="password" minLength={6} autoComplete="new-password" required /><p className="campo-ajuda">6 ou mais caracteres. Guarde bem: é com ela que você entra.</p>
        <p className="check"><input id="aceite" name="aceite" type="checkbox" required /><label htmlFor="aceite">Li e aceito os <Link href="/termos" target="_blank">termos de uso</Link> e o <Link href="/privacidade" target="_blank">aviso de privacidade</Link>.</label></p>
        <p><button type="submit">Criar meu acesso</button></p>
        <p className="campo-ajuda">Ao criar, você aguarda a aprovação. Nada é cobrado.</p>
      </form>
      <p>Já tem acesso? <Link href="/login">Entrar na plataforma</Link></p>
    </main>
  );
}
