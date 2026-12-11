beforeEach(() => {
  cy.intercept(/fundingchoicesmessages/, { statusCode: 204, body: '' });
  cy.intercept(/googlesyndication/, { statusCode: 204, body: '' });
  cy.intercept(/doubleclick/, { statusCode: 204, body: '' });
});