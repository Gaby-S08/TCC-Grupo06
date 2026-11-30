import { describe, expect, it } from "vitest";
import { assertAdminQrAccess } from "@/lib/asset-qr-access";

describe("dados administrativos do QR", () => {
  it("permite que o administrador veja professor e laboratório", () => {
    expect(() => assertAdminQrAccess(true)).not.toThrow();
  });
  it("impede que professores vejam os dados administrativos", () => {
    expect(() => assertAdminQrAccess(false)).toThrow("Acesso restrito");
  });
  it("nega acesso sem confirmação da permissão", () => {
    expect(() => assertAdminQrAccess(null)).toThrow("Acesso restrito");
  });
});