import React from 'react'
import PropTypes from 'prop-types';

const ProductDetails = ({deepName ="BPLTV", deepPrice = 2000, deepDescription = "ColorTV"}) => {    
  return (
    <section>
      <h1>{deepName}</h1>
      <h1>{deepPrice}</h1>
      <h1>{deepDescription}</h1>
    </section>
  )
}

export default ProductDetails


ProductDetails.propTypes = {
    deepName : PropTypes.number.isRequired,
    deepPrice : PropTypes.number.isRequired,
    deepDescription : PropTypes.string.isRequired
}