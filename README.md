# Yoke — versão React

Projeto migrado das páginas HTML para **React + Vite**. A navegação entre a tela inicial e a tela de planejamento é feita com React Router.

## Como executar

É necessário ter Node.js instalado (versão 18 ou superior).

```bash
npm install
npm run dev
```

O Vite mostrará no terminal o endereço local para abrir no navegador.

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar a versão gerada:

```bash
npm run preview
```

## Estrutura do projeto

```text
HACKATHON-main/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── index.js                 # Exporta os componentes para reutilização
    │   ├── FormField.jsx
    │   ├── GoalCard.jsx
    │   ├── GoalCard.css
    │   ├── HomePage.jsx
    │   ├── HomePage.css
    │   ├── PlanPage.jsx
    │   ├── PlanPage.css
    │   ├── ProgressIndicator.jsx
    │   └── ProgressIndicator.css
    └── styles/
        └── global.css
```

## Componentes reutilizáveis

- `GoalCard`: apresenta um objetivo. Pode receber a propriedade `to` para navegar para outra tela.
- `ProgressIndicator`: mostra o progresso em pontos (`variant="steps"`) ou em barra (`variant="bar"`).
- `FormField`: cria campos de formulário com rótulo, tipo, limites e validação nativa.
- `HomePage`: tela inicial que reúne os cards e o progresso.
- `PlanPage`: tela com o formulário de planejamento.
- `src/components/index.js`: arquivo central para importar os componentes em outras telas.

## Como adicionar uma nova tela

1. Crie um arquivo `.jsx` dentro de `src/components/`.
2. Importe os componentes reutilizáveis de que precisar.
3. Crie o arquivo CSS da tela, também dentro de `src/components/`.
4. Adicione a nova rota em `src/App.jsx`.

Exemplo de rota:

```jsx
import MinhaNovaTela from './components/MinhaNovaTela.jsx';

// Dentro de <Routes>:
<Route path="/minha-nova-tela" element={<MinhaNovaTela />} />
```

## Observação sobre o formulário

Os campos e as regras de validação que existiam no HTML original foram mantidos. O projeto original não continha uma implementação para a próxima etapa após clicar em **Continuar**, nem integração com banco de dados ou API; por isso, essa parte não foi inventada nesta migração.
