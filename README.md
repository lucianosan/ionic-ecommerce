# Ionic E-commerce

Este é um projeto de comércio eletrônico desenvolvido com Ionic e Angular. O aplicativo permite que os usuários naveguem por produtos, adicionem itens ao carrinho e finalizem compras, integrado com uma API backend.

## Funcionalidades

*   **Catálogo de Produtos:** Visualize produtos por categoria, com detalhes e imagens.
*   **Carrinho de Compras:** Adicione produtos, ajuste quantidades e remova itens.
*   **Busca:** Pesquise produtos por nome.
*   **Perfil do Usuário:** Gerencie informações da conta (mock).
*   **Checkout:** Finalize a compra enviando o pedido para o backend.

## Pré-requisitos

*   Node.js (v14 ou superior)
*   Ionic CLI (`npm install -g @ionic/cli`)
*   API Backend rodando (verifique o projeto `ecommerce-api`)

## Instalação

1.  Clone o repositório.
2.  Navegue até o diretório do projeto:
    ```bash
    cd ionic-ecommerce
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```

## Executando o Projeto

Para rodar o aplicativo no navegador:

```bash
ionic serve
```

O aplicativo estará disponível em `http://localhost:8100/`.

## Estrutura do Projeto

*   `src/app/pages`: Contém as páginas da aplicação (Home, Cart, Checkout, etc.).
*   `src/app/services`: Serviços para comunicação com API e lógica de negócios.
*   `src/app/models`: Interfaces e tipos de dados.
*   `src/app/shared`: Componentes reutilizáveis.

## Configuração da API

A URL da API está configurada em `src/environments/environment.ts`. Certifique-se de que o backend está rodando na porta correta (padrão: 3000).

## Licença

Este projeto é de uso livre para fins educacionais.
