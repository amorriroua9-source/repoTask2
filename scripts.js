let Table_expense = [
  {
    description: "Pain" ,
    amount: 1.000 ,
    categorie:"Food",
    date:"2025-12-01"  },
  {
    description:"Taxi",
    amount : 7.000, 
    categorie:"Transport" ,
    date:"2025-12-03"},
    {
    description:"Café",
    amount : 4.000,
    categorie:"Food",
    date:"2025-12-04"},
  {
    description: "Facture STEG",
    amount: 135.500 ,
    categorie:"Bills" ,
    date: "2025-12-05" },
  {
    description:  "T-shirt" ,
    amount : 35.000,
    categorie: "Shopping" ,
    date: "2025-12-07" },
  {
    description:"Don association",
    amount : 10.000,
    categorie: "Other",
    date:"2025-12-08" },
  {
    description: "Recharge Ligne Téléphone",
    amount: 5.000,
    categorie:"Other" ,
    date:"2025-12-08"},
];


let expenseForm = document.querySelector("#expenseForm")

let descriptioninput = document.querySelector('#description')
let amountinput = document.querySelector('#amount')
let categoryinput = document.querySelector('#category')
let dateinput = document.querySelector('#date')

let expenseList = document.querySelector("#expenseList")
let expenseTable = document.querySelector('.expenseTable')
let totalExpenseEl = document.querySelector('#totalExpenses')
let countExpenseEl = document.querySelector('#countExpenses')

expenseForm.addEventListener('submit',function(element)
{
      element.preventDefault()
    let newExpense = {
        description : descriptioninput.value ,
        amount : amountinput.value,
        category : categoryinput.value ,
        date : dateinput.value,
    }
    Table_expense.push(newExpense)
    expenseForm.reset()
    affichierListeExpense(Table_expense)

})

function affichierListeExpense (list) {
  
  expenseTable.innerHTML= ' '

  list.forEach(tracker => {

  let tableRow = document.createElement('tr')


  let descriptionData = document.createElement('td')
  let amountData = document.createElement('td')
  let categorieData = document.createElement('td')
  let dateData = document.createElement('td')

    descriptionData.textContent = tracker.description
    amountData.textContent = tracker.amount
    categorieData.textContent = tracker.categorie
    dateData.textContent = tracker.date

    tableRow.appendChild(descriptionData)
    tableRow.appendChild(amountData)
    tableRow.appendChild(categorieData)
    tableRow.appendChild(dateData)

     expenseTable.appendChild(tableRow)
  });

 
}

affichierListeExpense(Table_expense)


function filterAll(list) {
  
    return list
}

function filterFood(list) {
    let filteredList = list.filter((tracker) => {
        return tracker.categorie == "Food"
    })
    return filteredList
}

function filterTransport(list) {
    let filteredList = list.filter((tracker) => {
        return tracker.categorie == "Transport"
    })
    return filteredList
}

function filterBills(list) {
    let filteredList = list.filter((tracker) => {
        return tracker.categorie == "Bills"
    })
    return filteredList
}
function filterShopping(list) {
    let filteredList = list.filter((tracker) => {
        return tracker.categorie == "Shopping"
    })
    return filteredList
}
function filterOther(list) {
    let filteredList = list.filter((tracker) => {
        return tracker.categorie == "Other"
    })
    return filteredList
}
document.querySelector('#filterAll').addEventListener('click', () => {
    affichierListeExpense(filterAll(Table_expense))
})

document.querySelector('#filterFood').addEventListener('click', () => {
    affichierListeExpense(filterFood(Table_expense))
})

document.querySelector('#filterTransport').addEventListener('click', () => {
    affichierListeExpense(filterTransport(Table_expense))
})

document.querySelector('#filterBills').addEventListener('click', () => {
    affichierListeExpense(filterBills(Table_expense))
})

document.querySelector('#filterShopping').addEventListener('click', () => {
    affichierListeExpense(filterShopping(Table_expense))
})

document.querySelector('#filterOther').addEventListener('click', () => {
    affichierListeExpense(filterOther(Table_expense))
})


