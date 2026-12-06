const { DatabaseSync } = require("node:sqlite");
const crypto = require("node:crypto");
const path = require("node:path");
const db = new DatabaseSync(path.join(__dirname, "store.db"));
const email = process.argv[2]?.trim().toLowerCase(),
  password = process.argv[3],
  name = "Store Administrator";
if (
  !email ||
  !/^\S+@\S+\.\S+$/.test(email) ||
  !password ||
  password.length < 12
) {
  console.error(
    'Usage: node setup-admin.js admin@example.com "a-strong-password-12+-chars"',
  );
  process.exit(1);
}
const salt = crypto.randomBytes(16).toString("hex"),
  hash = crypto.scryptSync(password, salt, 64).toString("hex");
db.prepare(
  "INSERT INTO users(name,email,password,role) VALUES(?,?,?,'admin') ON CONFLICT(email) DO UPDATE SET password=excluded.password,role='admin'",
).run(name, email, salt + ":" + hash);
console.log("Admin account ready:", email);
db.close();
