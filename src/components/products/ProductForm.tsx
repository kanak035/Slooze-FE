/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  category: z.string().min(2, "Category must be at least 2 characters"),
  price: z.coerce.number().min(0.01, "Price must be greater than 0"),
  quantity: z.coerce.number().int().min(0, "Quantity cannot be negative"),
  status: z.enum(["In Stock", "In Transit", "Reserved"]),
})

type ProductFormValues = z.infer<typeof productSchema>

interface ProductFormProps {
  initialData?: ProductFormValues & { id: string }
  onSubmitAction: (data: ProductFormValues) => Promise<void>
  isLoading: boolean
}

export function ProductForm({ initialData, onSubmitAction, isLoading }: ProductFormProps) {
  const router = useRouter()
  
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: initialData || {
      name: "",
      category: "",
      price: 0,
      quantity: 0,
      status: "In Stock",
    },
  })

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10 animate-slide-down">
      <form onSubmit={form.handleSubmit(onSubmitAction)} className="space-y-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Name */}
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-semibold tracking-wide">Commodity Name</label>
             <input
              {...form.register("name")}
              placeholder="e.g. Copper Cathodes"
              className="w-full rounded-xl border bg-input/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border/80"
            />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide">Category</label>
             <input
              {...form.register("category")}
              placeholder="e.g. Metals"
              className="w-full rounded-xl border bg-input/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border/80"
            />
            {form.formState.errors.category && (
              <p className="text-xs text-destructive">{form.formState.errors.category.message}</p>
            )}
          </div>

           {/* Status */}
           <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide">Status</label>
             <select
              {...form.register("status")}
              className="w-full rounded-xl border bg-input/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border/80"
            >
              <option value="In Stock">In Stock</option>
              <option value="In Transit">In Transit</option>
              <option value="Reserved">Reserved</option>
            </select>
            {form.formState.errors.status && (
              <p className="text-xs text-destructive">{form.formState.errors.status.message}</p>
            )}
          </div>

           {/* Price */}
           <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide">Price USD ($)</label>
             <input
              {...form.register("price")}
              type="number"
              step="0.01"
              placeholder="0.00"
              className="w-full rounded-xl border bg-input/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border/80"
            />
            {form.formState.errors.price && (
              <p className="text-xs text-destructive">{form.formState.errors.price.message}</p>
            )}
          </div>

          {/* Quantity */}
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide">Available Units</label>
             <input
              {...form.register("quantity")}
              type="number"
              placeholder="1000"
              className="w-full rounded-xl border bg-input/50 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 hover:border-border/80"
            />
            {form.formState.errors.quantity && (
              <p className="text-xs text-destructive">{form.formState.errors.quantity.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-end border-t border-border pt-6">
           <button
            type="button"
            onClick={() => router.back()}
            disabled={isLoading}
            className="rounded-xl px-6 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary/80 focus:outline-none"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex min-w-[140px] items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 disabled:opacity-70 disabled:active:scale-100"
          >
            {isLoading ? (
               <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <span>{initialData ? "Save Changes" : "Add Commodity"}</span>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
