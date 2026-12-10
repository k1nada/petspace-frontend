const PHONE_WIDTH = 390;
const PHONE_HEIGHT = 740;

Cypress.on("uncaught:exception", (error) => {
  return !error.message.includes("Hydration failed");
});

describe("Friends tabs on phone", () => {
  beforeEach(() => {
    cy.viewport(PHONE_WIDTH, PHONE_HEIGHT);

    cy.env(["apiUrl", "email", "password", "username"]).then((env) => {
      cy.request("POST", `${env.apiUrl}/signin`, {
        email: env.email,
        password: env.password,
      }).then((response) => {
        cy.visit(`/en/${env.username}/friends`, {
          onBeforeLoad(window) {
            window.localStorage.setItem("token", response.body.token);
          },
        });
      });
    });
  });

  it("shows three tabs", () => {
    cy.get('[data-cy="friends-tabs"] button').should("have.length", 3);
  });

  it("opens the following tab on click", () => {
    cy.get('[data-cy="friends-tab-following"]').click();
    cy.location("search").should("eq", "?tab=following");
  });

  it("keeps the active tab visible", () => {
    cy.get('[data-cy="friends-tab-following"]').click();
    cy.get('[data-cy="friends-tab-following"]').should("be.visible");
  });

  it("has no horizontal scroll", () => {
    cy.document()
      .its("documentElement.scrollWidth")
      .should("be.at.most", PHONE_WIDTH);
  });
});
