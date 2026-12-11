import './commands';

Cypress.on('uncaught:exception', () => false);

beforeEach(() => {
  cy.intercept(/fundingchoicesmessages/, { statusCode: 204, body: '' });
});