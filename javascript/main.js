//Real world eg.. employee management System

let employee={
    id:101,
    name:"Asif Shaikh",
    age:22,
    designation:"Software developer",
    department:"IT",
    salary:50000,
    address:{
        city:"Pune",
        state:"Maharashtra",
        country:"India"
    },

    skills:["Javascipt","Java","Html","Css"],

    getDetails:function(){
        console.log("Employee Id: ",this.id);
        console.log("Name: ",this.name);
        console.log("Designation ",this.designation);
        console.log("Salary: ",this.salary);
    }
}

console.log(employee.name)
console.log(employee.address.city)

console.log(employee.skills)
console.log(employee.skills[0])


employee.getDetails()


console.log(employee.salary)
//update 
employee.salary=75000
console.log("Updated Salary : ",employee.salary)

//add a new property
employee.experience = 3;

console.log(employee.experience)


//delete a property
console.log(employee.age)
delete employee.age
console.log(employee.age ? employee.age : "Age variable not found")

//access via [] brackets 

console.log(employee["salary"])


//add a new skill
console.log(employee.skills)
employee.skills.push("NodeJs")
console.log(employee.skills)


employee.skills.pop()
console.log(employee.skills)


//add at begining
employee.skills.unshift("Rust")
console.log(employee.skills)


//remove from begining
employee.skills.shift()
console.log(employee.skills)


//check is property Exists
console.log(employee.skills.includes("Css"))


let products = [
    {
        id:101,
        name:"Laptop",
        price:65000,
        category:"Electronics",
        stock:15
    },    
    {
        id:102,
        name:"Mobile",
        price:25000,
        category:"Electronics",
        stock:30
    },    
    {
        id:103,
        name:"Keyboard",
        price:1500,
        category:"Accessories",
        stock:150
    },    
    {
        id:104,
        name:"Mouse",
        price:800,
        category:"Accessories",
        stock:0
    },    
  
]


function displayProd(){
    for(let i=0;i<products.length;i++){
    console.log("Product Id",products[i].id);
    console.log("Product Name",products[i].name);
    console.log("Product price",products[i].price);
    console.log("Product category",products[i].category);
    console.log("Product in Stock",products[i].stock);
    console.log("---------------------")
}
}




function searchById(pid){

    for(let i=0;i<products.length;i++){
        if(products[i].id==pid){
            return products[i];
        }

    }

    return "Not found";
}


console.log(searchById(108))

function getProductByCategoryName(category){
    let result = [];
    
    for(let i=0;i<products.length;i++){
        if(products[i].category.toLowerCase()==category.toLowerCase()){
            result.push(products[i]);
        }

    }
    return result;
}


console.log(getProductByCategoryName("electronics"));


function getProductsByPrice(min,max){
    let result=[];

    for(let i=0;i<products.length;i++){
       if(products[i].price >= min 
            && products[i].price <= max 
       ){
        result.push(products[i])
       }

    }

return result;

}


console.log(getProductsByPrice(800,2500))




function updateProduct(pid,newPrice){
    for(let i=0;i<products.length;i++){
        if(products[i].id==pid){

            products[i].price = newPrice;
            console.log("price updated")
            return;
        }

    }

    console.log("Not found")
}


updateProduct(102,35000)
console.log(searchById(102))


function deleteProduct(pid){
    for(let i=0;i<products.length;i++){
        if(products[i].id==pid){
            products.splice(i,1);
            console.log("product deleted")
            return;
        }

    }
    console.log("Not found")
}

deleteProduct(104)
console.log(searchById(104))
displayProd()




function calculateInventory(){
    let total = 0;

    for(let i=0;i<products.length;i++){
        total+=products[i].price*products[i].stock;
    }

    return total;


}


console.log(calculateInventory())


function displayMostValuableProd(){
    let expensiveProd = products[0];

    for(let i=0;i<products.length;i++){
        if(products[i].price > expensiveProd.price){
            expensiveProd = products[i];
        }

    }

    return expensiveProd;
}


console.log(displayMostValuableProd())
// displayProd()
updateProduct(103,90000)
console.log(displayMostValuableProd())





let student ={
    name:"Rahul",
    rno:1,
    age:15,
    marks:85
}


let {name,rno:rollNumber,age,marks} = student;

console.log(name)
console.log(rollNumber)



let arr=[1,2,3,4,5]

let [first,,third,,fifth] = arr;

console.log(third)




//callback functions

function greet(name,callback){
    console.log("Hello ",name)

    callback()
}


function welcome(){
    console.log("This is callback function")
}


greet("Asif",welcome)




function registerEmployee(name,callBack){
    console.log("Registering employee....")
    
    
    console.log("Employee registered ",name);

    callBack(name)

}


function sendMail(name){
    console.log("Welcome email sent to ",name)
}


registerEmployee("Asif",sendMail)




function calculateSal(basicSal,bonus,callBack){
    let total = basicSal+bonus;

    callBack(total)
}


// function displaySal(total){
//     console.log("Total salary : ",total);
// }


calculateSal(50000,10000,(total) =>{
    console.log("Total salary : ",total);
})
