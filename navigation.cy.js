describe('Test',()=>{
    
    
    it('NavigationTest',()=>{
        cy.visit('https://www.selenium.dev/')

        cy.get('a[class="nav-link"]').click()
    })
/// go() and Reload()  used for navigating between browser (forward and backward )
})