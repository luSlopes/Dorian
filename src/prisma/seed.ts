import { db } from "./db";

const email = "viviacxsilva2@gmail.com";

const existingUser = await db.orm.public.User.where({ email }).first();

if (!existingUser) {
  await db.orm.public.User.create({
    nome: "Vivia de Castro",
    email,
    senha:
      "$argon2i$v=19$m=65536,t=2,p=1$MFSGC33mC+F7Hozv2QDOktJ+mvESA8E5Sq6j+CeT520$E3jT8vijmWpV1OubdvA/H7hAQBWAgc33dw/CSSA6S2c",
  });

  console.log(`Usuário seed criado: ${email}`);
} else {
  console.log(`Usuário seed já existe: ${email}`);
}

await db.close();
