# 🎬 DEV-MOVIES
Aplicação web desenvolvida com React que consome a API da [TMDB](https://www.themoviedb.org/) para exibir filmes e séries em destaque. O usuário pode visualizar detalhes, assistir trailers e navegar por categorias como Top Filmes, Séries Populares e Lançamentos.
<img width="4096" height="2560" alt="Laptop_6e95f42f-3ee4-474e-ae3c-8ae1fa5a7b04" src="https://github.com/user-attachments/assets/81848b6f-9b7a-495d-90fb-c63fafa44836" />


Além disso, foi implementada uma aba exclusiva para animes, que consome dados da AniList API via GraphQL. Nessa seção, o usuário pode explorar animes em cartaz, populares e melhor avaliados, exibidos em carrosséis automáticos com navegação fluida e responsiva.



---

## 🚀 Funcionalidades
-Listagem de filmes, séries e animes por categoria
- Exibição de destaque com imagem de fundo e sinopse
- Botões dinâmicos para ver trailer ou detalhes do filme
- Modal com vídeo incorporado
- Sliders horizontais para diferentes categorias
- Navegação entre páginas com React Router
- Estilização com styled-components
- Consumo de múltiplas APIs com Axios
- Organização modular de componentes
- Scroll automático e animações leves para os animes


---

## 🛠️ Tecnologias Utilizadas

- **React** com JSX
- **React Router DOM** para navegação
- **Styled-components** para estilização dinâmica
- **Axios** para requisições HTTP
- **Vite** como bundler
- **TMDB API** como fonte de dados


- **ESLint + Prettier** para padronização de código
- **Yarn** com aliases para organização de imports
-**AniList API**  para nova aba animes
- **Vercel** para hospedá-lo em https://dev-movies-three.vercel.app/
---

<img width="480" height="880" alt="Mobile_966b1c4f-1659-4d18-b524-2dd6c33ef023" margin-left="50%" src="https://github.com/user-attachments/assets/afb477db-c16b-4414-8bb3-a82a0ebe93d1" />


---
## 📱 Responsividade
O site foi totalmente adaptado para funcionar bem em dispositivos móveis, especialmente em telas com largura de até 600px. Todos os componentes — incluindo cards, sliders, botões e seções — foram ajustados com media queries e medidas relativas para garantir uma experiência fluida e confortável em celulares e tablets.

Além disso, foi adicionada uma nova seção com carrossel automático, que desliza os conteúdos horizontalmente sem necessidade de interação do usuário, oferecendo uma navegação mais dinâmica e visual.

## 📁 Estrutura de Pastas

```bash
src/
├── assets/
├── components/
│   ├── Button/
│   ├── Modal/
│   ├── Slider/
│   └── utils/
├── pages/
│   ├── Home/
│   └── Detalhe/
├── services/
│   └── getData.js
├── App.jsx
└── main.jsx
📦 Instalação e Execução
Clone o repositório:

bash
git clone https://github.com/seu-usuario/dev-movies.git
Instale as dependências:

bash
yarn install
Execute o projeto:

bash
yarn dev
Acesse no navegador:

🌐 Deploy
A aplicação está hospedada no Vercel: 🔗 https://dev-movies-three.vercel.app/

📚 Aprendizados
Este projeto faz parte do meu desafio #100DaysOfCode e representa meu progresso como desenvolvedor front-end. Aqui aprendi:

Consumo de APIs REST com Axios

Organização de componentes em React

Estilização com styled-components e props dinâmicas

Uso de modais, sliders e navegação com React Router

Configuração de ambiente com Vite, ESLint e Prettier

Uso de aliases com Yarn para melhorar legibilidade

👨‍💻 Autor
Yan Isonel Pereira  📧 ysogeek@hotmail.com 


