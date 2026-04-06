/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useQuery, gql, useMutation } from "@apollo/client"
import { useAuth } from "@/components/providers/auth-provider"
import { Plus, Edit2, Trash2, Loader2, PackageSearch } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      category
      price
      quantity
      status
    }
  }
`

const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`

export default function ProductsPage() {
  const { user } = useAuth()
  const { data, loading, error, refetch } = useQuery(GET_PRODUCTS)
  const [deleteProduct, { loading: isDeleting }] = useMutation(DELETE_PRODUCT, {
    onCompleted: () => refetch(),
  })

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct({ variables: { id } })
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Commodities Directory</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor global commodity inventory.
          </p>
        </div>
        
        <Link
          href="/products/add"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Link>
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex h-64 flex-col items-center justify-center p-8 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
            <p>Loading commodities data...</p>
          </div>
        ) : error ? (
           <div className="flex h-64 flex-col items-center justify-center p-8 text-destructive">
            <p>Error loading commodities. Please try again.</p>
          </div>
        ) : data?.products?.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center p-8 text-muted-foreground">
            <PackageSearch className="h-12 w-12 opacity-20 mb-4" />
            <p>No commodities found. Add one to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-muted-foreground">
              <thead className="bg-secondary/50 text-xs uppercase text-foreground">
                <tr>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Quantity</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.products.map((product: any) => (
                  <tr key={product.id} className="transition-colors hover:bg-secondary/20">
                    <td className="px-6 py-4 font-medium text-foreground">
                      {product.name}
                    </td>
                    <td className="px-6 py-4">{product.category}</td>
                    <td className="px-6 py-4 font-medium text-primary">${product.price.toFixed(2)}</td>
                    <td className="px-6 py-4">{product.quantity.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold",
                        product.status === "In Stock" ? "bg-emerald-500/10 text-emerald-500" :
                        product.status === "In Transit" ? "bg-blue-500/10 text-blue-500" :
                        "bg-amber-500/10 text-amber-500"
                      )}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/products/${product.id}`}
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                        >
                          <Edit2 className="h-4 w-4" />
                           <span className="sr-only">Edit</span>
                        </Link>
                        {user?.role === "MANAGER" && (
                          <button
                            onClick={() => handleDelete(product.id)}
                            disabled={isDeleting}
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive active:scale-95 disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
