describe("Vardiya Oluşturma ve Listeleme", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/employees/1/shifts", {
      statusCode: 200,
      body: [
        {
          id: 1,
          start_time: "2025-11-07T06:00:00Z",
          end_time: "2025-11-07T10:00:00Z",
        },
      ],
    }).as("getShifts");

    cy.visit("http://localhost:3001");
    cy.wait("@getShifts");
    cy.wait(1000); // Sayfa yüklenmesini gözlemlemek için
  });

  it("Başlangıçta 1 vardiya listeleniyor", () => {
    cy.get(".shift-card").should("have.length", 1);
    cy.wait(1000);
  });

  it("Yeni vardiya eklendiğinde liste güncelleniyor", () => {
    cy.intercept("POST", "**/shifts", {
      statusCode: 201,
      body: {
        id: 2,
        start_time: "2025-11-07T12:00:00Z",
        end_time: "2025-11-07T18:00:00Z",
        employee_id: 1,
      },
    }).as("createShift");

    cy.get("input[name='start_time']").type("2025-11-07T12:00");
    cy.get("input[name='end_time']").type("2025-11-07T18:00");
    cy.get("form").submit();

    cy.wait("@createShift");
    cy.wait(1000);

    cy.get(".shift-card").should("have.length", 2);
    cy.wait(1000);
  });

  it("Boş form gönderilemez", () => {
    cy.get("form").submit();
    cy.wait(1000);
    cy.get(".shift-card").should("have.length", 2); // Yeni eklenmemeli
    cy.wait(1000);
  });

  it("Başlık ve alt başlık görünür", () => {
    cy.contains("Vardiya Sistemi").should("exist");
    cy.contains("Personel vardiyalarını kolayca yönetin").should("exist");
    cy.wait(1000);
  });

  it("Form alanları doğru şekilde render ediliyor", () => {
    cy.get("input[name='start_time']").should("exist");
    cy.get("input[name='end_time']").should("exist");
    cy.get("button[type='submit']").should("contain.text", "Ekle");
    cy.wait(1000);
  });
});
