






export default function NavbarItems() {
    return (
         <div className='block sm:flex items-center justify-center overflow-x-auto whitespace-nowrap scrollbar-hide bg-mist-700'>
            <div className="flex space-x-2 w-max py-3 px-4 ">
                <button className=" hover:bg-indigo-500 text-white font-bold py-1 px-3 rounded  cursor-pointer">
                الكل
                </button>
                <button className=" hover:bg-indigo-500 text-white font-bold py-1 px-3  rounded  cursor-pointer">
                أجهزة
                </button>
                <button className=" hover:bg-indigo-500 text-white font-bold py-1 px-3  rounded  cursor-pointer">
                    ادوات منزلية
                </button>
                <button className=" hover:bg-indigo-500 text-white font-bold py-1 px-3  rounded  cursor-pointer">
                    ادوات منزلية
                </button>
                <button className=" hover:bg-indigo-500 text-white font-bold py-1 px-3  rounded cursor-pointer">
                    البسة
                </button>
            </div>
        </div>
    )
}