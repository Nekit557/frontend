import { CATEGORIES, getCategory } from "../data/categories"


export default function ProgressBar(props) {

    const categories = CATEGORIES

    const category = getCategory(props.categoryId)

    const limitColor = props.value > category.limit  
    const precentage = Number(Math.min((props.value / category.limit) * 100, 100)).toFixed(0)
    return <>
    <div className="categoty_line">
                <div className="category_name  flex justify-between">
                    <p className='text-lg font-bold'>{category.categoryName}</p>
                    
                    <p className={`text-lg font-bold ${limitColor ? "text-red-600" : "text-green-500"}`}>{props.value ?? 0} ₽ <span className='font-normal text-gray-600'> из {category.limit ?? 0} ₽</span></p>
                </div>
                <div className="progress_bar mt-2">
                    <div className="bg-gray-200 rounded-xl w-full h-[10px] flex">
                        <div className={`progress_line h-full rounded-xl ${limitColor ? "bg-red-600" : "bg-green-500"}`} style={{ width: precentage + "%" }}></div>
                        
                    </div>
                    {limitColor && <>
                        <p className="text-red-600 mt-2">Лимит превышен</p></>}
                </div>
            </div></>
}
