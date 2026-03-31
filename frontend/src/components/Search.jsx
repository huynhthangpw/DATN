import React, { useState } from 'react'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { ScanSearch } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'

const AddTask = ({handleNewProductAdded}) => {

  const [newProductTitle, setNewProductTitle] = useState("");
  const addProduct = async() => {
    if (newProductTitle.trim()){
      try {
        await axios.post("http://localhost:5001/api/tasks", {title: newProductTitle});
        toast.success(`Sản phẩm ${newProductTitle} đã được thêm vào.`);
        handleNewProductAdded()
        
      } catch (error) {
        console.error("Lỗi xảy ra khi thêm sản.", error);
        toast.error('Lỗi xảy ra khi thêm sản phẩm mới')
      }
      setNewProductTitle("");
    }
    else{
      toast.error("Bạn chưa nhập sản phẩm mới")
    }
  }

  const handleKeyPress = (event) => {
    if (event.key === "Enter"){
      addProduct();
    }
  }


  return (
    <Card className='p-6 border-0 bg-gradient-card shadow-custom-lg'>
      <div className='flex flex-col gap-3 sm:flex-row'>
        <Input
          type='text'
          placeholder='Bạn đang tìm gì?'
          className='h-12 text-base bg-state-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20'
          value={newProductTitle}
          onChange={(even) => setNewProductTitle(even.target.value)}
          onKeyPress={handleKeyPress}


        />

        <Button
          variant='gradient'
          size='xl'
          className='px-6'
          onClick={addProduct}
        >
          <ScanSearch className='size-5'/>
          Tìm kiếm
        </Button>
      </div>
    </Card>
  )
}

export default AddTask
