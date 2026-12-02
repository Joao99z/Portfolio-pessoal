# Portfólio — João Marcos Oliveira Peres

Site pessoal desenvolvido para apresentar meu perfil, habilidades técnicas, projetos e formas de contato. O visual combina uma paleta roxa e laranja com um cenário Synthwave inspirado em Vice City (GTA 6), feito em SVG, e uma animação de entrada em que cursores "montam" a página.

## Conteúdo

- **Início:** apresentação e foto de perfil.
- **Sobre:** perfil e formação.
- **Stack & Habilidades:** tecnologias e conhecimentos.
- **Projetos:** aplicações e projetos acadêmicos.
- **Contato:** links para redes profissionais e formulário por e-mail.

## Destaques visuais

- **Cenário Synthwave:** céu em degradê, sol listrado, skyline em silhueta, palmeiras em primeiro plano e um chão em perspectiva com linhas em movimento contínuo.
- **Intro "agent build":** três cursores (PTR-1, PTR-2 e PTR-3) desenham cada bloco no lugar, arrastando do canto superior esquerdo ao inferior direito, enquanto o conteúdo é revelado junto. Qualquer clique, tecla ou rolagem pula a animação. No celular, ela é substituída por uma entrada leve ao rolar.
- **Efeito 3D nos cards:** inclinação suave ao passar o mouse, ativa apenas em dispositivos com mouse.

## Tecnologias

- HTML5 semântico
- CSS3 responsivo, animações e suporte a `prefers-reduced-motion`
- SVG para o cenário (camadas separadas para o fundo estático, o grid animado e as palmeiras)
- JavaScript puro (sem bibliotecas) para a animação de entrada e o efeito 3D dos cards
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
    ├── foto-perfil.jpg
    ├── Projeto-WinTune.png
    ├── Projeto-FinanceJM.png
    ├── PROJETO-LOJA.png
    ├── PROJETO-WEBSITE-SERVICO.png
    └── Projeto-CurriculoWEB.png
```

## Desempenho e acessibilidade

- O fundo é dividido em camadas: o SVG principal é estático e pintado uma vez; apenas o grid do chão se move, em uma camada pequena e isolada, usando somente `transform` e `opacity`.
- No celular (abaixo de 700px) a intro dos cursores dá lugar a uma entrada leve: os blocos surgem com fade e deslize suave ao rolar a página (`IntersectionObserver`, só `opacity` e `transform`). O grid do fundo continua animado, um pouco mais lento.
- Com `prefers-reduced-motion` ativo, as animações e a intro são desativadas.
- Os cards grandes não usam `clip-path`, o que deixa o efeito 3D mais leve.

## Personalização

- Edite textos, links e cartões de conteúdo em `index.html`.
- Ajuste cores, tipografia, layout e animações em `css/style.css`. As cores principais ficam nas variáveis do `:root`.
- Substitua a foto de perfil ou as imagens dos projetos em `img/`, mantendo os caminhos usados no HTML.
- O cenário Synthwave está definido como SVG inline em `index.html`. A velocidade do grid é controlada em `css/style.css`, na regra `.sunset-grid-flow-layer path` (`3.6s` por padrão).
- Os tempos da animação de entrada (viagem do cursor, arrasto e assentamento) ficam em `js/intro.js`. Para desativá-la, remova a linha `<script src="js/intro.js" defer></script>` do `index.html`.