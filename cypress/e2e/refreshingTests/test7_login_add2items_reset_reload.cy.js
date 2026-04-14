/// <reference types="cypress" />

/*
Navigate to https://www.saucedemo.com/
Login
Add first two item to the cart
Assert that cart icon is 2
Click on the Reset App
Check that icon number dissapeared
Sort the items from low to high
Reload the page
Check again the icon number
*/

describe('Login, add 2 items, reset, reload', () => {

    beforeEach(() => {
        cy.visit('https://saucedemo.com')

        // Login
        cy.get('input[id="user-name"]').type('standard_user')
        cy.get('input[id="password"]').type('secret_sauce')
        cy.get('input[id="login-button"]').click()  
    })


    it('Login, add 2 items, reset, reload', () => {
        

        // Add first two items to the cart
        cy.get('.inventory_item').eq(0).contains('Add to cart').click()
        cy.get('.inventory_item').eq(1).contains('Add to cart').click()

        // Assert that cart icon is 2
        cy.get('.shopping_cart_badge').should('have.text', '2')

        // Click on the Reset App
        cy.get('#react-burger-menu-btn').click({force: true})  // Open the sidebar menu
        cy.get('#reset_sidebar_link').click({force: true} )  // Click the Reset App link
        // Check that icon number disappeared
        cy.get('.shopping_cart_badge').should('not.exist')
        // Sort the items from low to high
        cy.get('.product_sort_container').select('Price (low to high)')
        // Reload the page
        cy.reload()
        // Check again the icon number
        cy.get('.shopping_cart_badge').should('not.exist')
    })

})