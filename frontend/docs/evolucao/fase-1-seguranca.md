# Fase 1: segurança

Registro de 2026-12-02 e 2026-12-03. O plano está em [fase-1-seguranca-plano.md](fase-1-seguranca-plano.md) e o roteiro geral em [roteiro.md](roteiro.md).

## Resumo
A versão original funcionava, mas tinha falhas graves para um site publicado:
- dava para forjar um token de admin;
- o login devolvia o hash da senha;
- o cadastro imprimia a senha no console;
- o banco e as fotos enviadas estavam no repositório público;
- havia 21 vulnerabilidades conhecidas nas dependências.

Esta fase fechou essas falhas sem trocar a stack. Ela entrou em 7 commits no back e 1 no front.

## Antes e depois

| Falha | Antes | Depois | Commit |
|---|---|---|---|
| Segredo do JWT | O `.env` nunca era carregado, então todo token era assinado com `'default'`. Quem soubesse disso conseguia gerar um token de admin. | O `dotenv` carrega o `.env`, e a API se recusa a subir sem um `AUTH_SECRET` de pelo menos 32 caracteres. | back `476ca8a` |
| Configuração fixa | A porta e o CORS estavam fixos no código. | `PORT` e `CORS_ORIGINS` vêm do `.env`, documentados no `.env.example`. | back `476ca8a` |
| Resposta do login | `POST /sessions` devolvia o usuário inteiro, com o hash da senha. | Devolve só `id`, `name` e `role`, além do token. | back `1c52297` |
| Falta de permissão | Respondia 401, o mesmo código de "não autenticado". | Responde 403. O front pode, então, tratar o 401 como sessão expirada. | back `1c52297` |
| Entradas sem validação | Um corpo inválido derrubava a rota com erro 500 ou gravava lixo no banco. | Validação própria em `src/utils/validation.js` (campos obrigatórios, tamanhos, formato do e-mail, números e ids), com mensagens 400 claras em português. | back `c625f16` |
| Upload sem limite | O upload aceitava qualquer arquivo, de qualquer tamanho. | Aceita só JPEG, PNG e WebP, até 2 MB, e apaga o arquivo se a requisição falhar. | back `9207d3f` |
| Dependências | 21 vulnerabilidades: 2 críticas, 15 altas, 2 moderadas e 2 baixas. | 1 alta (ver abaixo). | back `2dd4ba9` e `83234c4` |
| Dados no repositório | `database.db` (com contas de teste) e 27 imagens enviadas, entre elas uma foto pessoal do WhatsApp, estavam versionados. | Banco e uploads fora do Git. Um seed recria o catálogo de demonstração e o admin a partir do `.env`. | back `3d151eb` |
| Senha no console | O cadastro fazia `console.log({ name, email, password })`. | Removido, junto com outro `console.log` esquecido. | front `38d4f41` |
| Sessão no navegador | O `localStorage` guardava o usuário inteiro, com hash. Um token inválido deixava a tela quebrada. | Guarda só `id`, `name` e `role`, e sessões antigas são limpas ao abrir. Qualquer 401 fora do login encerra a sessão e volta para a tela de login. | front `38d4f41` |

## Dependências

### `npm audit` do back
| Momento | Total | Crítica | Alta | Moderada | Baixa |
|---|---|---|---|---|---|
| Original | 21 | 2 | 15 | 2 | 2 |
| Depois do `npm audit fix` | 7 | 1 | 4 | 0 | 2 |
| Depois do `sqlite3@6` | 1 | 0 | 1 | 0 | 0 |

- **A vulnerabilidade que sobrou:** é do `tar`, que o próprio `sqlite3@6` exige na versão 7, e a correção só existe na versão 8. Ele só é usado na instalação do módulo nativo do SQLite, não com a API rodando. Forçar a versão 8 arriscaria quebrar a instalação, então o risco foi aceito e registrado aqui.
- **Por que o `sqlite3@6` tem um commit só dele:** é uma versão major. Se o módulo nativo der problema em algum ambiente, esse commit pode ser revertido sozinho.

### Dependência nova
- **`dotenv`:** carrega o `.env`. Foi a única biblioteca nova da fase, e a stack continua a mesma.

## Decisões tomadas durante a fase
- **Validação própria em vez de biblioteca:** são poucas rotas, e funções pequenas deixam claro o que cada campo exige, sem trazer uma dependência nova.
- **Senhas com `trim`:** os espaços nas pontas são removidos no cadastro e no login, por preferência do proprietário.
- **Banco antigo preservado:** ele virou `database.backup-2026-12-01.db`, fora do Git, sem apagar nada.
- **Histórico do Git intocado:** o banco e as fotos antigas continuam no histórico e na tag `v1-original`. Reescrever o histórico iria contra a ideia de que o próprio Git conta a evolução, e o banco só tinha hashes de contas de teste.
- **Interceptor do 401 junto com a instância do Axios:** o plano previa registrar dentro de um `useEffect`. Só que os efeitos dos componentes filhos rodam antes dos do pai, então a primeira busca de pratos escaparia do interceptor. Registrando o interceptor junto com a instância, até a primeira requisição é coberta.

## Como foi verificado
- **Back:** com `curl` e a API rodando localmente. As Tarefas 1 a 4 foram verificadas na sessão de 2026-12-02, seguindo os passos do plano, e a Tarefa 5 em 2026-12-03:
  - a API recusa subir sem `AUTH_SECRET`;
  - o login não traz o hash;
  - o 403 aparece para um cliente comum;
  - entradas inválidas recebem 400;
  - o upload de um arquivo que não é imagem, ou com mais de 2 MB, é recusado e não deixa arquivo órfão;
  - as migrations e o seed rodam num banco vazio, e o seed pode ser rodado de novo sem duplicar nada;
  - `GET /dishes` traz os 8 pratos, e as fotos são servidas em `/files`.
- **Front:** no navegador:
  - uma sessão antiga, com hash e token assinado com `'default'`, é descartada e o app volta para o login;
  - a senha errada mostra o aviso sem encerrar a sessão;
  - depois do login, o `localStorage` guarda só `{ id, name, role }`.
- **O que não foi testado:** o cadastro não foi testado de ponta a ponta, para não criar outra conta no banco. Só foi conferido no código que o `console.log` saiu.

## O que fica para as próximas fases
- **Admin de demonstração público (Fase 7):** uma conta de admin com senha divulgada permitiria que qualquer visitante apagasse os pratos. As opções são uma conta de demonstração só de cliente ou um seed que se restaura sozinho.
- **URL da API fixa (Fase 3):** a URL da API no front continua `http://localhost:3000`, e vai passar a vir de `VITE_API_URL`.
- **Avisos com `alert` (Fase 3):** o tratamento de erros no front ainda usa `alert`.
