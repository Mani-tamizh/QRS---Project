import { createFileRoute } from '@tanstack/react-router'
import EditProductPage from '../../../../features/product/EditProductPage'
export const Route = createFileRoute("/admin/products/$id/edit")({
  component: EditProductPage,
});
