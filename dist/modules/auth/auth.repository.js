"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRepository = void 0;
const db_1 = require("../../config/db");
const findUserByEmail = async (email) => {
    const result = await db_1.pool.query(`SELECT * FROM users WHERE email = $1`, [
        email,
    ]);
    return result;
};
const createUser = async (name, email, password, role) => {
    const result = await db_1.pool.query(`
  INSERT INTO users (name, email, password,role) VALUES 
  ($1,$2,$3,$4) 
  RETURNING id, name, email, role, created_at, updated_at
  `, [name, email, password, role]);
    return result;
};
exports.authRepository = {
    findUserByEmail,
    createUser,
};
//# sourceMappingURL=auth.repository.js.map