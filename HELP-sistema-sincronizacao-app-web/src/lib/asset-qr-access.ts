export function assertAdminQrAccess(isAdmin: boolean | null) {
  if (isAdmin !== true) throw new Error("Acesso restrito ao administrador.");
}