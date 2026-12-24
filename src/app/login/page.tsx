import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Frase } from '@/components/Frase';

async function entrar(fd: FormData) {
  'use server';
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: String(fd.get('email')), password: String(fd.get('senha')) });
  if (error) redirect('/login?erro=1');
  redirect('/inicio');
}

export default async function Login({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  const sp = await searchParams;
  return (
    <main className="pagina estreito">
      <h1>Que bom ver você de volta</h1>
      <p style={{ color: 'var(--cinza)', marginTop: 0 }}>Entre para ver a prática do mês e continuar a sua jornada.</p>
      <Frase compacta />
      {sp.ok && <p className="aviso ok">Acesso criado. Confirme seu e-mail e depois entre.</p>}
      {sp.erro && <p className="aviso">E-mail ou senha incorretos.</p>}
      <form className="form-cartao" action={entrar}>
        <label htmlFor="email">Seu e-mail</label><input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="senha">Sua senha</label><input id="senha" name="senha" type="password" autoComplete="current-password" required />
        <p><button type="submit">Entrar na plataforma</button></p>
      </form>
      <p><Link href="/esqueci">Esqueci minha senha</Link></p>
      <p>Ainda não tem acesso? <Link href="/cadastro">Criar meu acesso em um minuto</Link></p>
    </main>
  );
}
