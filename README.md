# Aula do dia 20/04/2026

## JSON Web Token - JWT

### O que é JWT?

É um padrão aberto definido pela RFC 7519 que permite transmitir informações entre duas partes de forma segura, compacta e verificável. É amplamente utilizado em autenticação e troca de informações por APIs REST.

A ideia central: em vez de guardar o estado da sessão no servido, o próprio cliente carrega um token assinado que prova sua identidade (requisição).

### Para que usar JWT?

- Login de usuários
- Autenticação de API
- Microserviços
- Verificação de E-mail
- SSO (Single Sign-On) / Oauth 2.0
- Reset de senha

**JWT não é uma solução para tudo.**
Para sessões longas e complexas, com a necessidade de invalizadação imediata (bancos, sistemas críticos), sessões com o Redis são mais adequadas.

JWT -> APIs e microsserviços

### Fluxo de autenticação com JWT

- Usuário faz login.
  - Envio de credenciais (email + senha) via post para /auth/login
- Servidor valida as credenciais recebidas
  - Busca o usuário no banco de dados (relacional ou não), compara o hash de senha do bcrypt
- Servidor gera e retorna o token
  - Assina o token como SECRET_KEY e define a expiração dessa chave secreta (ex.: 24h)
- Cliente armazena o token
  - Local Storage armazena o nosso token ou HTTPOnly cookie (recomendado).
- Cliente envia o token nas requisições
  - Header: Authorization: Bearer `<token>`.
- Servidor valida o JWT
  - Middleware verifica a assinatura, expiração e extrai as claims.
- Acesso concedido ou negado
  - Se válido, retorna o recurso, se inválido/expirado, retorna 401 ou 403.
