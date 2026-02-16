import { prisma } from "../lib/prisma";
import { Prisma } from "@prisma/client";
import { CreateDeveloperDTO } from "../types/Developer";

export async function createDeveloper(data: CreateDeveloperDTO) {
  try {
    const developer = await prisma.developer.create({
      data: {
        nickname: data.nickname,
        name: data.name,
        birth_date: new Date(data.birth_date),
        stack: data.stack ?? []
      }
    });

    return developer;

  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new Error("DUPLICATE_NICKNAME");
    }

    throw error;
  }
}

export async function listDevelopers() {
  return prisma.developer.findMany({
    take: 20,
    orderBy: { createdAt: "desc" }
  });
}

export async function findDeveloperById(id: string) {
  return prisma.developer.findUnique({
    where: { id }
  });
}

export async function searchDevelopers(term: string) {
  return prisma.developer.findMany({
    where: {
      OR: [
        { nickname: { contains: term, mode: "insensitive" } },
        { name: { contains: term, mode: "insensitive" } },
        { stack: { hasSome: [term] } }
      ]
    },
    take: 20
  });
}

export async function totalDevelopers() {
  return prisma.developer.count();
}

export async function deleteDeveloper(id: string) {
  return prisma.developer.delete({
    where: { id }
  });
}