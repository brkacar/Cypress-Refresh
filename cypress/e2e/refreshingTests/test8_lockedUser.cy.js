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
    })


    it('Login, add 2 items, reset, reload', () => {
        // Login
        cy.get('input[id="user-name"]').type('locked_out_user')
        cy.get('input[id="password"]').type('secret_sauce')
        cy.get('input[id="login-button"]').click()      
        
        // Assert error message
        cy.get('[data-test="error"]').should('be.visible').and('have.text', 'Epic sadface: Sorry, this user has been locked out.')  


    })

})