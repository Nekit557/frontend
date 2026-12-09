import { useState } from "react";
import { CATEGORIES, getCategory } from "../data/categories";
import { CATEGORIESINCOME } from "../data/categoriesIncome";

 


export default function OperationCard(props) {
    

    
    const raw = localStorage.getItem('transactions');
    const list = raw ? JSON.parse(raw) : [];
    const [lastItem, setLastItem] = useState(list[props.OperationNum] ?? {id: 'none', type:'income', categoryId:'', categoryName: '', amount:'0', note:'нет операции', date:''})
    

    console.log(list)
    const type = lastItem.type
    const category = getCategory(lastItem.categoryId)
    if(type === 'income'){
        
    }

    
    return <>
    <div className="operation_card flex gap-2 items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="logo">
            <img src={category.logo ?? ''} alt={category.categoryName ?? ''} className={`p-4 rounded-2xl ${category.bg ?? ''}`}/>
        </div>
        <div className="title flex flex-col ">
            <p className="text-lg font-semibold">{lastItem.note ?? ""}</p>
            <p className="text-slate-500">{category.categoryName ?? lastItem.categoryName} <span className="text-md ml-4">{lastItem.date ?? ''}</span></p>
        </div>
        </div>
        
        <div className={`sum font-bold text-xl ${lastItem.type === 'expense' ? 'text-red-500' : 'text-green-500'}` }>
            {lastItem.type === 'expense' ? '-' : '+'} {lastItem.amount ?? ''} ₽
        </div>
    </div>
    
    </>
}