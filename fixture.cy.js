describe('test',()=>{

    //direct acess
    // it('fiture demo',()=>{

    //     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        
    //     cy.fixture('login').then((data)=>{

    //         cy.get('input[name="username"]').type(data.username)
    //         cy.get('input[name="password"]').type(data.password)
    //         cy.get('button[type="submit"]').click()
    //         cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').should('have.text',data.expected)
    //     })

    // })

    //Access through hooks for multiple it blocks
    let userdata;
    before(()=>{
        cy.fixture('login').then((data)=>{
            userdata=data
        })
    })
    it('fiture demo',()=>{

        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        
       

            cy.get('input[name="username"]').type(userdata.username)
            cy.get('input[name="password"]').type(userdata.password)
            cy.get('button[type="submit"]').click()
            cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').should('have.text',userdata.expected)
    })

})