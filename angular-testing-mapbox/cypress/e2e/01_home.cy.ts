describe('Home carga', () => {
  it('debe mostrar el título y el mapa', () => {
    cy.visit('/');
    cy.contains('Demo: Mapbox + Animaciones + Tracking + Redux');
    cy.get('mgl-map').should('exist');
  });
});
