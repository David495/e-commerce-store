import React from 'react'

const sampleProduct = {
  image_url: "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/autumnal-knitwear/autumnal-knitwear-1.jpg",
  color: "black",
  "name": "Urban Oasis",
  price: 19.99,
}

const ProductCard = ({ image_url, color, sale_price, name, list_price }) => {
  return (
    <>
      <div className='flex flex-col gap-3'>
        <img src={image_url} alt="" className='rounded-lg w-full object-cover h-72 object-center' />
        <div>
          <div className='text-neutral-600'>{color}</div>
          <h4 className='text-2xl text-neutral-900 font-semibold'>{name}</h4>
        </div>
        <div className="text-neutral-500 flex gap-1 items-center">
        <p>${sale_price}</p>
        {list_price === sale_price ? null : <p className="text-neutral-600 text-sm line-through">${list_price}</p>}
      </div>

      <div className={`w-3 h-3 rounded-full bg-${color}`} />
    </div >
    </>
  )
}

export default ProductCard;