import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.usuario.create({
    data: {
      nombre: "Administrador",
      correo: "1|",
      password: "1", // luego lo mejoramos con bcrypt
      rol: "ADMIN",
    },
  });

  console.log("Usuario admin creado");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
