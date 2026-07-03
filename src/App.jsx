import axios from "axios";
import { Star, Tag, ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";

function App() {

const [GottingData, setGottingData] = useState([])

  async function GetData(){

    const response = await axios.get('https://dummyjson.com/products')
  

console.log(setGottingData(response.data.products));
  }

  




  return (
    <>
<button onClick={GetData}>GetData</button>
<div className="flex flex-wrap gap-0">

  {GottingData.map(function(data,key){
    
  return  <div key={data.id} className=" bg-gray-50 flex items-center flex-wrap p-4">
      <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition">

        {/* Discount Badge */}
        <div className="relative">
          <img
            src={data.images}
            alt="Essence Mascara Lash Princess"
            className="w-full h-48 object-contain bg-gray-50 p-4"
          />
          <span className="absolute top-3 left-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-semibold text-white">
            {data.discountPercentage}% OFF
          </span>
          <button className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow text-gray-400 hover:text-red-500 transition">
            <Heart size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">

          {/* Category */}
          <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
            {data.category}
          </span>

          {/* Title */}
          <h2 className="mt-1 text-sm font-bold text-gray-900 leading-snug">
           {data.title}
          </h2>

          {/* Description */}
          <p className="mt-2 text-xs text-gray-500 leading-relaxed line-clamp-2">
            {data.description}
          </p>

          {/* Rating + Stock */}
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold text-gray-900">{data.rating}</span>
            </div>
            <span className="text-xs text-gray-500">
              Stock: <span className="font-semibold text-gray-900">{data.stock}</span>
            </span>
          </div>

          {/* Tags */}
          <div className="mt-3 flex items-center gap-2">
            <Tag size={13} className="text-gray-400" />
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">{data.tags[0]}</span>
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">{data.tags[1]}</span>
          </div>

          {/* Price */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-gray-900">${Math.round(data.price - (data.price * data.discountPercentage / 100))}</span>
              <span className="text-sm text-gray-400 line-through">${data.price}</span>
            </div>
            <button onClick={GetData} className="flex items-center gap-1.5 rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-800 transition active:scale-95">
              <ShoppingCart size={14} />
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    </div>
  })}


</div>
</>
  );
}

export default App;



   