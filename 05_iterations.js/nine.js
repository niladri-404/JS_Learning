const myNum = [1,2,3]

// const myTotal = myNum.reduce(function(acc, currval){
//     console.log(`acc: ${acc} and currval ${currval}`);
//     return acc + currval
// },0)

const myTotal = myNum.reduce((acc,currval)=> acc + currval,0)

console.log(myTotal);

const shoppingList = [
    {
        itemName : "Java course",
        price : 999
    },
    {
        itemName : "Python course",
        price : 699
    },
    {
        itemName : "data science course",
        price : 5999
    },
    {
        itemName : "fullstack dev course",
        price : 8999
    }
]

const priceToPay = totalCart = shoppingList.reduce((acc,item)=> acc + item.price,0)
console.log(priceToPay);


