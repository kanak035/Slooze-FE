import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client"

export function makeClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: "/api/graphql",
      fetchOptions: { cache: "no-store" },
    }),
    cache: new InMemoryCache(),
  })
}
