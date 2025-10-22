{
    class Employee {
        
        constructor(name="Default-Employee") {
            this.name = name;
        }
        
        work() {
            console.log(`${this.name} : I can Work 8 hours`);
        }
        static leave()
        {
            console.log("Eligible leaves are 2 days per month");
        }
    }

    class Developer extends Employee {
        constructor(name)
        {
            super();  // must put this when use extends
            this.name=name;
        }

        createApp()
        {
            console.log(`${this.name} : I can create application`);
            
        }
        work()  // override the parent method
        {
            console.log("Developer : I work for 10 hours");
        }
    }

    class Admin extends Employee
    {
        // here no constructor is present
        // so default constructor is called
        issueCheck()
        {
            console.log(`${this.name} : I can handle the all issue checks`);    // no constructor but i can access  
        }
    }



    //object creation
    const emp1 = new Employee("Durai");
    emp1.work();
    emp1.name="Murugan";
    emp1.work();

    const dev1= new Developer("Boobathi");
    dev1.createApp();
    dev1.work();
    Employee.leave();
    Developer.leave();


    const adm1=new Admin("vaseem");
    adm1.issueCheck();
}