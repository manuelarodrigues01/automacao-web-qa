export default {
  acessarPaginaProdutos() {
    cy.visit('https://automationexercise.com/products');
  },

  pesquisarProduto(nome) {
    cy.get('#search_product').clear().type(nome);
    cy.get('#submit_search').click();
  },

  adicionarPrimeiroProdutoAoCarrinho() {
    cy.get('a.add-to-cart').filter(':visible').first().click({ force: true });
  },

  continuarComprando() {
    cy.get('body').then(($body) => {
      if ($body.find('.close-modal:visible').length) {
        cy.wrap($body).find('.close-modal:visible').first().click({ force: true });
      }
    });
  },

  irParaCarrinho() {
    cy.visit('https://automationexercise.com/view_cart');
  },

  validarProdutoNoCarrinho() {
    cy.url().should('include', '/view_cart');
    cy.get('#cart_info_table, .cart_info').should('be.visible');
  }
};