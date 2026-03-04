const API="YOUR_WEB_APP_URLhttps://script.google.com/macros/s/AKfycbxFM4wE_a2Hzp8xipfLVzS1TOBYCr6RXqR4RdMhA_AdDha9O0hrr4k2E5CKuXpWoUnx/exec"

let totalIncome=0
let totalExpense=0

function addData(){

let date=document.getElementById("date").value
let desc=document.getElementById("desc").value
let income=document.getElementById("income").value
let expense=document.getElementById("expense").value

fetch(API,{
method:"POST",
body:JSON.stringify({
date:date,
desc:desc,
income:income,
expense:expense
})
})

addRow(date,desc,income,expense)

}

function addRow(date,desc,income,expense){

let table=document.querySelector("#table tbody")

let row=table.insertRow()

row.innerHTML=`
<td>${date}</td>
<td>${desc}</td>
<td>${income}</td>
<td>${expense}</td>
<td><button class="delete" onclick="deleteRow(this)">Delete</button></td>
`

totalIncome+=Number(income||0)
totalExpense+=Number(expense||0)

updateTotals()

}

function deleteRow(btn){

let row=btn.parentElement.parentElement
row.remove()

}

function updateTotals(){

document.getElementById("totalIncome").innerText=totalIncome
document.getElementById("totalExpense").innerText=totalExpense
document.getElementById("balance").innerText=totalIncome-totalExpense

}