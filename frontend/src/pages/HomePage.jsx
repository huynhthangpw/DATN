import Header from '@/components/Header'
import Search from '@/components/Search'
import DateTimeFilter from '@/components/DateTimeFilter'
import Footer from '@/components/Footer'
import StatsAndFilters from '@/components/StatsAndFilters'
import ProductList from '@/components/ProductList'
import TaskListPagination from '@/components/TaskListPagination'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import axios from 'axios'

const HomePage = () => {
  const [productBuffer, setProductBuffer] = useState([]);
  const [activeProductCount, setActiveProductCount] = useState(0);
  const [completeProductCount, setCompleteProductCount] = useState(0);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProduct();
  }, []);


  //logic
  const fetchProduct = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/tasks")
      setProductBuffer(res.data.product);
      setActiveProductCount(res.data.activeCount)
      setCompleteProductCount(res.data.completeCount)
      console.log(res.data)
      
    } catch (error) {
      console.error("Lỗi xảy ra khi truy xuất product: ", error);
      toast.error("Lỗi xảy ra khi truy xuất Product.")
    }
  }

  const handleProductChange = () => {
    fetchProduct();
  }

  //variable
  const filteredProducts = productBuffer.filter((product) => {
    switch(filter){
      case "active":
        return product.status === "active";
      case "complete":
        return product.status === "complete";
      default:
        return true
    }
  })

 

  return (
    <div className="min-h-screen w-full bg-white relative">
      {/* Emerald Glow Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
        radial-gradient(125% 125% at 50% 90%, #ffffff 40%, #10b981 100%)
      `,
          backgroundSize: "100% 100%",
        }}
      />
      <div className='container pt-8 mx-auto relative z-10'>
        <div className='w-full max-w-2xl p-6 mx-auto space-y-6'>

          {/* Đầu trang */}
          <Header />

          {/* Tìm kiếm */}
          <Search 
          handleNewProductAdded={handleProductChange}
          />

          {/* Thống kê và bộ lọc */}
          <StatsAndFilters 
          completedTasksCount={completeProductCount}
          activeTasksCount={activeProductCount}
          filter={filter}
          setFilter={setFilter}
          />

          {/* Danh sách sản phẩm */}
          <ProductList 
          filteredProducts={filteredProducts}
          filter={filter}
          />

          {/* Phân trang và lọc theo Date */}
          <div className='flex flex-col items-center justify-between gap-6 sm:flex-row'>
            <TaskListPagination />
            <DateTimeFilter />
          </div>

          {/* Chân trang */}
          <Footer 

          completedProductCount={completeProductCount}
          activeProductCount={activeProductCount}
          />


        </div>
      </div>
    </div>




  )
}

export default HomePage
