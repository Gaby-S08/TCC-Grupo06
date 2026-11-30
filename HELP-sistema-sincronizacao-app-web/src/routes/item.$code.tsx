import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { getAdminQrAssetFn, getVerifiedUserRoleFn } from "@/lib/help.functions";
import { supabase } from "@/integrations/supabase/client";

// Public page opened by an asset's QR code: shows only name, description and quantity.
export const Route = createFileRoute("/item/$code")({
  head: () => ({ meta: [
    { title: "Identificação do equipamento — Help!" },
    { name: "description", content: "Consulte nome, descrição e quantidade do equipamento identificado pelo QR code Help!." },
    { property: "og:title", content: "Identificação do equipamento — Help!" },
    { property: "og:description", content: "Dados do equipamento cadastrado no Help!." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: ItemPage,
});

function ItemPage() {
  const { code } = Route.useParams();
  const [userId, setUserId] = useState<string | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const getRole = useServerFn(getVerifiedUserRoleFn);
  const getAdminAsset = useServerFn(getAdminQrAssetFn);
  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setUserId(data.user?.id ?? null);
      setSessionChecked(true);
    });
    return () => { active = false; };
  }, []);
  const roleQuery = useQuery({
    queryKey: ["qr-role", userId],
    queryFn: () => getRole(),
    enabled: Boolean(userId),
    retry: false,
  });
  const isAdmin = roleQuery.data?.role === "admin";
  const adminQuery = useQuery({
    queryKey: ["admin-qr-asset", code, userId],
    queryFn: () => getAdminAsset({ data: { code } }),
    enabled: isAdmin,
    retry: false,
  });
  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-asset", code],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_public_asset", { _code: code });
      if (error) throw error;
      return data?.[0] ?? null;
    },
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm break-words">
        {isLoading ? (
          <p className="text-center text-muted-foreground">Carregando…</p>
        ) : isError || !data ? (
          <p className="text-center text-foreground">Item não encontrado.</p>
        ) : (
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-bold uppercase text-muted-foreground">Nome</dt>
              <dd className="mt-1 text-2xl font-extrabold text-foreground">{data.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase text-muted-foreground">Descrição</dt>
              <dd className="mt-1 text-base text-foreground">{data.description || "—"}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase text-muted-foreground">Quantidade</dt>
              <dd className="mt-1 text-3xl font-extrabold text-foreground">{data.quantity}</dd>
            </div>
            {isAdmin && adminQuery.data ? (
              <>
                <div>
                  <dt className="text-xs font-bold uppercase text-muted-foreground">
                    {adminQuery.data.professorSource === "creator" ? "Cadastrado por" : "Professor responsável pelo laboratório"}
                  </dt>
                  <dd className="mt-1 text-base text-foreground">{adminQuery.data.professor ?? "Não informado"}</dd>
                  {adminQuery.data.professorSource === "responsible" ? (
                    <p className="mt-1 text-xs text-muted-foreground">O autor do cadastro deste item antigo não foi registrado.</p>
                  ) : null}
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase text-muted-foreground">Laboratório</dt>
                  <dd className="mt-1 text-base text-foreground">{adminQuery.data.laboratory}</dd>
                </div>
              </>
            ) : null}
            {isAdmin && adminQuery.isPending ? <p className="text-muted-foreground">Carregando dados administrativos…</p> : null}
            {isAdmin && adminQuery.isError ? (
              <div className="space-y-2">
                <p className="text-destructive">Não foi possível carregar professor e laboratório.</p>
                <Button variant="outline" onClick={() => void adminQuery.refetch()}>Tentar novamente</Button>
              </div>
            ) : null}
            {sessionChecked && !userId ? (
              <Button asChild variant="outline" className="h-auto whitespace-normal">
                <Link to="/login" search={{ redirect: `/item/${encodeURIComponent(code)}` }}>Entrar como administrador</Link>
              </Button>
            ) : null}
          </dl>
        )}
      </div>
    </main>
  );
}
