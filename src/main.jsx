import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, MessageCircle, Instagram, ArrowUpRight, Menu, X, LockKeyhole, Plus, Pencil, Trash2, LogOut, ImagePlus, ExternalLink, Package, Store, AlertCircle } from 'lucide-react';
import './styles.css';
import { products as demoProducts, categories, STORE_WHATSAPP, INSTAGRAM_URL } from './data';
import { isSupabaseConfigured, supabase } from './supabase';

const wa = (name = '') => `https://wa.me/${STORE_WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(name ? `Olá! Vi "${name}" no catálogo da Alpha Print 3D e gostaria de mais informações.` : 'Olá! Gostaria de conhecer os produtos da Alpha Print 3D.')}`;
const money = value => value == null || value === '' ? 'Consulte' : Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const emptyForm = { name: '', category: 'Decoração', price: '', description: '', image: '', available: true };

function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => { const onPop = () => setPath(window.location.pathname); window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop); }, []);
  const navigate = next => { window.history.pushState({}, '', next); setPath(next); window.scrollTo(0, 0); };
  return path.startsWith('/admin') ? <Admin navigate={navigate} /> : <Catalog navigate={navigate} />;
}

function Catalog({ navigate }) {
  const [cat, setCat] = useState('Todos');
  const [search, setSearch] = useState('');
  const [menu, setMenu] = useState(false);
  const [items, setItems] = useState(demoProducts);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  useEffect(() => {
    if (!supabase) return;
    supabase.from('products').select('*').eq('available', true).order('created_at', { ascending: false })
      .then(({ data, error }) => { if (!error && data) setItems(data); setLoading(false); });
  }, []);
  const list = useMemo(() => items.filter(p => (cat === 'Todos' || p.category === cat) && (`${p.name} ${p.description} ${p.category}`.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')))), [items, cat, search]);
  return <div className="page christmas">
    <div className="season-bar"><span>✦</span> EDIÇÃO ESPECIAL DE NATAL <span>✦</span> <small>Presentes criativos, feitos com carinho</small></div>
    <header><a className="logo" href="#inicio"><img src="/Alpha-Print-3D/logo.png" alt="Alpha Print 3D"/><span><b>ALPHA PRINT 3D</b><small>IMPRESSÃO E CRIATIVIDADE</small></span></a><button className="menubtn" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X/> : <Menu/>}</button><nav className={menu ? 'open' : ''}><a href="#catalogo" onClick={() => setMenu(false)}>Catálogo</a><a href="#sobre" onClick={() => setMenu(false)}>Sobre</a><a href="#contato" onClick={() => setMenu(false)}>Contato</a></nav><a className="headwa" href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a></header>
    <main id="inicio">
      <section className="hero"><div><span className="eyebrow">O NATAL TEM MAIS SIGNIFICADO COM PRESENTES ÚNICOS</span><h1>Um Natal cheio<br/><em>de boas ideias.</em></h1><p>Presentes personalizados, detalhes para decorar e criações especiais para deixar sua celebração ainda mais bonita.</p><a className="btn" href="#catalogo">Ver catálogo <ArrowUpRight size={17}/></a></div><div className="hero-art"><img src="https://images.pexels.com/photos/35063298/pexels-photo-35063298.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Impressora 3D produzindo enfeites natalinos"/><span className="photo-credit">IMPRESSÃO 3D · EDIÇÃO DE NATAL</span></div></section>
      <section className="intro" id="sobre"><i></i><p>Um presente feito especialmente para alguém tem outro valor. Na <b>Alpha Print 3D</b>, transformamos ideias em peças personalizadas para presentear, decorar e surpreender neste Natal.</p></section>
      <section className="process-banner"><img src="https://images.pexels.com/photos/35063295/pexels-photo-35063295.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Detalhe de uma impressora 3D produzindo uma peça natalina" loading="lazy"/><div><span className="eyebrow">TECNOLOGIA QUE GANHA FORMA</span><h2>Cada detalhe,<br/><em>camada por camada.</em></h2><p>Da ideia à peça pronta: criatividade, cuidado e impressão 3D para criar presentes diferentes.</p></div></section>
      <section className="catalog" id="catalogo"><div className="section-head"><div><span className="eyebrow">ESCOLHA COM CALMA, PRESENTEIE COM CARINHO</span><h2>Ideias para presentear</h2></div><p>Escolha seu produto e fale com a gente para finalizar seu pedido.</p></div><div className="tools"><div className="cats">{categories.map(c => <button className={cat === c ? 'selected' : ''} onClick={() => setCat(c)} key={c}>{c}</button>)}</div><label className="search"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar produto..."/></label></div><div className="count">{loading ? 'Carregando catálogo...' : `${list.length} ${list.length === 1 ? 'produto' : 'produtos'}`}</div>
        {list.length ? <div className="products">{list.map((p, i) => <article className="product" key={p.id}><a className="photo" href={wa(p.name)} target="_blank" rel="noreferrer">{p.image ? <img src={p.image} alt={p.name} loading="lazy"/> : <div className={`placeholder p${i % 4}`}><span>α</span><small>ALPHA PRINT 3D</small></div>}<label>{p.category}</label></a><div className="details"><h3>{p.name}</h3><p>{p.description}</p><div><b>{money(p.price)}</b><a href={wa(p.name)} target="_blank" rel="noreferrer">Tenho interesse <ArrowUpRight size={15}/></a></div></div></article>)}</div> : <div className="empty">{loading ? 'Buscando produtos...' : 'Nenhum produto encontrado.'} <button onClick={() => { setCat('Todos'); setSearch(''); }}>Limpar filtros</button></div>}
        <p className="notice">Fotos ilustrativas de referências de impressão 3D. Modelos, cores e disponibilidade podem variar. Confirme o valor final pelo WhatsApp.</p></section>
      <section className="custom"><div><span className="eyebrow">UM PRESENTE COM A SUA CARA</span><h2>Personalize<br/><em>seu Natal.</em></h2><p>Tem uma ideia especial? Criamos peças exclusivas para presentear quem você ama e deixar sua decoração ainda mais sua.</p></div><a className="btn dark" href={wa('um projeto personalizado')} target="_blank" rel="noreferrer">Quero criar uma peça <ArrowUpRight size={17}/></a><span className="watermark">α</span></section>
      <section className="how"><span className="eyebrow">SEM COMPLICAÇÃO</span><h2>Seu presente em três passos</h2><div className="steps"><div><b>01</b><h3>Escolha</h3><p>Encontre no catálogo a peça que você gostou.</p></div><div><b>02</b><h3>Converse</h3><p>Clique no WhatsApp e fale diretamente com a gente.</p></div><div><b>03</b><h3>Finalize</h3><p>Combine os detalhes e conclua seu pedido pelo WhatsApp.</p></div></div></section>
    </main>
    <footer id="contato"><div className="footmain"><div><a className="logo" href="#inicio"><img src="/Alpha-Print-3D/logo.png" alt="Alpha Print 3D"/><span><b>ALPHA PRINT 3D</b><small>IMPRESSÃO E CRIATIVIDADE</small></span></a><p>Sua criatividade se torna real com a gente — e o Natal fica ainda mais especial!</p></div><div><span className="eyebrow">VAMOS CRIAR JUNTOS?</span><a href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Fale com a Alpha Print 3D <ArrowUpRight size={15}/></a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram <ArrowUpRight size={15}/></a></div></div><div className="footbottom"><span>© {new Date().getFullYear()} Alpha Print 3D</span><span>Feito com criatividade.</span></div></footer>
    <a className="floatwa" href={wa()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={23}/></a>
  </div>;
}

function Admin({ navigate }) {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!supabase) { setChecking(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => listener.subscription.unsubscribe();
  }, []);
  useEffect(() => { if (session) loadProducts(); }, [session]);
  async function loadProducts() {
    const { data, error: loadError } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (loadError) setError(loadError.message); else setItems(data || []);
  }
  async function login(event) {
    event.preventDefault(); setError('');
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError) setError('Não foi possível entrar. Confira o e-mail e a senha e se este usuário está autorizado como administrador.');
  }
  async function logout() { await supabase.auth.signOut(); setSession(null); navigate('/'); }
  function startNew() { setEditing(null); setForm(emptyForm); setFile(null); setNotice(''); }
  function startEdit(product) { setEditing(product.id); setForm({ name: product.name || '', category: product.category || 'Decoração', price: product.price ?? '', description: product.description || '', image: product.image || '', available: product.available !== false }); setFile(null); setNotice(''); window.scrollTo(0, 0); }
  async function saveProduct(event) {
    event.preventDefault(); setSaving(true); setError(''); setNotice('');
    try {
      let image = form.image;
      if (file) {
        const ext = file.name.split('.').pop().toLowerCase();
        const filePath = `${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage.from('product-images').upload(filePath, file, { upsert: false, contentType: file.type });
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
        image = data.publicUrl;
      }
      const payload = { name: form.name.trim(), category: form.category, price: form.price === '' ? null : Number(form.price), description: form.description.trim(), image: image || null, available: form.available };
      const result = editing ? await supabase.from('products').update(payload).eq('id', editing) : await supabase.from('products').insert(payload);
      if (result.error) throw result.error;
      const successMessage = editing ? 'Produto atualizado com sucesso.' : 'Produto cadastrado com sucesso.';
      startNew(); setNotice(successMessage); await loadProducts();
    } catch (e) { setError(e.message || 'Erro ao salvar o produto.'); }
    finally { setSaving(false); }
  }
  async function deleteProduct(product) {
    if (!window.confirm(`Excluir "${product.name}"? Esta ação não pode ser desfeita.`)) return;
    const { error: deleteError } = await supabase.from('products').delete().eq('id', product.id);
    if (deleteError) setError(deleteError.message); else { setItems(current => current.filter(p => p.id !== product.id)); setNotice('Produto excluído.'); if (editing === product.id) startNew(); }
  }

  if (!isSupabaseConfigured) return <AdminShell navigate={navigate}><div className="admin-message"><AlertCircle size={28}/><h1>Configure o Supabase</h1><p>Antes de acessar o painel, adicione a URL e a chave pública do seu projeto no arquivo <code>.env</code>. As instruções estão no arquivo <b>CONFIGURACAO-SUPABASE.md</b>.</p></div></AdminShell>;
  if (checking) return <AdminShell navigate={navigate}><p className="admin-loading">Verificando acesso...</p></AdminShell>;
  if (!session) return <AdminShell navigate={navigate}><form className="login-card" onSubmit={login}><div className="login-icon"><LockKeyhole size={23}/></div><span className="eyebrow">ÁREA RESTRITA</span><h1>Painel administrativo</h1><p>Entre com seu e-mail e senha de administrador para gerenciar o catálogo.</p><label>E-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username" placeholder="seuemail@exemplo.com"/></label><label>Senha<input type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" placeholder="Sua senha"/></label>{error && <div className="admin-error">{error}</div>}<button className="admin-primary" type="submit">Entrar no painel <ArrowUpRight size={16}/></button><button className="back-store" type="button" onClick={() => navigate('/')}>Voltar ao catálogo</button></form></AdminShell>;

  return <AdminShell navigate={navigate}><div className="admin-top"><div><span className="eyebrow">ALPHA PRINT 3D · GESTÃO</span><h1>Seus produtos</h1><p>Cadastre, atualize e organize os itens que aparecem no catálogo.</p></div><button className="admin-logout" onClick={logout}><LogOut size={16}/> Sair</button></div>
    <div className="admin-stats"><div><Package/><span><b>{items.length}</b><small>Produtos cadastrados</small></span></div><div><Store/><span><b>{items.filter(p => p.available).length}</b><small>Visíveis no catálogo</small></span></div></div>
    <div className="admin-layout"><form className="product-form" onSubmit={saveProduct}><div className="form-heading"><div><span className="eyebrow">{editing ? 'ATUALIZAÇÃO' : 'NOVO ITEM'}</span><h2>{editing ? 'Editar produto' : 'Cadastrar produto'}</h2></div>{editing && <button type="button" className="text-button" onClick={startNew}>Cancelar edição</button>}</div>
      <label>Nome do produto<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required maxLength="100" placeholder="Ex.: Luminária personalizada"/></label>
      <div className="form-two"><label>Categoria<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{categories.filter(c => c !== 'Todos').map(c => <option key={c}>{c}</option>)}<option>Outros</option></select></label><label>Preço (R$)<input type="number" min="0" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="Deixe vazio para 'Consulte'"/></label></div>
      <label>Descrição<textarea rows="4" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required maxLength="500" placeholder="Descreva o produto, opções e detalhes..."/></label>
      <label className="upload-label"><span><ImagePlus size={18}/> Foto do produto</span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => setFile(e.target.files?.[0] || null)}/><small>{file ? file.name : 'Selecione JPG, PNG ou WebP. A imagem será enviada ao Supabase.'}</small></label>
      {form.image && !file && <img className="form-preview" src={form.image} alt="Foto atual do produto"/>}
      <label className="availability"><input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })}/> Exibir este produto no catálogo público</label>
      {error && <div className="admin-error">{error}</div>}{notice && <div className="admin-success">{notice}</div>}
      <button className="admin-primary" type="submit" disabled={saving}>{saving ? 'Salvando...' : editing ? 'Salvar alterações' : 'Cadastrar produto'} <ArrowUpRight size={16}/></button>
    </form>
    <section className="admin-list"><div className="form-heading"><div><span className="eyebrow">CATÁLOGO</span><h2>Produtos cadastrados</h2></div><span className="admin-count">{items.length}</span></div>
      {items.length ? items.map(p => <article className="admin-product" key={p.id}><div className="admin-thumb">{p.image ? <img src={p.image} alt=""/> : <Package/>}</div><div className="admin-product-info"><b>{p.name}</b><small>{p.category} · {money(p.price)}</small><em className={p.available ? 'is-visible' : 'is-hidden'}>{p.available ? 'Visível' : 'Oculto'}</em></div><div className="admin-actions"><button type="button" title="Editar" onClick={() => startEdit(p)}><Pencil size={16}/></button><button type="button" title="Excluir" onClick={() => deleteProduct(p)}><Trash2 size={16}/></button></div></article>) : <p className="admin-empty">Ainda não há produtos cadastrados.</p>}
    </section></div>
    <a className="view-store" href="/" onClick={e => { e.preventDefault(); navigate('/'); }}><ExternalLink size={15}/> Visualizar catálogo público</a>
  </AdminShell>;
}

function AdminShell({ children, navigate }) { return <div className="admin-page"><header className="admin-header"><a className="logo" href="/" onClick={e => { e.preventDefault(); navigate('/'); }}><img src="/logo.png" alt="Alpha Print 3D"/><span><b>ALPHA PRINT 3D</b><small>IMPRESSÃO E CRIATIVIDADE</small></span></a><a href="/" onClick={e => { e.preventDefault(); navigate('/'); }}>Ir para a loja <ArrowUpRight size={15}/></a></header><main className="admin-main">{children}</main><footer className="admin-footer">© {new Date().getFullYear()} Alpha Print 3D · Painel administrativo</footer></div>; }

createRoot(document.getElementById('root')).render(<App/>);
