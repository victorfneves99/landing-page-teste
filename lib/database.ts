import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

const databasePath = process.env.LEADS_DB_PATH ?? "./data/leads.db";

let database: DatabaseSync | null = null;

function getDatabase() {
  if (!database) {
    mkdirSync(dirname(databasePath), { recursive: true });
    database = new DatabaseSync(databasePath);
    database.exec(`
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        telefone TEXT NOT NULL,
        email TEXT NOT NULL,
        criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }

  return database;
}

export function saveLead(lead: { nome: string; telefone: string; email: string }) {
  const db = getDatabase();
  const statement = db.prepare(
    "INSERT INTO leads (nome, telefone, email) VALUES (?, ?, ?) RETURNING id, nome, telefone, email, criado_em"
  );

  return statement.get(lead.nome, lead.telefone, lead.email) as {
    id: number;
    nome: string;
    telefone: string;
    email: string;
    criado_em: string;
  };
}
