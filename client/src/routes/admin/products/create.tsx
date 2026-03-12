import { createFileRoute } from '@tanstack/react-router'
import AddProductPage from '../../../features/product/AddProductPage'
export const Route = createFileRoute('/admin/products/create')({
  component: AddProductPage,
})

