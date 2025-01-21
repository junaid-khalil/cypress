describe("mouseover",()=>{
    it("steps ",()=>{
     cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
    //  cy.get('#dropdown-class-example').trigger('mouseover')
    cy.get('#mousehover').scrollIntoView()
    cy.get('#mousehover').realHover()
 })
})