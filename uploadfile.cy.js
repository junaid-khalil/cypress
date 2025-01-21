describe("uploadfile",()=>{
   it("steps to upload file",()=>{
    cy.visit("https://testautomationpractice.blogspot.com/");
    cy.get("#singleFileInput").scrollIntoView()
    cy.get("#singleFileInput").selectFile('C:\\Users\\kkt\\Desktop\\min.jpeg')
    cy.get("#multipleFilesInput").selectFile(['C:\\Users\\kkt\\Desktop\\min.jpeg'],['C:\\Users\\kkt\\Desktop\\min1.jpeg'],{force:true })
    })
})