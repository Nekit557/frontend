import { use, useState } from "react"
import OperationCard from "../components/OpeationCard"
import { CATEGORIES, getCategory} from "../data/categories"
import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import {Search} from 'lucide-react'
import { groupByDate } from "../utils/groupByDate"


export default function HistoryPage(){
    const transactions = JSON.parse(localStorage.getItem('transactions')) ?? []
    const categories = CATEGORIES
    const [lastItem, setLastItem] = useState('')
    const [date, setDate] = useState(new Date().toLocaleTimeString('sv-SE'))
    const [type, setType] = useState('all')
    const [category, setCategory] = useState('')
    const [filter, setFilter] = useState('all')
    const [findDate,setFindDate] = useState('')
 

    const groups =  transactions.filter((t)=>{
        if(filter === 'income') return t.type == 'income';
        if(filter === 'expense') return t.type == 'expense';
        
        if(filter === 'all') return transactions
    })

    const filteredGroups = groupByDate(groups)


    const haveTransactions = !transactions?.length


     console.log(filteredGroups, filter, )

    return<>

    <div className="cont p-5 ]">
        <div className="headerline flex items-center justify-between">
            <h1 className="text-2xl font-bold">История</h1>
        </div>

        {/*<div className="mt-4 w-full text-2xl p-3 bg-white rounded-2xl flex gap-3 items-center">
            <Search color="gray" size={25}/>
            <input type="text" className="h-full text-lg" placeholder="Поиск по операциям"/>

        </div>*/}
        <div className="w-full p-1 mt-5 flex gap-3 items-center ">
                    <input type="radio" id="all" defaultChecked className="peer/draft" name="type" onClick={()=> setFilter('all')} onChange={(e)=> setType(e.target.value)} value="all" hidden/>
                    <label for="all" className=" text-black font-bold text-lg border-1 border-slate-400 bg-white text-center py-2 px-3 rounded-3xl peer-checked/draft:bg-[#4338CA] peer-checked/draft:text-white ">Все</label>

                    <input type="radio" id="income" className="peer/published" name="type" onClick={()=> setFilter('income')} onChange={(e)=> setType(e.target.value)} value="income" hidden/>
                    <label for="income" className="text-black font-bold text-lg border-1 border-slate-400 bg-white text-center py-2 px-3 rounded-3xl peer-checked/published:bg-[#4338CA] peer-checked/published:text-white ">Доход</label>

                     <input type="radio" id="expense" className="peer/transfer" name="type" onClick={()=> setFilter('expense')} onChange={(e)=> setType(e.target.value)} value="expense" hidden/>
                    <label for="expense" className="text-black font-bold text-lg border-1 border-slate-400 bg-white text-center py-2 px-3 rounded-3xl peer-checked/transfer:bg-[#4338CA] peer-checked/transfer:text-white ">Расход</label>
                </div>

        {haveTransactions && <p className="text-center mt-5">Пока нет транзакций</p>}

    {/* я остановился на отрисовке истории */}
    <div className="flex flex-col gap-2 w-full mt-5 pb-[88px]">
    {filteredGroups.map((g) => (
        <section  className="flex flex-col w-full gap-2 ">
            <div className="date"> 
                <h2>
                    {new Date(...g.date.split('-').map((n, i) => (i === 1 ? n - 1 : n)))
                        .toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
                </h2>
            </div>
            <div className="operations bg-white p-5 rounded-3xl gap-4 flex flex-col">
                {g.items.map((t)=> (
            
                <div key={t.id} className="operation_card flex gap-2 items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="logo">
                    <img src={getCategory(t.categoryId).logo ?? ''} alt='' className={`p-4 rounded-2xl ${getCategory(t.categoryId).bg ?? ''}`}/>
                </div>
                <div className="title flex flex-col ">
                    <p className="text-lg font-semibold">{t.note ?? ""}</p>
                    <p className="text-slate-500">{getCategory(t.categoryId).categoryName ??''}</p>
                </div>
                </div>
                
                <div className={`sum font-bold text-xl ${t.type === 'expense' ? 'text-red-500' : 'text-green-500'}` }>
                    {t.type === 'expense' ? '-' : '+'} {t.amount ?? ''} ₽
                </div>
                </div>))} 
            </div>
            
            
        </section>
        
    ))}


        

    
    </div>
      

     
    </div>


    <Footer/>




      
    </>
}
