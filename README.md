# finance-manager

O Finance Manager é uma aplicação desenvolvida em Next.js com TypeScript e styled-components, que tem como objetivo oferecer uma visão clara e interativa sobre dados financeiros.

## Como rodar o projeto

Para iniciar o sistema web sem docker, execute o comando abaixo no terminal:

```bash
npm run dev
```

O projeto ficará disponível em [http://localhost:3000](http://localhost:3000).

## Como rodar o projeto em container Docker

Para executar o projeto em um container Docker, siga os passos abaixo:

1. **Construa e inicie o container com Docker Compose:**

```bash
docker-compose up --build
```

2. O projeto ficará disponível em [http://localhost:3001](http://localhost:3001).

> **Observação:**  
> Certifique-se de que a porta 3001 está livre em sua máquina.  
> Para parar o container, utilize `Ctrl+C` ou rode `docker-compose down`.

## Login

Para acessar o sistema, utilize as credenciais abaixo:

- **User:** admin
- **Password:** 123
