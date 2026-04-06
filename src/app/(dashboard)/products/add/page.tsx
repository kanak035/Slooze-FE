/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useMutation, gql } from "@apollo/client"
import { ProductForm } from "@/components/products/ProductForm"
import { useRouter } from "next/navigation"

const ADD_PRODUCT = gql`
  mutation AddProduct($name: String!, $category: String!, $price: Float!, $quantity: Int!, $status: String!) {
    addProduct(name: $name, category: $category, price: $price, quantity: $quantity, status: $status) {
      id
    }
  }
`

export default function AddProductPage() {
  const router = useRouter()
  const [addProduct, { loading }] = useMutation(ADD_PRODUCT, {
    refetchQueries: ["GetProducts"],
    onCompleted: () => {
      router.push("/products")
    },
  })

  const handleSubmit = async (data: any) => {
    try {
      await addProduct({ variables: data })
    } catch (error) {
      console.error(error)
      alert("Failed to add product. Check the console for more info.")
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Add New Commodity</h1>
        <p className="text-muted-foreground mt-1">
          Register a new product into the ecosystem to track inventory and pricing.
        </p>
      </div>

      <ProductForm onSubmitAction={handleSubmit} isLoading={loading} />
    </div>
  )
}
