describe('It describe cypress testing',()=>{
    it('shoul test individual case',()=>{
      cy.visit('https://testautomationpractice.blogspot.com/');
      cy.get('#name').type('Hasan')
      cy.get('#email').type('hk7763167@gmail.com')
      cy.get('#phone').type('hk7763167@gmail.com')
      cy.get('#textarea').type('I9/3 islamabad')
      cy.get('#male').click()
      cy.get('#monday').click()
      cy.get('#country').select('Canada')
      cy.get("#singleFileInput").selectFile('C:\\Users\\kkt\\Desktop\\min.jpeg')
      cy.get("#multipleFilesInput").selectFile(['C:\\Users\\kkt\\Desktop\\min.jpeg'],['C:\\Users\\kkt\\Desktop\\min1.jpeg'],{force:true })
    })
  })