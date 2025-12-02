<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Repositorios Github - MDH

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Rodar Localmente

**Prerequisites:**  Node.js


1. Instale dependências:
   `npm install`
2. Configure `GEMINI_API_KEY` em [.env.local](.env.local) para testes locais
3. Rode o app:
   `npm run dev`

## Deploy no Netlify (via GitHub)

1. Faça push deste projeto para um repositório no GitHub.
2. No Netlify, escolha "Add new site" → "Import from Git" → selecione seu repositório.
3. Nas configurações de deploy:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
4. Em Site settings → Environment variables, adicione:
   - `GEMINI_API_KEY` com a sua chave do Gemini
5. Deploy. A função serverless estará disponível em `/.netlify/functions/analyze`.

Notas:
- Em produção, a chave não é embutida no bundle graças ao ajuste em `vite.config.ts`.
- O cliente chama a função `analyze` para gerar os insights de AI com segurança.
