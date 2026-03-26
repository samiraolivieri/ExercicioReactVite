import { useState } from 'react';

export default function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Obrigado, ${form.nome}! Mensagem enviada com sucesso.`);
    setForm({ nome: '', email: '', mensagem: '' });
  };

  return (
    <section className="container">
      <h1>Entre em Contato</h1>
      <form className="contato-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Nome" required 
          value={form.nome} onChange={(e) => setForm({...form, nome: e.target.value})} />
        <input type="email" placeholder="Email" required 
          value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
        <textarea placeholder="Sua mensagem" required 
          value={form.mensagem} onChange={(e) => setForm({...form, mensagem: e.target.value})} />
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}