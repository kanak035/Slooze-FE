/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useQuery, useMutation, gql } from "@apollo/client"
import { ProductForm } from "@/components/products/ProductForm"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      category
      price
      quantity
      status
    }
  }
`

const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: ID!, $name: String, $category: String, $price: Float, $quantity: Int, $status: String) {
    updateProduct(id: $id, name: $name, category: $category, price: $price, quantity: $quantity, status: $status) {
      id
    }
  }
`

export default function EditProductPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  
  const { data, loading: queryLoading, error } = useQuery(GET_PRODUCT, {
    variables: { id: params.id },
  })
  
  const [updateProduct, { loading: mutationLoading }] = useMutation(UPDATE_PRODUCT, {
    refetchQueries: ["GetProducts", "GetProduct"],
    onCompleted: () => {
      router.push("/products")
    },
  })

  const handleSubmit = async (formData: any) => {
    try {
      await updateProduct({ variables: { id: params.id, ...formData } })
    } catch (error) {
      console.error(error)
      alert("Failed to update product.")
    }
  }

  if (queryLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !data?.product) {
    return (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/5 text-destructive">
        <p className="font-semibold">Error: Product not found or failed to load.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Commodity</h1>
        <p className="text-muted-foreground mt-1">
          Make adjustments to {data.product.name} tracking details.
        </p>
      </div>

      <ProductForm 
        initialData={data.product} 
        onSubmitAction={handleSubmit} 
        isLoading={mutationLoading} 
      />
    </div>
  )
}
