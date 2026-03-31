import React from 'react'

const Footer = ({completedProductCount = 0, activeProductCount = 0}) => {
  return <>
  {completedProductCount + activeProductCount > 0 && (
    <div className='text-center'>
      <p className='text-sm text-muted-foreground'>
        {
          activeProductCount > 0 && (
            <>
            {
              `Đã bán được ${activeProductCount} sản phẩm`
            }          
            </>
          )
        }
      </p>
    </div>
  )}
  </>
}

export default Footer
