// import { createSlice } from '@reduxjs/toolkit'




// // Get wishlist data from localStorage
// const savedWishlist = localStorage.getItem('wishlist')

// // Initial State
// const initialState = {
//   products: savedWishlist ? JSON.parse(savedWishlist) : []
// }




// const wishlistSlice = createSlice({

//   name: 'wishlist',

//   initialState,

//   reducers: {

//     // Add a product or remove it if already saved
//     toggleWishlist: (state, action) => {

//       const product = action.payload



//       // Check whether this product is already in wishlist
//       const productExists = state.products.some((item) => {
//         return String(item.id) === String(product.id)
//       })

//       if (productExists) {

//         // Remove the product
//         state.products = state.products.filter((item) => {
//           return String(item.id) !== String(product.id)
//         })

//       } else {

//         // Add the product
//         state.products.push(product)

//       }

//     }

//   }

// })

// export const { toggleWishlist } = wishlistSlice.actions
// export default wishlistSlice.reducer











import { createSlice } from '@reduxjs/toolkit'




// Get wishlist data from localStorage
const savedWishlist = localStorage.getItem('wishlist')

// Initial State
const initialState = {
  products: savedWishlist ? JSON.parse(savedWishlist) : []
}





const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {

      const product = action.payload

      const productExists = state.products.some((item) => {
        return String(item.id) === String(product.id)
      })

      if (productExists) {
        state.products = state.products.filter((item) => {
          return String(item.id) !== String(product.id)
        })
      } else {
        state.products.push(product)
      }

      // Save updated wishlist to localStorage
      localStorage.setItem('wishlist', JSON.stringify(state.products))
    }
  }
})


export const { toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
