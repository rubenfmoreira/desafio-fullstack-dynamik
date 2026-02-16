/// <reference types="cypress" />

describe("Developer Flow - Advanced E2E", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("should create a developer and return 201", () => {
    const nickname = "e2e_" + Date.now();

    cy.intercept("POST", "**/devs").as("createDev");

    cy.get('input[placeholder="Nickname"]').type(nickname);
    cy.get('input[placeholder="Name"]').type("Maria João");
    cy.get('input[type="date"]').type("1996-10-07");
    cy.get('input[placeholder="Stack (comma separated)"]').type("Node,TypeScript");

    cy.contains("Create").click();

    cy.wait("@createDev")
      .its("response.statusCode")
      .should("eq", 201);

    cy.contains(nickname).should("exist");
  });

  it("should return 422 for duplicate nickname", () => {
    const nickname = "duplicate_" + Date.now();

    cy.intercept("POST", "**/devs").as("createDev");

    cy.get('input[placeholder="Nickname"]').type(nickname);
    cy.get('input[placeholder="Name"]').type("Valid Name");
    cy.get('input[type="date"]').type("1996-10-07");

    cy.contains("Create").click();
    cy.wait("@createDev");

    cy.get('input[placeholder="Nickname"]').clear().type(nickname);
    cy.get('input[placeholder="Name"]').clear().type("Valid Name");
    cy.get('input[type="date"]').clear().type("1996-10-07");

    cy.contains("Create").click();

    cy.wait("@createDev")
      .its("response.statusCode")
      .should("eq", 422);

    cy.contains(/already exists/i).should("exist");
  });

  it("should validate name cannot contain numbers", () => {
    cy.get('input[placeholder="Nickname"]').type("validnick");
    cy.get('input[placeholder="Name"]').type("Maria123");
    cy.get('input[type="date"]').type("1996-10-07");

    cy.contains("Create").click();

    cy.contains(/name cannot contain numbers/i).should("exist");
  });

  it("should search developer", () => {
    const nickname = "search_" + Date.now();

    cy.intercept("GET", "**/devs*").as("getDevs");
    cy.intercept("POST", "**/devs").as("createDev");

    cy.get('input[placeholder="Nickname"]').type(nickname);
    cy.get('input[placeholder="Name"]').type("Search User");
    cy.get('input[type="date"]').type("1996-10-07");

    cy.contains("Create").click();
    cy.wait("@createDev");

    cy.get('input[placeholder="Search by nickname, name or stack..."]').clear().type(nickname);
    cy.contains("Search").click();

    cy.wait("@getDevs")
      .its("response.statusCode")
      .should("be.oneOf", [200, 304]);

    cy.contains(nickname).should("exist");
  });

it("should delete a developer and return 204", () => {
  const nickname = "delete_" + Date.now();

  cy.intercept("POST", "**/devs").as("createDev");
  cy.intercept("DELETE", "**/devs/*").as("deleteDev");

  cy.get('input[placeholder="Nickname"]').type(nickname);
  cy.get('input[placeholder="Name"]').type("Delete User");
  cy.get('input[type="date"]').type("1996-10-07");

  cy.contains("Create").click();
  cy.wait("@createDev");

  cy.contains(nickname, { timeout: 10000 }).should("be.visible");

  cy.on("window:confirm", () => true);

  cy.contains(nickname)
    .parents(".dev-card")
    .find("button")
    .contains("Delete")
    .click();

  cy.wait("@deleteDev")
    .its("response.statusCode")
    .should("eq", 204);

  cy.contains(nickname).should("not.exist");
});

});
