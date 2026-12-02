# Polimads V2

Site institucional da Polimads com as sete seções, chamada comercial e rodapé.

## Desenvolvimento local

```bash
npm ci
npm run dev
```

Acesse [localhost:3000](http://localhost:3000). Use `npm run build` para validar o build de produção e `npm run lint` para rodar o ESLint.

## Canal de contato

Defina os dados oficiais em `.env.local` ou nas variáveis de build e reinicie o servidor de desenvolvimento ou gere um novo build.

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número comercial com código internacional e DDD |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail comercial |
| `NEXT_PUBLIC_INSTAGRAM_URL` | URL do perfil oficial |
| `NEXT_PUBLIC_SITE_URL` | URL oficial do site |
| `NEXT_PUBLIC_PRIVACY_URL` | URL ou caminho da política publicada |

A configuração e a mensagem inicial do WhatsApp estão em `src/lib/site-config.ts`. O link **Contato** sempre leva à chamada final. **Vamos conversar** leva ao WhatsApp quando o número estiver configurado.
