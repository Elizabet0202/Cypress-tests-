describe("template spec", () => {
  it("Visit main page", () => {
    cy.visit("/");
    cy.get("#root span.ml-2").should("have.text", "Books list");
  });
  it("add book to favourite when create", () => {
    cy.visit("/");
    const email = "test@test.com";
    const password = "test";
    const title = "Война и мир!!@@@";
    const addToFavourite = true;
    const description = "большая книга";
    const authors = "Лев Толстой";

    cy.login(email, password);
    cy.createBook(title, description, authors, addToFavourite);
    cy.contains("Favorites").click();
    cy.get("div.card-title").contains(title).should("be.visible");
  });
  it("add book to favourite from list", () => {
    cy.visit("/");
    const email = "test@test.com";
    const password = "test";
    const title = "Война и мир!!!!!!@@@@";
    const addToFavourite = false;
    const description = "большая книга";
    const authors = "Лев Толстой";

    cy.login(email, password);
    cy.createBook(title, description, authors, addToFavourite);

    cy.contains("div.card-title", title).closest("div.card").contains("Add to favorite").click();
    cy.contains("Favorites").click();
    cy.get("div.card-title").contains(title).should("be.visible");
  });

  it("should not login with invalid pass", () => {
    const email = "test@test.ru";
    const pass = "pass";
    cy.visit("/");
    cy.login(email, pass);
    cy.contains("Неправильая почта или пароль").should(
      "have.text",
      "Неправильая почта или пароль",
    );
  });
});