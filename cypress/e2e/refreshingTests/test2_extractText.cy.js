/// <reference types="cypress" />

describe('Extract test', () => {
    it('extracts text from an element', () => {
        cy.visit('https://saucedemo.com')
        cy.get('.login_logo').then((logoElement) => {
            const logoText = logoElement.text()
            cy.log(logoText)
            expect(logoText).to.equal('Swag Labs')
        })

        cy.get('.login_logo').should('have.text', 'Swag Labs') 
        


    })
})
