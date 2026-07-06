# Desafio Barriga Zero — App

## O que tem nessa versão final

- Cadastro simples (nome + data de nascimento), chama a aluna pelo nome em toda a experiência
- Aba "Comece aqui": vídeo de boas-vindas + Caderno de Missões + "O Que Comer nos 15 Dias" expansível com fotos reais
- Aba "Hoje": progresso, próxima missão, e check-in de sabotador emocional (compulsão noturna, ansiedade, falta de tempo, vergonha do corpo) com resposta acolhedora da Andréia
- Aba "Desafio": calendário de progresso dos 15 dias, cada dia com "por que isso importa" + missão + aviso de segurança quando aplicável
- Aba "Peso": pesagem com gráfico, guia ilustrado de como medir, link de compra de fita métrica, medidas e fotos de frente/perfil

## Como colocar no ar (mesmo caminho que você já usa com Vercel)

1. Crie um repositório novo no GitHub (ex: `desafio-barriga-zero-app`).
2. Suba todos os arquivos desta pasta pra dentro dele.
3. Entre na Vercel, clique em "Add New Project", conecte esse repositório.
4. A Vercel detecta sozinha que é um projeto Vite. Não precisa mudar nada, só clicar em "Deploy".
5. Em alguns minutos você recebe um link tipo `desafio-barriga-zero.vercel.app`.

## Como a aluna instala no celular

1. Ela abre o link pelo navegador do celular (Chrome ou Safari).
2. No Android: menu do navegador → "Adicionar à tela inicial".
3. No iPhone: botão de compartilhar → "Adicionar à Tela de Início".
4. Vira um ícone que abre em tela cheia, parecendo um app instalado.

## Limitações importantes (leia antes de vender)

- O progresso, peso, medidas e fotos ficam salvos **só no aparelho da aluna**. Se ela trocar de celular ou limpar os dados do navegador, perde o histórico.
- Você **não vê os dados de nenhuma aluna** centralizados. Pra isso, precisaria de um banco de dados por trás (próximo investimento, se validar a demanda).
- Não existe notificação push automática aqui. Pra lembrete diário de verdade, use o que você já tem: WhatsApp automático.
- O player de vídeo na aba "Comece aqui" é só visual. Troque pelo link real do seu vídeo no arquivo `src/App.jsx`, no componente `ComeceAqui`.
- As fotos usadas em "O Que Comer nos 15 Dias" estão em `public/img`. Pode trocar por outras suas a qualquer momento, só manter o mesmo nome de arquivo ou ajustar os caminhos no `App.jsx`.

## Rodar localmente antes de publicar (opcional)

```
npm install
npm run dev
```

Abre em `http://localhost:5173`.

