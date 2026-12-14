// import React from 'react'
// import { Heart } from 'lucide-react'




// function ProductCard({ product }) {



//   return (
//     <article className="w-full">

//       {/* Product Image */}
//       <div className="relative w-full aspect-square bg-[#F1EFEB] rounded-lg overflow-hidden">

//         {/* Wishlist Heart Icon */}
//         <button type="button" aria-label="Add to wishlist"
//                 className="absolute top-2 right-2 z-10 p-1.5">

//           <Heart size={19} strokeWidth={1.6}
//                 className="text-[#222222]"/>
//         </button>




//         {/* Sunglasses Image */}
//         <img src={product.thumbnail} alt={product.altText || product.name}
//              className="w-full h-full object-contain p-3" />

//       </div>





//       {/* Product Details */}
//       <div className="flex flex-col items-center text-center mt-3 gap-1">

//         <h3 className="text-xs sm:text-sm font-medium text-[#222222]">
//           {product.name}
//         </h3>

//         <p className="text-xs sm:text-sm text-[#555555]">
//           ₹{product.price.toLocaleString('en-IN')}
//         </p>

//       </div>

//     </article>
//   )
// }

// export default ProductCard












import React from 'react'
import { Heart } from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'
import { toggleWishlist } from '../Redux/wishlistSlice'


function ProductCard({ product }) {

  const dispatch = useDispatch()

  // Get all wishlist products from Redux
  const wishlistProducts = useSelector((state) => {
    return state.wishlist.products
  })

  // Check whether this product is already saved
  const isWishlisted = wishlistProducts.some((item) => {
    return String(item.id) === String(product.id)
  })


  // Add or remove product from wishlist
  const handleWishlist = () => {

    dispatch(toggleWishlist(product))

  }


  return (

    <article className="w-full">

      {/* Product Image */}

      <div className="relative w-full aspect-square
                      bg-[#F1EFEB] rounded-lg overflow-hidden">

        {/* Wishlist Heart Icon */}

        <button
          type="button"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
          onClick={handleWishlist}
          className="absolute top-2 right-2 z-10 p-1.5">

          <Heart
            size={19}
            strokeWidth={1.6}
            className={isWishlisted
              ? 'fill-[#557D18] text-[#557D18]'
              : 'text-[#222222]'
            }
          />

        </button>


        {/* Sunglasses Image */}

        <img
          src={product.thumbnail}
          alt={product.altText || product.name}
          className="w-full h-full object-contain p-3"
        />

      </div>


      {/* Product Details */}

      <div className="flex flex-col items-center
                      text-center mt-3 gap-1">

        <h3 className="text-xs sm:text-sm
                       font-medium text-[#222222]">

          {product.name}

        </h3>

        <p className="text-xs sm:text-sm text-[#555555]">

          ₹{Number(product.price).toLocaleString('en-IN')}

        </p>

      </div>

    </article>

  )

}

export default ProductCard
