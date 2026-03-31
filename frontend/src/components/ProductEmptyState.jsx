import React from 'react'
import { Card } from './ui/card'
import { Circle } from 'lucide-react'

const ProductEmptyState = ({ filter }) => {
    return (
        <Card
            className='p-8 text-center border-0 bg-gradient-card shadow-custom-md'
        >
            <div className='space-y-3'>
                <Circle className='size-12 mx-auto text-muted-foreground' />
                <div>
                    <h3 className='font-medium text-foreground'>
                        {
                            filter === 'active' ?
                                "Không có sản phẩm nào đang bán." :
                                filter === 'complete' ?
                                    "Không có sản phẩm nào đã được bán." :
                                    "Không có sản phẩm."
                        }
                    </h3>
                    <p className='text-sm text-muted-foreground'>
                        {filter === 'all' ? "Thêm sản phẩm để bán!" :
                            `Chuyển sang "Tất cả" để thấy sản phẩm ${filter === 'active' ? 'đã được bán.' : 'đang bán.'

                            }`}
                    </p>
                </div>
            </div>
        </Card>
    )
}

export default ProductEmptyState
