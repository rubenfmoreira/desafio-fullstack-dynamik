import { Request, Response } from "express";
import {
  createDeveloper,
  listDevelopers,
  findDeveloperById,
  searchDevelopers,
  totalDevelopers,
  deleteDeveloper
} from "../services/dev.service";
import { CreateDeveloperDTO } from "../types/Developer";

export async function create(req: Request, res: Response) {
  const body = req.body as Partial<CreateDeveloperDTO>;
  const { nickname, name, birth_date, stack } = body;

// Required fields + empty validation
if (
  typeof nickname !== "string" ||
  typeof name !== "string" ||
  typeof birth_date !== "string" ||
  nickname.trim() === "" ||
  name.trim() === "" ||
  birth_date.trim() === ""
) {
  return res.status(400).json({ error: "Invalid data." });
}

// Name cannot contain any numbers
const containsNumberRegex = /\d/;
if (containsNumberRegex.test(name)) {
  return res.status(422).json({ error: "Name cannot contain numbers." });
}

// Nickname cannot be only numbers
const onlyNumbersRegex = /^\d+$/;
if (onlyNumbersRegex.test(nickname.trim())) {
  return res.status(422).json({ error: "Nickname cannot be only numbers." });
}

// Character limits
if (nickname.length > 32 || name.length > 100) {
  return res.status(422).json({ error: "Exceeded character limit." });
}

// Formato de data YYYY-MM-DD
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
if (!dateRegex.test(birth_date)) {
  return res.status(422).json({ error: "Invalid date format (YYYY-MM-DD)." });
}

const date = new Date(birth_date);
if (isNaN(date.getTime())) {
  return res.status(422).json({ error: "Invalid date." });
}

// Validação do stack
if (stack !== undefined && stack !== null) {
  if (!Array.isArray(stack)) {
    return res.status(400).json({ error: "Stack must be an array of strings." });
  }

    for (const tech of stack) {
  if (
    typeof tech !== "string" ||
    tech.trim() === "" ||
    tech.length > 32 ||
    /^\d+$/.test(tech.trim())
  ) {
    return res.status(422).json({ error: "Invalid technologies in stack." });
  }
}
  }

  try {
    const developer = await createDeveloper({
      nickname,
      name,
      birth_date,
      stack: stack ?? null
    });

    return res
      .status(201)
      .location(`/devs/${developer.id}`)
      .json(developer);

  } catch (error: unknown) {
    if (error instanceof Error && error.message === "DUPLICATE_NICKNAME") {
      return res.status(422).json({ error: "Nickname already exists." });
    }

    return res.status(500).json({ error: "Internal server error." });
  }
}

export async function list(req: Request, res: Response) {
  const { terms } = req.query;

  if (terms !== undefined) {
    if (typeof terms !== "string" || terms.trim() === "") {
      return res.status(400).json({ error: "Query parameter required." });
    }

    return res.status(200).json(await searchDevelopers(terms));
  }

  res.setHeader("X-Total-Count", (await totalDevelopers()).toString());
  return res.status(200).json(await listDevelopers());
}

export async function findById(req: Request, res: Response) {
  const { id } = req.params;

  if (typeof id !== "string") {
    return res.status(400).json({ error: "Invalid ID format." });
  }

  const developer = await findDeveloperById(id);

  if (!developer) {
    return res.status(404).json({ error: "Developer not found." });
  }

  return res.status(200).json(developer);
}
export async function remove(req: Request, res: Response) {
  const { id } = req.params;

  if (typeof id !== "string") {
    return res.status(400).json({ error: "Invalid ID format." });
  }

  try {
    await deleteDeveloper(id);
    return res.status(204).send();
  } catch {
    return res.status(404).json({ error: "Developer not found." });
  }
}
