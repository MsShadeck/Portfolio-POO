# Portfólio POO

Portfólio digital de Moisés Shadeck para a disciplina Técnicas de Programação I (TP I), do 2º semestre de DSM na Fatec Indaiatuba. Reúne o diário de bordo, as 16 atividades e o projeto AgroGestor.

**Site:** https://portfolio-poo.vercel.app

## Como rodar o site

É preciso ter o Node.js 22.12 ou mais recente.

```bash
npm install
npm run dev
```

Para gerar a versão de produção, use `npm run build`.

## Como rodar os códigos Python

```bash
cd python/agrogestor
python main.py
python -m unittest -v
```

Os outros exercícios ficam nas demais pastas de `python/`. Os programas com janela usam o Tkinter. O programa de presença cria o arquivo `presencas.db`, que não é enviado ao Git.

## Onde editar

| O que mudar | Arquivo |
|---|---|
| Apresentação, aulas 1 a 5, atividades 1 a 7 e escopo do projeto | `src/dados.js` |
| Registros e atividades a partir de outubro, etapas do projeto e link do vídeo | `src/dadosNovos.js` |
| Códigos das atividades 8 a 16 e do projeto | `python/` |

- **Vídeo do projeto:** cole o link em `video: ""`, em `src/dadosNovos.js`. O botão aparece automaticamente.
- **Reflexão:** acrescente `reflexao: "Seu texto"` a uma atividade para exibir a nota amarela.
- **Diário:** acrescente `duvidas`, `discussoes` ou `dinamica` a um registro para exibir esses campos.
- **Saída do projeto:** se mudar o AgroGestor, atualize também `python/agrogestor/saida.txt`.

## Créditos

Os enunciados são da Prof.ª Waldinelly Costa. Os códigos de `python/tkinter_aula` e `python/presenca` vieram dos materiais da disciplina, e `python/biblioteca` foi adaptado do gabarito da professora.
