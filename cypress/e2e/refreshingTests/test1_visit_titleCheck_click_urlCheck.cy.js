/// <reference types="cypress" />

describe('Check title, click, and check URL', function() {
  it('Visits the Kitchen Sink', function() {
    cy.visit('https://example.cypress.io')
    cy.title().should('eq', 'Cypress.io: Kitchen Sink')
    cy.contains('type').click()
    cy.url().should('include', '/commands/actions')
    })


})