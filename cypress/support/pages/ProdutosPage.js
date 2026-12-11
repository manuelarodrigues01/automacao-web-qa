adicionarPrimeiroProdutoAoCarrinho() {
  cy.get('.productinfo .add-to-cart', { timeout: 10000 }).first().click({ force: true });
}

continuarComprando() {
  cy.get('body').then(($body) => {
    if ($body.find('.btn-success.close-modal').length) {
      cy.wrap($body).find('.btn-success.close-modal').first().click({ force: true });
    }
  });
}

irParaCarrinho() {
  cy.visit('https://automationexercise.com/view_cart');
}

validarProdutoNoCarrinho() {
  cy.url().should('include', '/view_cart');
  cy.get('#cart_info_table, .cart_info, .cart_description h4', { timeout: 15000 }).should('be.visible');
}