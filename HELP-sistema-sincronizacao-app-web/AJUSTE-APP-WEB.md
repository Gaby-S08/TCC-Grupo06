AJUSTE DE SINCRONIZAÇÃO APP + WEB

O código alterado está em:
- src/hooks/usePortalRealtime.ts
- src/test/use-portal-realtime.test.tsx

A instalação PWA mantém uma sessão de autenticação independente da aba web. As duas interfaces continuam usando o mesmo backend; chamados e mensagens atualizam via Supabase Realtime. Se a conexão realtime cair, houver reconexão, retorno do app ao primeiro plano ou restauração da rede, os dados são atualizados automaticamente.

Este pacote omite arquivos locais .env* e USUARIOS.txt. Extraia/mescle o pacote sobre a cópia original para manter suas configurações locais, e publique/deploy a aplicação pela plataforma onde ela está hospedada para que a alteração entre no ar.
