import Footer from "../components/Footer"
import { ExpCategories } from "../data/categories"
import ProgressBar from "../components/ProgressBar"
import { useState, useEffect } from "react"
import { getDaysUntilSalary } from '../utils/getDayUntilSalary.js';






export default function BudgetPage(){
    
  const today = new Date().toLocaleDateString("ru-RU",{day: 'numeric', month: 'long', year: 'numeric'})
  const [balance, setBalance] = useState(Number(JSON.parse(localStorage.getItem('balance')))?? 0)
  const monthBudget = Number(balance / getDaysUntilSalary(localStorage.getItem('salaryDate'))).toFixed(0)
  
  
    return <>
 <div className="p-5 pb-[88px]">
      <div className="header flex flex-col gap-1 mb-5">
        <p>{today}</p>
        <h1 className="text-2xl font-bold">Бюджет</h1>
      </div>

    <div className="rounded-3xl bg-white p-6  w-full h-max">
            <p className="text-slate-500 text-lg">Баланс </p>
            <h1 className=' mb-3 text-5xl font-bold'>{balance} ₽</h1>
           <p className=' mb-3 w-max font-bold text-slate-500 rounded-xl'>
            на {getDaysUntilSalary(localStorage.getItem('salaryDate'))} дней </p> 
    </div>

      <div className="text-black font-bold mb-3 text-xl">Лимиты по категориям</div>

      <div className="flex flex-col gap-3">
        {ExpCategories.map((c)=> (
          <div key={c.id} className="p-3 rounded-2xl bg-white"> 
            <ProgressBar categoryId={c.id} value={localStorage.getItem(`${c.id}Value`)}/>
          </div>
        ))}
      </div>
 </div>





    <Footer/>
    </>
}