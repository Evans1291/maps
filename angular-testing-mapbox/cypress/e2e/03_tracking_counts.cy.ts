describe('Tracking con directiva', () => {
  it('incrementa contadores en Redux al hacer click', () => {
    cy.visit('/');
    cy.get('#btn-like').click();
    cy.get('#btn-share').click().click();
    cy.get('pre').invoke('text').then(t => {
      const obj = JSON.parse(t);
      expect(obj.like).to.eq(1);
      expect(obj.share).to.eq(2);
    });
  });
});
