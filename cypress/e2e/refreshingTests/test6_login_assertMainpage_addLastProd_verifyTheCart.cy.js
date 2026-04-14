/// <reference types="cypress" />

describe('Assertions in Cypress', () => {

    beforeEach(() => {
        cy.visit('https://saucedemo.com')
        // Login
        cy.get('input[id="user-name"]').type('standard_user')
        cy.get('input[id="password"]').type('secret_sauce')
        cy.get('input[id="login-button"]').click()

        // Assert main page
        cy.url().should('include', 'inventory.html')
        cy.get('.title').should('have.text', 'Products') 
    })

    it('Login, assert main page, add last product, verify the cart', () => {
  

        // Add last product to cart
        cy.get('.inventory_item').last().contains('Add to cart').click()

        // verify remove button appears
        cy.get('.inventory_item').last().contains('Remove').should('be.visible')

        // click the cart
        cy.get('.shopping_cart_link').click()

        // verify the product is in the cart
        cy.get('#item_3_title_link').should('have.text', 'Test.allTheThings() T-Shirt (Red)')
    })
})