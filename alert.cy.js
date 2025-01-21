describe("alert",()=>{
//javascript alert:have button and press ok
    //we can also use .only to run block of code
    it('Javascript alert',()=>{
        cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
        cy.get("button[onclick='jsAlert()']").click()

        cy.on('window:alert',(t)=>{
            expect(t).to.contains("I am a JS Alert")
        })

        // crypress will automatical handle alert
        cy.get("#result").should('have.text',"You successfully clicked an alert")
    })


//javascript confirm alert:have button ok and cancel

    it('Javascript confirm alert - ok',()=>{
        cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
        cy.get("button[onclick='jsConfirm()']").click()

        cy.on('window:confirm',(t)=>{
            expect(t).to.contains("I am a JS Confirm")
        })

        // crypress will automatical handle alert
        cy.get("#result").should('have.text',"You clicked: Ok")
    })

    it('Javascript confirm alert - cancel',()=>{
        cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
        cy.get("button[onclick='jsConfirm()']").click()

        cy.on('window:confirm',(t)=>{
            expect(t).to.contains("I am a JS Confirm")
        })

        cy.on("window:confirm",()=> false); //cancel alert

        // crypress will automatical handle alert
        cy.get("#result").should('have.text',"You clicked: Cancel")
    })


 //javascript confirm alert:by putting some text and cancel 

    it('Javascript prompt - cancel',()=>{
        cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
        cy.window().then((win)=>{
            cy.stub(win,'prompt').returns("hellllooooo")
        })

        cy.get("button[onclick='jsPrompt()']").click()

        cy.get("#result").should('have.text','You entered: hellllooooo')

    })


//authicated Alert


    it.only('authicated Alert',()=>{

        //approach # 1
        cy.visit("https://the-internet.herokuapp.com/basic_auth",{auth:{username:'admin',password:'admin'}});
       
        cy.get("div[class='example'] p").should('have.contain','Congratulations');

    })



})


