const knex = require("../database/knex");

const PROFILE_COLUMNS = [
  "id", "name", "email", "role", "phone", "birth_date",
  "address_cep", "address_street", "address_number", "address_complement",
  "address_neighborhood", "address_city", "address_state",
];

// Perfil (objeto da API) → colunas da tabela users.
function toRow({ phone, birth_date, address }) {
  return {
    phone,
    birth_date,
    address_cep: address?.cep ?? null,
    address_street: address?.street ?? null,
    address_number: address?.number ?? null,
    address_complement: address?.complement ?? null,
    address_neighborhood: address?.neighborhood ?? null,
    address_city: address?.city ?? null,
    address_state: address?.state ?? null,
  };
}

// Linha da tabela → perfil público (sem a senha), com o endereço agrupado.
function toProfile(row) {
  if (!row) return null;

  const address = row.address_street
    ? {
      cep: row.address_cep,
      street: row.address_street,
      number: row.address_number,
      complement: row.address_complement,
      neighborhood: row.address_neighborhood,
      city: row.address_city,
      state: row.address_state,
    }
    : null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    phone: row.phone ?? null,
    birth_date: row.birth_date ?? null,
    address,
  };
}

class UsersRepository {
  // Com o hash da senha: uso interno (login e checagem de e-mail).
  // Compara sem diferenciar maiúsculas.
  async findByEmail(email) {
    return knex("users").whereRaw("lower(email) = ?", [email.toLowerCase()]).first();
  }

  async create({ name, email, password, profile = {} }) {
    const [id] = await knex("users").insert({
      name,
      email,
      password,
      ...toRow({ phone: null, birth_date: null, address: null, ...profile }),
    });

    return id;
  }

  async findPublicById(id) {
    const row = await knex("users").where({ id }).select(PROFILE_COLUMNS).first();

    return toProfile(row);
  }

  // Troca o nome e os dados opcionais; e-mail, senha e papel não mudam aqui.
  async updateProfile(id, { name, ...profile }) {
    await knex("users").where({ id }).update({ name, ...toRow(profile) });

    return this.findPublicById(id);
  }
}

module.exports = UsersRepository;
