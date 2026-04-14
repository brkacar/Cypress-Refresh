/// <reference types="cypress" />

describe('Screenshots and Video in Cypress', () => {

    beforeEach(() => {
        cy.visit('https://saucedemo.com')
    })

    it('takes a screenshot', () => {
        cy.screenshot('login-page')
        cy.get('input[id="login-button"]').screenshot('login-button').click()
        cy.screenshot('after-login-click')
    })

    it('records video', () => {
        // Video recording is enabled by default in Cypress
        // No additional code needed, just add Video: true in cypress.config.js
    })

})
