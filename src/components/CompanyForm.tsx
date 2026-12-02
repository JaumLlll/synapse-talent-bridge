import { useState, type FormEvent } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { companyRequestSchema } from "@/lib/company-request";

const CompanyForm = () => {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = companyRequestSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Confira os campos."); return; }
    setPending(true);
    setError("");
    try {
      const { data, error: requestError } = await supabase.functions.invoke("company-request", { body: result.data });
      if (requestError || !data?.id) throw new Error("Não foi possível enviar. Tente novamente.");
      setSent(true);
      form.reset();
    } catch { setError("Não foi possível enviar. Tente novamente."); }
    finally { setPending(false); }
  };
  if (sent) return <div role="status" className="py-12 text-center"><CheckCircle2 className="mx-auto mb-4 text-secondary" size={36} /><h3 className="font-heading text-2xl font-semibold">Solicitação enviada!</h3><p className="mt-3 text-muted-foreground">Seu pedido foi recebido pela DataBridge.</p><Button variant="hero-outline" className="mt-6" onClick={() => setSent(false)}>Enviar outra solicitação</Button></div>;
  return (
    <form onSubmit={submit} className="mt-12 text-left space-y-6">
      <h3 className="font-heading text-2xl font-semibold">Formulário para empresas</h3>
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-2"><Label htmlFor="company_name">Nome da empresa</Label><Input id="company_name" name="company_name" autoComplete="organization" maxLength={150} required /></div>
        <div className="space-y-2"><Label htmlFor="contact_name">Seu nome</Label><Input id="contact_name" name="contact_name" autoComplete="name" maxLength={100} required /></div>
        <div className="space-y-2"><Label htmlFor="email">E-mail</Label><Input id="email" name="email" type="email" autoComplete="email" maxLength={255} required /></div>
        <div className="space-y-2"><Label htmlFor="phone">Telefone / WhatsApp</Label><Input id="phone" name="phone" type="tel" autoComplete="tel" minLength={8} maxLength={30} required /></div>
      </div>
      <div className="space-y-2"><Label htmlFor="message">O que seu negócio precisa?</Label><Textarea id="message" name="message" rows={5} maxLength={2000} required /></div>
      <p className="text-sm text-muted-foreground">Ao enviar, seus dados serão utilizados para atender sua solicitação, conforme nossa <Link to="/privacidade" className="text-secondary underline">Política de Privacidade</Link>.</p>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <Button type="submit" variant="hero" size="lg" disabled={pending} className="w-full sm:w-auto">{pending ? <Loader2 className="animate-spin" /> : <Send />} {pending ? "Enviando…" : "Enviar solicitação"}</Button>
    </form>
  );
};

export default CompanyForm;