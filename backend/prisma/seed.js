import { PrismaClient } from '@prisma/client';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const products = [
  ['Caderno pontilhado', 'Capa azul-marinho, 160 páginas.', '18.90', 35],
  ['Caneta esferográfica', 'Ponta média com tinta azul.', '3.50', 120],
  [
    'Garrafa térmica',
    'Aço inoxidável para bebidas quentes ou frias.',
    '89.90',
    12,
  ],
  [
    'Mochila urbana',
    'Compartimento acolchoado para notebook de até 15 polegadas.',
    '249.00',
    7,
  ],
  ['Luminária de mesa', 'Luz ajustável para estudo e leitura.', '129.99', 4],
  ['Fone de ouvido', 'Modelo confortável com conexão com fio.', '59.90', 0],
  ['Mouse sem fio', 'Sensor óptico e design compacto.', '79.90', 18],
  [
    'Teclado  compacto',
    'Teclas silenciosas para o espaço  de trabalho.',
    '159.00',
    9,
  ],
  [
    'Organizador de mesa',
    'Bandejas modulares para pequenos objetos.',
    '34.75',
    22,
  ],
  ['Copo reutilizável', 'Copo leve para levar no dia a dia.', '12.00', 50],
  [
    'Suporte para notebook',
    'Estrutura dobrável com ajuste de altura.',
    '199.90',
    3,
  ],
  ['Bloco de notas', 'Papel reciclado com folhas destacáveis.', '6.25', 80],
].map(([name, description, price, stock]) => ({
  name,
  description,
  price,
  stock,
}));

export async function seedProducts(prisma) {
  const count = await prisma.product.count();
  if (count === 0) await prisma.product.createMany({ data: products });
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const prisma = new PrismaClient();
  try {
    await seedProducts(prisma);
  } finally {
    await prisma.$disconnect();
  }
}
