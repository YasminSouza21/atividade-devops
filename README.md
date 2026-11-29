# Atividade DevOps — Hello World em Node.js

Aplicação simples em Node.js que responde **Hello World!**, empacotada com Docker e com pipeline de CI/CD no GitHub Actions.

## Rodando localmente

```bash
npm start
# acesse http://localhost:3000
```

## Testes

```bash
npm test
```

## Docker

```bash
docker build -t hello-devops .
docker run -p 3000:3000 hello-devops
```

## Pipeline (GitHub Actions)

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) roda a cada push na branch `main`:

1. **Testes** — instala as dependências e executa `npm test`.
2. **Deploy** — se os testes passarem, faz o build da imagem Docker e publica no GitHub Container Registry (`ghcr.io/<usuario>/<repositorio>`).

Para rodar a imagem publicada:

```bash
docker run -p 3000:3000 ghcr.io/<usuario>/<repositorio>:latest
```
