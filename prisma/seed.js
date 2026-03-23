const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const productos = [
    { nombre: "Laptop Gamer", precioReal: 1200 },
    { nombre: "Audifonos Pro", precioReal: 199.99 },
    { nombre: "Teclado Mecanico", precioReal: 89.5 }
  ];

  for (const producto of productos) {
    await prisma.producto.upsert({
      where: { id: productos.indexOf(producto) + 1 },
      update: producto,
      create: producto
    });
  }

  console.log("Seed completado: productos cargados.");
}

main()
  .catch((error) => {
    console.error("Error en seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
