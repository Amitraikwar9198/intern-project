class Employee {
    constructor(id,name){
        this.id=id;
        this.nam=name;
    }
    work(){
        console.log(this.name);
    }
    showDetails(){
        console.log("ID: "+this.id);
        console.log("Name: "+this.name);
    }
}






class Developer extends Employee{
    constructor(id,name,language){
        super(id,name);
        this.language=language;
    }
    work(){
        console.log(this.name);
    }
    writeCode(){
        console.log(this.name+" writes code in "+this.language);
    }
}





class FrontendDeveloper extends Developer{
    constructor(id,name,language,framework){
        super(id,name,language);
        this.framework=framework;
    }
    work(){
        console.log(this.name);
    }
    buildUI(){
        console.log(this.name +" builds UI using " + this.framework);
    }
}





class Manager extends Employee{
    constructor(id,name,teamSize){
        super(id,name);
        this.teamSize=teamSize;
    }
    work(){
        console.log(this.name+" is managing the team.");
    }
    conductMeeting(){
        console.log(this.name+" conducts meetings for "+this.teamSize + " members.");
    }
}

const employee=new Employee(101,"A");
const frontendDev=new FrontendDeveloper(102, "B", "JavaScript", "React");
const manager=new Manager(103, "C", 10);

employee.work();
employee.showDetails();
frontendDev.work();
frontendDev.writeCode();
frontendDev.buildUI();
manager.work();
manager.conductMeeting();