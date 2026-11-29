# Portfólio — João Marcos Oliveira Peres

Site pessoal desenvolvido para apresentar meu perfil, habilidades técnicas, projetos e formas de contato. O visual combina uma paleta roxa e laranja com um cenário Synthwave animado em SVG.

## Conteúdo

- **Início:** apresentação e foto de perfil.
- **Sobre:** perfil e formação.
- **Stack & Habilidades:** tecnologias e conhecimentos.
- **Projetos:** aplicações e projetos acadêmicos.
- **Contato:** links para redes profissionais e formulário por e-mail.

## Tecnologias

- HTML5 semântico
- CSS3 responsivo, animações e suporte a `prefers-reduced-motion`
- SVG para o cenário animado
- Google Fonts e Phosphor Icons carregados por CDN

O projeto é estático: não utiliza framework, back-end, gerenciador de pacotes ou etapa de build. O formulário de contato usa `mailto:` e abre o aplicativo de e-mail configurado no dispositivo.

## Estrutura

```text
.
├── index.html
├── css/
│   └── style.css
└── img/
    ├── foto-perfil.jpg
    ├── Projeto-WinTune.png
    ├── Projeto-FinanceJM.png
    ├── PROJETO-LOJA.png
    ├── PROJETO-WEBSITE-SERVICO.png
    └── Projeto-CurriculoWEB.png
```

## Personalização

- Edite textos, links e cartões de conteúdo em `index.html`.
- Ajuste cores, tipografia, layout e animações em `css/style.css`.
- Substitua a foto de perfil ou as imagens dos projetos em `img/`, mantendo os caminhos usados no HTML.
- O cenário Synthwave está definido como SVG inline em `index.html`; suas animações são controladas em `css/style.css`.
