describe("Tab_handle",()=>{
    it("approcah_1",()=>{
        cy.visit("https://the-internet.herokuapp.com/windows")
        cy.get('a[href="/windows/new"]').invoke('removeAttr','target').click()

        cy.url().should('include','https://the-internet.herokuapp.com/windows')

        cy.go('back')//back to parent tab
    })

    it.only("approcah_2",()=>{ //limitation if domain name same then this approcah works 
        cy.visit("https://the-internet.herokuapp.com/windows")
        cy.get('a[href="/windows/new"]').then((e)=>{
            let url = e.prop('href');
            cy.visit(url);
        })

        cy.url().should('include','https://the-internet.herokuapp.com/windows')
        cy.wait(5000)
        cy.go('back')//back to parent tab
    })
})