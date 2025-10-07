describe('Bookstore E2E Test', () => {
  it('should visit the homepage and check header is visible', () => {
    cy.visit('/');
    cy.get('header').should('be.visible');
  });
});
