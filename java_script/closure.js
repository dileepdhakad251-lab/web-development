/*function createCounter(){
    let count = 0;

    return function(){
        count++;
        console.log(count);
    };
}
let func =  createCounter();
func();
func();
func();
func();



let func2 = createCounter();
func2();
func2();
func2();
func2();
*/
/*
// 1 --->   example and practice questions 
function createBankAcount(initialBalance){
    let balance = initialBalance;
    
    return{
        deposite(value){
            balance += value;
            console.log(`deposited: ${value}, current Balance: ${balance}`)
        },
        widhraw(value){
            balance -= value;
            console.log(`widhraw: ${value}, current Balance: ${balance}`);
        },
        checkBalance(){
            console.log(`current Balance: ${balance}`);
        }, 
    };
} 
let user  = createBankAcount(300);
user.deposite(10000);
user.widhraw(1100);
user.checkBalance();

console.log(user.balance);
*/

/*
// 2 ---->  example and practice question 

function counter(initialvalue){
    let count = initialvalue;
    
    
    return{
        increase(value){
            count += value;
            console.log(`increase: ${value}, current value: ${count}`)
        },
        decrease(value){
            count -= value;
            console.log(`decrease: ${value}, current value : ${count}`);
        },
        reset(){
            console.log(`current value: ${count}`);
        }, 
    };
} 
let user  = counter(100);
user.increase(150);
user.decrease(50);
user.reset();
*/

function VendingMachine() {
    let money = 0;

    let inventory = {
        Turture: { price: 40, stock: 5 },
        coke: { price: 30, stock: 3 }
    };
    return{
        insertCoin(coin){
            insertedValue += coin;
            console.log(`inserted Value: ${insertedValue}`);
        },
        buyItem(item){
            let itemExist = inventory[item];

            if(itemExist){
                if(itemExist.price <= insertedValue){
                    console.log("pehle or paise daal : ");
                }
                else if(itemExist.stock<=0);{
                console.log(" sab lut gya  ");
                }
                else{
                    insertedValue -= itemExist.price;
                    itemExist.stock -= 1;
                    console.log("mil gya bhai tera item ....");
                }

            }
        },
    };
}
let user = VendingMachine();
user.insertCoin(20);
user.buyItem("Turture")