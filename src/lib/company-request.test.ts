import { describe, expect, it } from "vitest";
import { companyRequestSchema } from "./company-request";

const request = { company_name: "Empresa Teste", contact_name: "Responsável Teste", email: "teste@example.com", phone: "11999999999", message: "Preciso automatizar meu atendimento." };
describe("company requests", () => {
  it("accepts a complete company request", () => { expect(companyRequestSchema.safeParse(request).success).toBe(true); });
  it("rejects invalid email", () => { expect(companyRequestSchema.safeParse({ ...request, email: "invalid" }).success).toBe(false); });
  it("rejects an empty company", () => { expect(companyRequestSchema.safeParse({ ...request, company_name: " " }).success).toBe(false); });
  it("rejects non-phone characters", () => { expect(companyRequestSchema.safeParse({ ...request, phone: "abcdefghij" }).success).toBe(false); });
  it("rejects an empty message", () => { expect(companyRequestSchema.safeParse({ ...request, message: " " }).success).toBe(false); });
});