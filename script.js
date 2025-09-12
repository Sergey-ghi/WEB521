
const numbers= [1,2,3,4,5,6]
function masMultiplai(numbers){
    const result =numbers.map(number=> number *2)
    return result
}
const res = masMultiplai(numbers)
console.log (res)

//задание 2
let fruits = ['apple', 'banana', 'kiwi', 'grapefruit']
function fruit (){
    const result = fruits.filter(fruit => fruit.length > 5)
    return result
}
let fruitResult = fruit(fruits)
console.log(fruitResult)

// Задание 3
let mass = [1, 2, 3, 4]

function summ(){
    let result = mass.reduce((sum,curent)=> sum + curent)
    return result
}
let resu = summ(mass)
console.log(resu)

//Задание 4
let students =[{name: 'Alice', age: 21}, {name: 'Bob', age: 22}]

function studentsName(){
    let result = students.forEach(name => {console.log(name.name)
        
    });
    return result
}
let ress = studentsName(students)


//задание 5 
const books= [{title: '1984', author: 'George Orwell'}, {title: 'To Kill a Mockingbird', author: 'Harper Lee'}]
let prmt = prompt ('Введите автора  или название книги')
function serch(){
    return books.find(book => book.title === prmt || book.author === prmt); 
}
console.log(serch())
//Задание 6
const numb =[1, 3, 5, 7, ]
function checkNumb(){
    return numb.some(num => (num % 2 ) == 0)
}
console.log(checkNumb())

//Задание 7
const massNumb =[1, 2, 3, 4]
function positiveNumbers(){
    return massNumb.every(num => num > 0)
}
console.log(positiveNumbers())

//Задание 8 
let saleMonth = [{date: '2023-10-01', item: 'apple', amount: 100}, {date: '2023-10-02', item: 'banana', amount: 150}]

function saleSumm(sales) {
  // Получаем уникальные товары
  const uniqueItems = [...new Set(sales.map(sale => sale.item))];

  // Для каждого товара считаем сумму
  const totalSale = uniqueItems.map(item => {
    const sum = sales.reduce((acc, sale) => {
      if (sale.item === item) {
        return acc + sale.amount;
      }
      return acc;
    }, 0);
    return { item: item, TotalAmount: sum };
});

  return totalSale;
}

console.log(saleSumm(saleMonth));

//Задание 9

const users=[{name: 'Alice', age: 28, isSubscribed: true}, {name: 'Bob', age: 35, isSubscribed: false}]

function subscription(){
   return users.filter(user=> user.age < 30 && user.isSubscribed === true)
}
console.log(subscription(users))

//Задание 10
const tasks= [{task: 'Write report', status: 'completed', priority: 'high'}, {task: 'Send email', status: 'pending', priority: 'low'}, ]

function highTask(){
    let result = []
    tasks.forEach(task=>{ if (task.status === 'pending' && task.priority === 'high'){result.push(tasks)}})
        return result
}
console.log(highTask(tasks))