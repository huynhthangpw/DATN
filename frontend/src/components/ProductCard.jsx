import React from 'react'
import { Card } from './ui/card';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Calendar, CheckCircle2, Circle, SquarePen, Trash2 } from 'lucide-react';
import { Input } from './ui/input';

const ProductCard = ({ product, index }) => {
  let isEditting = false;
  return (
    <Card className={cn(
      "p-4 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group",
      product.status === 'complete' && 'opacity-75'
    )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className='flex items-center gap-4'>
        {/* nút tròn */}
        <Button
          variant='ghost'
          size='icon'
          className={cn(
            "flex-shrink-0 size-8 rounded-full transition-all duration-200",
            product.status === 'complete'
              ? 'text-success hover:text-success/80'
              : 'text-muted-foreground hover:text-primary'
          )}
        >
          {product.status === 'complete' ? (
            <CheckCircle2 className='size-5' />
          ) : (
            <Circle className='size-5' />
          )
          }
        </Button>

        {/* hiển thị hoặc điều chỉnh tiêu đề */}
        <div className='flex-1 min-w-0'>
          {isEditting ? (
            <Input
              placeholder='Cần phải làm gì?'
              className='flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20'
              type='text'
            />
          ) : (
            <p className={cn(
              'text-base transition-all duration-200',
              product.status === 'complete'
                ? 'line-through text-muted-foreground'
                : 'text-foreground'
            )}
            >
              {product.title}
            </p>
          )}
          {/* Ngày đăng bán và ngày bán được */}
          <div className='flex items-center gap-2 mt-1'>
            <Calendar className='size-3 text-muted-foreground' />
            <span className='text-xs text-muted-foreground'>
              {new Date(product.createdAt).toLocaleString()}
            </span>
            {product.completedAt && (
              <>
                <span className='text-xs text-muted-foreground'> - </span>
                <Calendar className='size-3 text-muted-foreground' />
                <span className='text-xs text-muted-foreground'>
                  {new Date(product.completedAt).toLocaleString()}
                </span>
              </>
            )}
          </div>
        </div>



        {/* nút chỉnh và xóa */}
        <div className='hidden gap-2 group-hover:inline-flex animate-slide-up'>
          {/* nút edit */}
          <Button
            variant='ghost'
            size='icon'
            className='flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info'
          >
            <SquarePen className='size-4' />
          </Button>

          {/* nút xóa */}
          <Button
            variant='ghost'
            size='icon'
            className='flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive'
          >
            <Trash2 className='size-4' />
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default ProductCard
