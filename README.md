# Portfólio — João Marcos Oliveira Peres

Site pessoal desenvolvido para apresentar meu perfil, habilidades técnicas, projetos e formas de contato. O visual combina uma paleta roxa e laranja com um cenário Synthwave inspirado em Vice City (GTA 6), feito em SVG, e uma animação de entrada em que cursores "montam" a página.

## Conteúdo

- **Início:** foto de perfil e apresentação.
- **Sobre:** perfil e formação.
- **Stack & Habilidades:** tecnologias e conhecimentos.
- **Projetos:** aplicações e projetos acadêmicos.
- **Contato:** links para redes profissionais e formulário por e-mail.

## Destaques visuais

- **Cenário Synthwave:** céu em degradê, sol listrado, skyline em silhueta, palmeiras em primeiro plano e um chão em perspectiva com linhas em movimento contínuo.
- **Intro "agent build":** três cursores (PTR-1, PTR-2 e PTR-3) desenham cada bloco no lugar, arrastando do canto superior esquerdo ao inferior direito, enquanto o conteúdo é revelado junto. Qualquer clique, tecla ou rolagem pula a animação. No celular, ela é substituída por uma entrada leve ao rolar.

## Tecnologias

- HTML5 semântico
- CSS3 responsivo, animações e suporte a `prefers-reduced-motion`
- SVG para o cenário (camadas separadas para o fundo estático, o grid animado e as palmeiras)
- JavaScript puro (sem bibliotecas) para a animação de entrada
- Google Fonts e Phosphor Icons (pesos *bold* e *duotone*) carregados por CDN

O projeto é estático: não utiliza framework, back-end, gerenciador de pacotes ou etapa de build. O formulário de contato usa `mailto:` e abre o aplicativo de e-mail configurado no dispositivo.

## Estrutura

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── intro.js
└── img/
    ├── foto-perfil.webp
    ├── PROJETO-CURRICULO.webp
    ├── PROJETO-FINANCEJM.webp
    ├── PROJETO-LOJA.webp
    ├── PROJETO-WEBSITE-SERVICO.webp
    └── PROJETO-WINTUNE.webp