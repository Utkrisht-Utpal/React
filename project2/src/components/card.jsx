import React from 'react'

function Card({ studentDetails, counter, btnText="Click Me"}) {
    console.log(counter);
    return (
        <div className="w-60 flex flex-col rounded-xl bg-black min-h-76">
            <div>
                <img
                    src="https://images.unsplash.com/photo-1641276248590-e32f778147da?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    alt="test"
                    className="object-cover object-center rounded-t-xl"
                />
            </div>
            <div className="flex flex-col py-3 px-3 pb-10 text-amber-50">
                <div className="flex justify-between ">
                    <h1 className="font-bold ">F1 Redbull Yellow bg images {studentDetails?.name || "fallback"}</h1>
                    <h1>Price {counter}</h1>
                </div>
                <div className="flex  justify-between">
                    <p>#003</p>
                    <p>$249</p>
                </div>
                <button className='bg-amber-600 rounded-2xl p-2 mt-2 cursor-pointer'>{btnText}</button>
            </div>
        </div>
    )
}

export default Card
