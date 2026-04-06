/* eslint-disable @typescript-eslint/no-explicit-any */
import { ApolloServer } from "@apollo/server"
import { startServerAndCreateNextHandler } from "@as-integrations/next"
import { NextRequest } from "next/server"
import gql from "graphql-tag"

// Type Definitions
const typeDefs = gql`
  type Commodity {
    id: ID!
    name: String!
    category: String!
    price: Float!
    quantity: Int!
    status: String!
  }

  type Query {
    products: [Commodity!]!
    product(id: ID!): Commodity
  }

  type Mutation {
    addProduct(name: String!, category: String!, price: Float!, quantity: Int!, status: String!): Commodity!
    updateProduct(id: ID!, name: String, category: String, price: Float, quantity: Int, status: String): Commodity!
    deleteProduct(id: ID!): Boolean!
  }
`

// In-Memory Database (Mock)
const commodities = [
  { id: "1", name: "Premium Arabica Coffee", category: "Agriculture", price: 4.5, quantity: 1500, status: "In Stock" },
  { id: "2", name: "Grade A Wheat", category: "Agriculture", price: 0.8, quantity: 50000, status: "In Transit" },
  { id: "3", name: "Crude Oil (Brent)", category: "Energy", price: 85.0, quantity: 10000, status: "In Stock" },
  { id: "4", name: "Gold bullion", category: "Metals", price: 1950.0, quantity: 50, status: "Reserved" },
  { id: "5", name: "Copper Cathodes", category: "Metals", price: 8.2, quantity: 500, status: "In Stock" },
]

// Resolvers
const resolvers = {
  Query: {
    products: () => commodities,
    product: (_: any, { id }: { id: string }) => commodities.find((c) => c.id === id),
  },
  Mutation: {
    addProduct: (_: any, args: Omit<typeof commodities[0], "id">) => {
      const newProduct = { id: String(commodities.length + 1), ...args }
      commodities.push(newProduct)
      return newProduct
    },
    updateProduct: (_: any, { id, ...args }: any) => {
      const index = commodities.findIndex((c) => c.id === id)
      if (index === -1) throw new Error("Product not found")
      
      commodities[index] = { ...commodities[index], ...args }
      return commodities[index]
    },
    deleteProduct: (_: any, { id }: { id: string }) => {
      const index = commodities.findIndex((c) => c.id === id)
      if (index === -1) return false
      commodities.splice(index, 1)
      return true
    },
  },
}

const server = new ApolloServer({
  typeDefs,
  resolvers,
})

const handler = startServerAndCreateNextHandler<NextRequest>(server)

export { handler as GET, handler as POST }
