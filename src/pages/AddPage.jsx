import { useRef, useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { addTransaction } from "../utils/storage"
import { CATEGORIES } from "../data/categories"
import dateIcon from '../images/dateIcon.png'
import noteIcon from '../images/noteIcon.png'
import { CATEGORIESINCOME } from "../data/categoriesIncome"

export default function AddPage(){
    const navigate = useNavigate()
    const categories = CATEGORIES
    const categoriesincome = CATEGORIESINCOME


    const [type, setType] = useState('expense')
    const [amount, setAmount] = useState('')
    const [categoryId, setCategoryId] = useState('food')
    const [date, setDate] = useState(new Date().toLocaleDateString("sv-SE"))
    const [note, setNote] = useState('')

    const input = document.getElementById('dateInp')
    const exponseCat = type ==='expense'
    
    const [balance, setBalance] = useState(JSON.parse(localStorage.getItem('balance')) ?? 0)


  

        console.log(balance)

    function handleSubmit(e){
        e.preventDefault() 
        const value = Number(amount.replace(',','.'))

        if (value < 0 || value === 'NaN'){
            return
        }

        const transaction = {
            id: crypto.randomUUID,
            type,
            amount: value,
            categoryId,
            date,
            note: note.trim(),
        }

        var newBalance
        let expenses
        let incomes

        if(type === 'expense'){
            newBalance = Number(balance - amount)
            localStorage.setItem('expenses', Number(localStorage.getItem('expenses')) + Number(amount))
        }else{
            newBalance = Number(balance) + Number(amount)
            localStorage.setItem('incomes',  Number(localStorage.getItem('incomes')) + Number(amount) )
        }

        if(newBalance <0){
            return alert('Недостаточно средств')
        } else {
        setBalance(newBalance)
        }

        localStorage.setItem(`${categoryId}Value`, amount)

        localStorage.setItem('balance', JSON.stringify(newBalance))
        
        addTransaction(transaction)
        navigate('/')
    }

    console.log(date,type,amount, categoryId)

    return <>
        <div className="p-5 pb-[100px] bg-[#F3F4F8]">
            <div className="header flex items-center justify-between">
                <Link to='/' className="text-5xl bg-white px-2 rounded-full">×</Link>
                <p className="text-2xl font-bold">Новая операция</p>
                <div className="zero w-10"></div>
            </div>
            <form className="selector" onSubmit={handleSubmit}>
                <div className="w-full p-1 mt-5 flex bg-slate-200 justify-between items-center rounded-2xl">
                    <input type="radio" id="expense" defaultChecked className="peer/draft" name="type" onClick={()=> setCategoryId('food')}  onChange={(e)=> setType(e.target.value)} value="expense" hidden/>
                    <label for="expense" className="w-full text-slate-500 font-bold text-lg text-center py-2 rounded-2xl peer-checked/draft:bg-[#4338CA] peer-checked/draft:text-white ">Расход</label>

                    <input type="radio" id="income" className="peer/published" name="type" onClick={()=> setCategoryId('other')} onChange={(e)=> setType(e.target.value)} value="income" hidden/>
                    <label for="income" className="w-full text-slate-500 font-bold text-lg text-center py-2 rounded-2xl peer-checked/published:bg-[#4338CA] peer-checked/published:text-white ">Доход</label>
                </div>
            <div className="summWindow rounded-2xl bg-white mt-5 p-7 flex flex-col items-center justify-center gap-3">
                <p className="text-slate-500">Сумма</p>
                <div className="flex gap-2 items-baseline">
                    <input type="number" inputMode="numeric" min={0} max={999999999999}  placeholder={0}
                      className="focus:outline-0 field-sizing-content placeholder:text-black text-5xl font-bold h-max" onChange={(e)=>setAmount(e.target.value)}/>
                    <p className="text-4xl font-bold text-slate-600">₽</p>
                </div>
            </div>
             <p className="text-lg font-bold mt-5 mb-3">Категория</p>

             <div className="categoties flex flex-wrap gap-3 justify-around">

                {exponseCat ? categories.slice(0,6).map((c)=>(
                    <button key={c.id}
                    type="button"
                    onClick={() => setCategoryId(c.id)}
                    className={`text-md flex rounded-2xl flex-col items-center w-30 h-20 justify-center gap-1 ${categoryId == c.id ? c.bg : 'border-slate-200 bg-white text-slate-900'}`}
                    ><img src={c.logo} className="w-8" alt="" />{c.categoryName}</button>
                )) : categoriesincome.map((c)=>(
                    <button key={c.id}
                    type="button"
                    onClick={() => setCategoryId(c.id)}
                    className={`text-md flex rounded-2xl flex-col items-center w-30 h-20 justify-center gap-1 ${categoryId == c.id ? c.bg : 'border-slate-200 bg-white text-slate-900'}`}
                    ><img src={c.logo} className="w-8" alt="" />{c.categoryName}</button>))}


             </div>
             <div className="date bg-white p-3 py-5 w-full mt-5 rounded-2xl">
                <div className="dateline flex justify-between items-center">
                    <div className="flex gap-2 items-center"><img src={dateIcon} className="w-7" alt="" />
                        <p className="text-slate-500 text-lg">Дата</p>
                    </div>
                    <input className="field-sizing-content text-lg font-bold" type="date" value={`${date}`} placeholder={date} onChange={(e)=> setDate(e.target.value)}/>

                </div>
                <hr className="bg-slate-100 h-0.5 my-4" />
                <div className="dateline flex justify-between items-center">
                    <div className="flex gap-2 items-center"><img src={noteIcon} className="w-7" alt="" />
                        <p className="text-slate-500 text-lg">Заметка</p>
                    </div>
                    <input type="text" onChange={(e)=>setNote(e.target.value)} placeholder="Не обязательно" className="field-sizing-content text-lg font-bold mr-4"/>
                </div>
             </div>
             
                <div className="w-full flex justify-center bg-">
                <button type="submit" className="fixed bottom-4 w-[95%] font-bold text-lg bg-[#4338CA] text-white  py-6 rounded-3xl">Сохранить операцию</button>

             </div>
   
            </form>
        </div>
         </>
        
}
