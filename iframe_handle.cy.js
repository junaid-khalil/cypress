describe('iframes_handling',()=>{
    it('approach',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        const iframe = cy.get('iframe[id="courses-iframe"]')
                        .its('0.contentDocument.body')
                        .should('be.visible')
                        .then(cy.wrap)

                        iframe.find(".btn.btn-theme.btn-sm.btn-min-block").click()
    })

    it.only("plugin-iframe",()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.frameLoaded('iframe[id="courses-iframe"]')
        cy.iframe('iframe[id="courses-iframe"]').find(".btn.btn-theme.btn-sm.btn-min-block").should('be.visible').click()
        
    })
})