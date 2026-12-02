import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { companyRequestSchema } from "../_shared/company-request-schema.ts";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const reply = (body: object, status: number) => new Response(JSON.stringify(body), { status, headers });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers });
  if (req.method !== "POST") return reply({ error: "Método não permitido." }, 405);
  if (Number(req.headers.get("content-length")) > 16000) return reply({ error: "Pedido muito grande." }, 413);
  try {
    const text = await req.text();
    if (text.length > 16000) return reply({ error: "Pedido muito grande." }, 413);
    const parsed = companyRequestSchema.safeParse(JSON.parse(text));
    if (!parsed.success) return reply({ error: parsed.error.issues[0]?.message ?? "Dados inválidos." }, 400);
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return reply({ error: "Serviço indisponível." }, 503);
    const client = createClient(url, key);
    const { data, error } = await client.from("company_requests").insert(parsed.data).select("id").single();
    if (error || !data) return reply({ error: "Não foi possível enviar. Tente novamente." }, 500);
    return reply({ id: data.id }, 201);
  } catch {
    return reply({ error: "Dados inválidos. Confira os campos." }, 400);
  }
});