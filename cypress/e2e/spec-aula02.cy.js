
describe('spec Aula02', () => {

    it('Accessing the Automation Exercise home page', ()=>{
        
        cy.visit('https://automationexercise.com/');
        cy.contains('Automation');
        cy.get('h1').contains('Automation')
        cy.get('.features_items').should('exist');
        cy.get('div.features_items').should('be.visible');
    })

    it('Verifying available items to by',()=>{
        
        cy.visit('https://automationexercise.com/');
        cy.get('.features_items').should('exist').should('be.visible');
        cy.get('.features_items').children().first();
        cy.get('.features_items').children().last();
        cy.get('.features_items').children().eq(2);
        cy.get('[data-product-id="2"]').should('exist');
    })


    it('Putting items into cart', () => {
        cy.visit('/');

        // 1. Get the list of products
        cy.get('.features_items .single-products').then(($lst) => {
            const ITEMS_COUNT = Math.min($lst.length, Math.floor(Math.random() * 10) + 1);

            for (let i = 0; i < ITEMS_COUNT; i++) {
                const index = Math.floor(Math.random() * $lst.length);

                // 2. Wrap the specific element to scope the actions
                cy.wrap($lst[index]).within(() => {
                    
                    // 3. Hover the image to trigger the overlay
                    cy.get('img').realHover();

                    // 4. Access the overlay and the button
                    // We use .then() to extract the ID and set up the intercept dynamically
                    cy.get('.product-overlay .add-to-cart')
                        .should('be.visible')
                        .then(($btn) => {
                            const productId = $btn.attr('data-product-id');
                            const alias = `addToCart_${productId}_${i}`;

                            // 5. Intercept the network request
                            cy.intercept('GET', `**/add_to_cart/${productId}`).as(alias);

                            // 6. Click and Wait
                            cy.wrap($btn).click();
                            cy.wait(`@${alias}`).its('response.statusCode').should('eq', 200);
                        });
                });

                // 7. Handle the modal (it usually appears after each 'Add to Cart' click)
                cy.get('#cartModal').should('be.visible');
                cy.get('#cartModal .close-modal').click();
                cy.get('#cartModal').should('not.be.visible');
            }
        });
    });
    

    it('Putting items into cart while mocking the server', () => {
        cy.visit('/');

        // 1. Get the list of products
        cy.get('.features_items .single-products').then(($lst) => {
            const ITEMS_COUNT = Math.min($lst.length, Math.floor(Math.random() * 10) + 1);

            for (let i = 0; i < ITEMS_COUNT; i++) {
                const index = Math.floor(Math.random() * $lst.length);

                // 2. Wrap the specific element to scope the actions
                cy.wrap($lst[index]).within(() => {
                    
                    // 3. Hover the image to trigger the overlay
                    cy.get('img').realHover();

                    // 4. Access the overlay and the button
                    // We use .then() to extract the ID and set up the intercept dynamically
                    cy.get('.product-overlay .add-to-cart')
                        .should('be.visible')
                        .then(($btn) => {
                            const productId = $btn.attr('data-product-id');
                            const alias = `addToCart_${productId}_${i}`;

                            //5. Define the intercept with a callback to inspect the request immediately
                            cy.intercept('GET', `**/add_to_cart/${productId}`, (req) => {
                                // This code runs the moment the request is SENT
                                expect(req.url).to.include(productId);
                                
                                // You can also mock a fast response so the app doesn't hang
                                // and, the request never travels through the entire network.
                                req.reply({ statusCode: 200, body: {} }); 
                                
                            }).as(alias);

                            // 6. Click and Wait
                            cy.wrap($btn).should('be.visible').click();
                            cy.wait(`@${alias}`).its('response.statusCode').should('eq', 200);
                        });
                });

                // 7. Handle the modal (it usually appears after each 'Add to Cart' click)
                cy.get('#cartModal').should('be.visible');
                cy.get('#cartModal .close-modal').click();
                cy.get('#cartModal').should('not.be.visible');
            }
        });
    });
});
