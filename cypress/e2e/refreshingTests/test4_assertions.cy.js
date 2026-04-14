/// <reference types="cypress" />

describe('Assertions in Cypress', () => {

    beforeEach(() => {
        cy.visit('https://saucedemo.com')
    })

    it('get auto await, timeout and retry', () => {
        cy.get('#xyz', { timeout: 1000 }).click()  // This will fail as the element does not exist, but Cypress will retry for a default timeout of 4 seconds

    })

    it('assert with should and expect', () => {

        cy.get('input[id="login-button"]').then((loginButton) => {
            expect(loginButton).to.be.visible
            expect(loginButton).to.have.class('submit-button btn_action')
        })

        cy.get('input[id="login-button"]').should('be.visible').and('have.class', 'submit-button btn_action')  // Using should for assertions
    })




})
