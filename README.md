# LPs Quebre a Banca

Sites estáticos publicados na Vercel em **lps2.quebreabanca.com.br** (projeto `lp-trilogia-caveira`). Cada push na `main` publica sozinho.

| Endereço | LP | Arquivo |
|---|---|---|
| `/` (e `/trilogia`) | Trilogia Caveira (e-books, R$ 47) | `index.html` |
| `/imersao` | Imersão Vendedor Bonzinho Não Enriquece 2027 | `imersao/index.html` |
| `/palestras` | Palestras e treinamentos | `palestras/index.html` |
| `/black-friday` | Black Friday Método Quebre a Banca (encerrada em 30/11/2026) | `black-friday/index.html` |

## Leads

Todos os formulários gravam na tabela `public.leads_precheckout` do Supabase **Quebre a Banca LPs** (`assets/leads.js`).
Colunas principais: `produto` (qual LP), `tipo` (pre-checkout, proposta, interesse), `nome`, `email`, `telefone`, `extras` (ex.: cargo e empresa), UTMs e página.
A chave usada no site só permite **inserir** leads; ninguém de fora consegue ler a tabela.

## Checkouts

- Trilogia: `https://chk.eduzz.com/60E25VZ3W3` (nome, e-mail e celular vão preenchidos)
- Black Friday: `https://chk.eduzz.com/6o2vns3r`
- Imersão: ainda sem checkout. Ao ter o link, preencha `CHECKOUT` no script de `imersao/index.html`.
