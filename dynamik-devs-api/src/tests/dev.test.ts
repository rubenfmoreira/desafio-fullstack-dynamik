import { prisma } from "../lib/prisma";
import request from "supertest";
import app from "../app";

describe("Developer API", () => {

  beforeEach(async () => {
    await prisma.developer.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("should create a developer", async () => {
    const uniqueNickname = "mariajoao_" + Date.now();

    const response = await request(app)
      .post("/devs")
      .send({
        nickname: uniqueNickname,
        name: "Maria João",
        birth_date: "1996-10-07",
        stack: ["Node", "TypeScript"]
      });

    expect(response.status).toBe(201);
    expect(response.body.nickname).toBe(uniqueNickname);
  });

  it("should return 422 for duplicate nickname", async () => {
    const duplicateNickname = "duplicate_" + Date.now();

    await request(app)
      .post("/devs")
      .send({
        nickname: duplicateNickname,
        name: "Test",
        birth_date: "1996-06-27",
        stack: ["Node"]
      });

    const response = await request(app)
      .post("/devs")
      .send({
        nickname: duplicateNickname,
        name: "TestTwo",
        birth_date: "1996-06-27",
        stack: ["Node"]
      });

    expect(response.status).toBe(422);
  });

  it("should list developers", async () => {
    const response = await request(app).get("/devs");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should return 404 for non-existing developer", async () => {
    const response = await request(app)
      .get("/devs/00000000-0000-0000-0000-000000000000");

    expect(response.status).toBe(404);
  });

  it("should search developers by term", async () => {
    const uniqueNickname = "search_" + Date.now();

    await request(app)
      .post("/devs")
      .send({
        nickname: uniqueNickname,
        name: "Search Test",
        birth_date: "1996-10-07",
        stack: ["Node"]
      });

    const response = await request(app)
      .get(`/devs?terms=${uniqueNickname}`);

    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
  });

});

