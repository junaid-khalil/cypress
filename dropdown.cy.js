describe("dropdown",()=>{
    it.skip("drop",()=>{
        cy.visit("http://wikipedia.org/")
        cy.get("#searchInput").type("cypress")
         cy.get(".suggestion-title").contains("Cypress Hill").click()
      
    })

    it("dynmicdrop",()=>{
        cy.visit("https://www.google.com/")
        cy.get("#APjFqb").type("cypress")
        cy.wait(3000)

        // we use jquerry
        cy.get("div.wM6W7d>span").each(($el,index,$list)=>{
            if($el.text()=='cypress oil'){
                cy.wrap($el).click()
            }
        })
        
      
    })
})