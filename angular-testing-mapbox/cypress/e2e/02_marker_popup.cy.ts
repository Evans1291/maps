describe('Marker y popup', () => {
  it('al hacer click en el marker muestra el popup', () => {
    cy.visit('/');
    cy.get('#demo-marker').click({ force: true });
    cy.contains('Hiciste click en el marcador');
  });
});
