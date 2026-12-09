import Footer from "../components/Footer";
import { useEffect } from "react";

export default function SettingsPage(){


    const handleSaveLimit = (categoryId, amount) => {
        localStorage.setItem(`${categoryId + 'Limit'}`, amount);
    };

    const handleSaveName = (value) => {
        localStorage.setItem(`name`, value);  
    }

    const handleSaveSalary = (value) => {
        localStorage.setItem(`salaryDate`, value);  

    }

    return <>
        <div className="p-5 pb-[88px]">
            <div className="header mb-5">
                <h1 className="text-2xl font-bold">Настройки</h1>
            </div>
            <div className="div">
                <div className="pl-2 pb-2 font-bold text-slate-500">Настройки профиля</div>
                <div className="rounded-3xl bg-white py-6 px-4 mb-5 gap-3 flex flex-col w-full h-max">
                    <div className="flex justify-between">
                        Ваше имя:
                        <input className="field-sizing-content rounded-xl border-1 p-1" placeholder={localStorage.getItem('name') ?? 'Студент'}  type="text"  onChange={(e)=> handleSaveName(e.target.value)} />
                    </div>
                    <div className="flex justify-between">
                        День пополнения: 
                        <input className="field-sizing-content rounded-xl border-1 p-1 max-w-20" placeholder={localStorage.getItem('salatyDate') ?? 'День'}  type="text"  onChange={(e)=> handleSaveSalary(e.target.value)} />
                    </div>
                </div>
                <div className="pl-2 pb-2 font-bold text-slate-500">Настройки лимитов</div>
                <div className="rounded-3xl bg-white py-6 px-4 mb-5 gap-3 flex flex-col w-full h-max">
                    <div className="flex justify-between">
                        Лимит на еду
                        <input placeholder={localStorage.getItem('foodLimit')?? 'Введите лимит'}  type="text"  onChange={(e)=> handleSaveLimit('food',e.target.value)}
                        className="placeholder:text-center rounded-xl border-1 p-1 field-sizing-content text-lg" inputMode="numeric" />
                    </div>
                    <div className="flex justify-between">
                        Лимит на покупки
                        <input placeholder={localStorage.getItem('shopLimit')?? 'Введите лимит'}  type="text"  onChange={(e)=> handleSaveLimit('shop',e.target.value)}
                        className="placeholder:text-center rounded-xl border-1 p-1 field-sizing-content text-lg" inputMode="numeric" /> 
                    </div>
                    <div className="flex justify-between">
                        Лимит на Транспорт 
                        <input placeholder={localStorage.getItem('transportLimit')?? 'Введите лимит'}  type="text"  onChange={(e)=> handleSaveLimit('transport',e.target.value)}
                        className="placeholder:text-center rounded-xl border-1 p-1 field-sizing-content text-lg" inputMode="numeric" />
                    </div>
                    <div className="flex justify-between">
                        Лимит на развлечения
                        <input placeholder={localStorage.getItem('funLimit')?? 'Введите лимит'}  type="text"  onChange={(e)=> handleSaveLimit('fun',e.target.value)}
                        className="placeholder:text-center rounded-xl border-1 p-1 field-sizing-content text-lg" inputMode="numeric" />
                    </div>
                    <div className="flex justify-between">
                        Лимит на учебу
                        <input placeholder={localStorage.getItem('educationLimit')?? 'Введите лимит'}  type="text"  onChange={(e)=> handleSaveLimit('education',e.target.value)}
                        className="placeholder:text-center rounded-xl border-1 p-1 field-sizing-content text-lg" inputMode="numeric" />
                    </div>
                    <div className="flex justify-between">
                        Лимит на жилье
                        <input placeholder={localStorage.getItem('homeLimit')?? 'Введите лимит'}  type="text"  onChange={(e)=> handleSaveLimit('home',e.target.value)}
                        className="placeholder:text-center rounded-xl border-1 p-1 field-sizing-content text-lg" inputMode="numeric" />
                    </div>
                </div>
            </div>
        </div>
        <Footer/>
    </>
}