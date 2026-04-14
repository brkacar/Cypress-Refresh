/// <reference types="cypress" />

describe('Interacting with web elements', () => {

    beforeEach(() => {
        cy.visit('https://example.cypress.io/commands/actions')
    })

    it('get element and type', () => {
        cy.get('#email1').type('test@example.com')
        cy.get('#email1').should('have.value', 'test@example.com')

    })

    it('contains and click', () => {
        cy.contains('Click to toggle popover').click()
        cy.contains('This popover shows up on click').should('be.visible')

    })

    it('find last element and click', () => {
        cy.get('.action-labels').find('span').first().click()  // Click the first span element
        cy.get('div[role="tooltip"]').should('have.text', 'clicked')

        cy.get('.action-labels').find('span').last().click()  // Click the last span element
        cy.get('div[role="tooltip"]').eq(1).should('have.text', 'clicked')

        cy.get('.action-labels').find('span').eq(2).click()  // Click the third span element
        cy.get('div[role="tooltip"]').eq(2).should('have.text', 'clicked')

    })

    it('check and uncheck checkbox and radio button', () => {

        //radio button
        cy.get('#optionsRadios1').check().should('be.checked')

        //checkbox
        cy.get('[value="checkbox1"]').first().check().should('be.checked')
        cy.get('[value="checkbox1"]').first().uncheck().should('not.be.checked')

    })

    it('select from dropdown', () => {
        cy.get('.action-select').select('apples').should('have.value', 'fr-apples')
        cy.get('.action-select').select('oranges').should('have.value', 'fr-oranges')
        cy.get('.action-select').select('bananas').should('have.value', 'fr-bananas')

    })



})
