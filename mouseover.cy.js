describe("mouseover",()=>{
    it("steps ",()=>{
     cy.visit("https://www.opencart.com/");
    //  cy.get('#dropdown-class-example').trigger('mouseover')
    cy.get('a[href="#"]').trigger('mouseover').click()
    })

    it("right-click ",()=>{
        cy.visit("https://swisnl.github.io/jQuery-contextMenu/demo.html");
       //  we can also perform this by rightclick()
       cy.get('span[class="context-menu-one btn btn-neutral"]').invoke('contextmenu')
    })

    it("drag and drop ",()=>{
        cy.visit("http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html#google_vignette")
        cy.wait(3000)
        // cy.get('#box3').drag('#box103',{force:true})
        cy.get('#box7').drag('#box107',{force:true})
    
    })  

    it.only("scroll",()=>{
        cy.visit("https://docs.cypress.io/app/tooling/visual-testing")
        cy.wait(3000)
        cy.get('#Wopeeio',{force:true}).scrollIntoView({duration:2000})
        cy.get('#Wopeeio').should('be.visible')
        
        cy.get('a[href="/api/cypress-api/screenshot-api"]').scrollIntoView({duration:2000})
        cy.get('a[href="/api/cypress-api/screenshot-api"]').should('be.visible')
     })  
 })