import { NavLink, Link,  useNavigate } from "react-router-dom"
import { use, useState } from "react"
import homeIcon from '../images/footer_icons/nav-home.svg'
import historyIcon from '../images/footer_icons/nav-history.svg'
import addIcon from '../images/footer_icons/nav-add.svg'
import goalsIcon from '../images/footer_icons/nav-goals.svg'
import budgetIcon from '../images/footer_icons/nav-budget.svg'


export default function Footer(){



    return <>
    <div className="footer-bar fixed bottom-[-5px] bg-white h-max p-4 w-full">
        <div className="icons_bar flex items-center justify-between gap-5">
            <Link to='/' className="flex flex-col items-center text-center text-[14px] "><img src={homeIcon} alt="" className="w-7"/>Главная</Link>
            <Link to='/history' className="flex flex-col items-center text-center text-[14px] "><img src={historyIcon} alt="" className="w-7"/>История</Link>
            <Link to='/add' className=" flex flex-col items-center text-center text-[14px] bg-blue-700 p-2 rounded-4xl"><img src={addIcon} alt="" className="w-10"/></Link>
            <Link to='/budget' className="flex flex-col items-center text-center text-[14px] "><img src={budgetIcon} alt="" className="w-7"/>Бюджет</Link>
            <Link to='/settings' className="flex flex-col items-center text-center text-[14px] "><img src={goalsIcon} alt="" className="w-7"/>Настройки</Link>
        </div>
    </div>
    </>
}