
describe('template spec', () => {

/*
    const login = () =>{
        cy.visit('/');
        cy.get('a[href="/login"]')
            .should('exist')
            .click();
    }

    it('3 - User locate and click login option', login)
*/
    it('User try to login with an invalid account', ()=>{
        
        cy.visit('/');
        cy.get('a[href="/login"]')
            .should('exist')
            .click();

        const invalidUserName = 'xUser@Namex';
        const invalidPassword = 'x124@5678X';
        
        cy.get('form[action="/login"]')
            .should('exist')
            .within(() => {
                cy.get('[data-qa="login-email"]').type(invalidUserName);
                cy.get('[data-qa="login-password"]').type(invalidPassword);
                cy.get('[data-qa="login-button"]').click();
        });

        cy.contains('Your email or password is incorrect!');
    })
});