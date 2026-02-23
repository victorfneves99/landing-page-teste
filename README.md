# landing-page-teste

## Formulário com banco de dados

O endpoint `POST /api/leads` agora persiste os dados do formulário em um banco SQLite local.

### Onde os dados são salvos

- Por padrão: `./data/leads.db`
- Para customizar o caminho do arquivo, configure a variável `LEADS_DB_PATH`

Exemplo:

```bash
LEADS_DB_PATH=./data/meu-banco.db npm run dev
```
