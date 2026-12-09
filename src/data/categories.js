import food from '../images/food.svg'
import shop from '../images/shop.svg'
import transport from '../images/transport.svg'
import fun from '../images/fun.svg'
import study from '../images/study.svg'
import home from '../images/home.svg'
import familyIcon from '../images/family.svg'
import jobIcon from '../images/job.svg'
import otherIcon from '../images/other.svg'

export const CATEGORIES = [
    {id: 'food', categoryName: 'Еда', logo: food, bg: 'bg-[#FFEDD5]', border: 'border-[#9A3412]', type: '-', limit: JSON.parse(localStorage.getItem('foodLimit'))},
    {id: 'shop', categoryName: 'Покупки', logo: shop, bg: 'bg-[#CCFBF1]', border: 'border-[#9A3412]', type: '-', limit: JSON.parse(localStorage.getItem('shopLimit'))},
    {id: 'transport', categoryName: 'Транспорт', logo: transport, bg: 'bg-[#DBEAFE]', border: 'border-[#9A3412]', type: '-', limit: JSON.parse(localStorage.getItem('transportLimit'))},
    {id: 'fun', categoryName: 'Развлечения', logo: fun, bg: 'bg-[#FCE7F3]', border: 'border-[#9A3412]', type: '-', limit: JSON.parse(localStorage.getItem('funLimit'))},
    {id: 'education', categoryName: 'Учеба', logo: study, bg: 'bg-[#E8E7FB]', border: 'border-[#9A3412]', type: '-', limit: JSON.parse(localStorage.getItem('educationLimit'))},
    {id: 'home', categoryName: 'Жилье', logo: home, bg: 'bg-[#FFEDD5]', border: 'border-[#9A3412]', type: '-', limit: JSON.parse(localStorage.getItem('homeLimit'))},
    {id: 'Family', categoryName: 'Семья', logo: familyIcon, bg: 'bg-[#FFEDD5]', border: 'border-[#9A3412]', limit: JSON.parse(localStorage.getItem(''))},
    {id: 'job', categoryName: 'Работа', logo: jobIcon, bg: 'bg-[#CCFBF1]', border: 'border-[#9A3412]', limit: JSON.parse(localStorage.getItem(''))},
    {id: 'other', categoryName: 'Другое', logo: otherIcon, bg: 'bg-[#DBEAFE]', border: 'border-[#9A3412]', limit: JSON.parse(localStorage.getItem(''))},
]

export const ExpCategories = [
    {id: 'food', categoryName: 'Еда', logo: food, bg: 'bg-[#FFEDD5]', border: 'border-[#9A3412]'},
    {id: 'shop', categoryName: 'Покупки', logo: shop, bg: 'bg-[#CCFBF1]', border: 'border-[#9A3412]'},
    {id: 'transport', categoryName: 'Транспорт', logo: transport, bg: 'bg-[#DBEAFE]', border: 'border-[#9A3412]'},
    {id: 'fun', categoryName: 'Развлечения', logo: fun, bg: 'bg-[#FCE7F3]', border: 'border-[#9A3412]'},
    {id: 'education', categoryName: 'Учеба', logo: study, bg: 'bg-[#E8E7FB]', border: 'border-[#9A3412]'},
    {id: 'home', categoryName: 'Жилье', logo: home, bg: 'bg-[#FFEDD5]', border: 'border-[#9A3412]'}
]

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, categoryName: '', logo: '❔', bg: 'bg-slate-100', text: 'text-slate-700', bar: 'bg-slate-400' };
}