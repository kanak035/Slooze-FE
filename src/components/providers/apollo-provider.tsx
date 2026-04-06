"use client"

import { ApolloProvider as BaseApolloProvider } from "@apollo/client"
import { makeClient } from "@/lib/apollo-client"
import { useRef } from "react"
import type { ApolloClient, NormalizedCacheObject } from "@apollo/client"

export function ApolloProvider({ children }: { children: React.ReactNode }) {
  const clientRef = useRef<ApolloClient<NormalizedCacheObject>>()
  if (!clientRef.current) {
    clientRef.current = makeClient()
  }

  return <BaseApolloProvider client={clientRef.current}>{children}</BaseApolloProvider>
}
