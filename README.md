# O que é o EnfermaTérias?

É um portal acadêmico desenvolvido para facilitar o acesso a fontes de estudo para estudantes de Enfermagem.

## Por que essa aplicação web foi desenvolvida?

O EnfermaTérias foi criado como projeto da disciplina de WebCoding do curso de Ciência da Computação da Uninassau, em Olinda.

- Curso: Ciência da Computação — 2º período
- Disciplina: WebCoding
- Problema: Dificuldade de encontrar materiais de estudo organizados.
- Proposta: Reunir links para bibliotecas, cursos e outras fontes externas e facilitar a pesquisa de assuntos da área.

## Integrantes

| Nome | Matrícula |
| --- | --- |
| Matheus Martins José de Almeida | 01931050 |
| Rafaela Gabriele Gouveia Pessoa | 01883005 |
| Rafael José da Silva Santos | 01915009 |
| Jônatas de Almeida Santana | 01943745 |
| Ebert Tavares Sátiro dos Santos | 01881484 |
| Nathanael Henrique Nascimento dos Santos | 01901598 |

## Funcionalidades

- Página inicial com dois cartões de apresentação, setas e atalhos para os conteúdos.
- Música de fundo em repetição. Clique no ícone de toca-discos no cabeçalho para tocar ou pausar. As barras de som aparecem durante a reprodução.
- Catálogo de acervos com busca por texto e filtro por categoria.
- Pesquisa externa no Google, Google Acadêmico, YouTube ou em domínios institucionais pelo Google.

## Ferramentas

HTML5, CSS3 e JavaScript. Sem banco de dados, servidor próprio ou dependências externas. O JavaScript filtra os cartões existentes no HTML e monta os endereços das pesquisas externas.

## Estrutura

```text
enfermaterias/
├── index.html
├── acervos.html
├── pesquisa.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── gymnopedie-1.mp3
│   ├── logo.svg
│   ├── estudo.svg
│   └── toca-discos.svg
└── README.md
```

## Como executar localmente

1. Abra a pasta do projeto no Visual Studio Code.
2. Clique com o botão direito em `index.html` e selecione **Open with Live Server** (extensão Live Server).
3. Navegue pelas páginas e experimente a busca e os filtros. O acesso a sites externos requer internet.

## Publicação

O site é hospedado gratuitamente pelo GitHub Pages, a partir da pasta raiz da branch `main` do repositório público. A versão publicada pode ser acessada diretamente pelo navegador, sem instalação.

- [Acessar o EnfermaTérias](https://matheusdiver.github.io/enfermaterias/)

## Fontes externas

- [Biblioteca Virtual de Enfermagem — Cofen](https://biblioteca.cofen.gov.br/bases-de-conhecimento/)
- [Ministério da Saúde — Guias e manuais](https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais)
- [UNA-SUS — Cursos](https://www.unasus.gov.br/cursos/)
- [Campus Virtual Fiocruz — Cursos abertos](https://campusvirtual.fiocruz.br/portal/?q=mooc-hotsite)
- [Google Acadêmico](https://scholar.google.com/)
- [YouTube — Videoaulas de Enfermagem](https://www.youtube.com/results?search_query=videoaulas+enfermagem)

O site não hospeda materiais de terceiros nem busca resultados automaticamente: direciona o usuário às plataformas responsáveis. Conteúdos e condições de acesso podem mudar. A pesquisa não garante a qualidade ou gratuidade de todos os resultados. O projeto é educacional e não fornece orientação clínica individualizada.

## Música de fundo

*Gymnopédie nº 1*, de Erik Satie, em arranjo e interpretação de Kevin MacLeod (Incompetech). A gravação foi incluída sem edição. [Fonte da gravação](https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1_%28ISRC_USUAN1100787%29.mp3) · [Licença CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

## Apoio ao desenvolvimento

O projeto contou com apoio de ferramentas de inteligência artificial na elaboração e na revisão do código.
