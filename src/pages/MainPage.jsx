import { useState } from 'react'
import ProgressBar from '../components/ProgressBar.jsx'
import OperationCard from '../components/OpeationCard.jsx'
import { CATEGORIES, getCategory } from "../data/categories";
import Footer from '../components/Footer.jsx';
import { getDaysUntilSalary } from '../utils/getDayUntilSalary.js';


export default function MainPage() {

  const todayDate = new Date()
  const today = new Date().toLocaleDateString("ru-RU",{day: 'numeric', month: 'long', year: 'numeric'})
  const [balance, setBalance] = useState(Number(JSON.parse(localStorage.getItem('balance')))?? 0)
  const monthBudget = Number(balance / getDaysUntilSalary(20)).toFixed(0)

  const [incomes, setIncomes] = useState(Number(JSON.parse(localStorage.getItem('incomes'))) ?? 0)
  const [expenses, setExpenses] = useState(Number(JSON.parse(localStorage.getItem('expenses'))) ?? 0)


  localStorage.setItem('incomes', incomes)
  localStorage.setItem('expenses', expenses)


    return <>
    <div className="p-5 pb-[90px]">
      <div className="header flex flex-col gap-1 mb-5">
        <p>{today}</p>
        <h1 className="text-2xl font-bold">Привет, {localStorage.getItem('name') ?? 'Студент'}</h1>
      </div>
      <div className="rounded-3xl bg-[#1E1B4B] p-6 w-full h-max">
        <p className="text-gray-300 text-lg">Баланс </p>
        <h1 className='text-white mb-3 text-5xl font-bold'>{balance} ₽</h1>
       <p className='text-white bg-[#3E3B64] mb-3 w-max  py-2 px-4 rounded-xl'>
            ≈ {monthBudget} ₽ в день · {getDaysUntilSalary(localStorage.getItem('salaryDate'))} дней </p> 
        <div className="flex gap-2 w-full">
            <div className="bg-[#3E3B64] p-2 w-full rounded-2xl">
                <p className="text-gray-300 text-md">Доходы</p>
                <p className="text-green-400 text-2xl font-bold">+ {incomes} ₽</p>
            </div>
            <div className="bg-[#3E3B64] p-2 w-full rounded-2xl">
                <p className="text-gray-300 text-md">Расходы</p>
                <p className="text-red-400 text-2xl font-bold">- {expenses} ₽</p>
            </div>

        </div>
      </div>
      <section className="category_consumption flex flex-col gap 2 mt-5">
      <p className='text-xl font-semibold mb-2'>Расходы по категориям</p>

        <div className="rounded-2xl bg-white flex flex-col gap-4 p-4 w-full h-max">
           {/*<ProgressBar categoryId='food'   />
            <ProgressBar categoryId='shop'  />
            <ProgressBar categoryId='fun'  />*/}

            {CATEGORIES.slice(0,3).map((c)=> (
                      <div key={c.id} className=" rounded-2xl bg-white"> 
                        <ProgressBar categoryId={c.id} value={localStorage.getItem(`${c.id}Value`)}/>
                      </div>
                    ))}
        </div>
      </section>
      <section className="last_operations  flex flex-col gap-2">
        <p className='text-xl font-semibold mb-2'>Последние операции</p>
        
        <div className="rounded-2xl bg-white flex flex-col gap-4 p-4 w-full h-max">
          <OperationCard OperationNum="0" />
          <OperationCard OperationNum="1" />
          <OperationCard OperationNum="2" />
        </div>
      </section>

    </div>
    <div className="">
    <Footer/>

    </div>

    </>
}