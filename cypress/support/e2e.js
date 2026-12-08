beforeEach(() => {
  cy.intercept('https://**/*fundingchoicesmessages*', { statusCode: 204, body: '' });
  cy.intercept('https://**/*googlesyndication*', { statusCode: 204, body: '' });
  cy.intercept('https://**/*doubleclick*', { statusCode: 204, body: '' });
});