# GraphQL Concepts Interactive Demo

A full-featured Next.js application demonstrating all GraphQL concepts including queries, mutations, subscriptions, types, directives, and more.

## Features

- ✅ Complete GraphQL server with Apollo Server
- ✅ Interactive query editor
- ✅ All GraphQL concepts demonstrated
- ✅ Type system with objects, interfaces, unions, enums
- ✅ Mutations for data modification
- ✅ Subscriptions for real-time updates
- ✅ Directives (@include, @skip)
- ✅ Fragments and aliases
- ✅ Schema introspection
- ✅ Validation examples

## Prerequisites

- Node.js 18+ and npm

## Installation

1. Clone or create the project directory:
```bash
mkdir graphql-demo
cd graphql-demo
```

2. Initialize the project and install dependencies:
```bash
npm init -y
npm install next@latest react@latest react-dom@latest
npm install @apollo/server graphql graphql-tag
npm install lucide-react
```

3. Create all the files as shown in this documentation

4. Update your `package.json` scripts:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to:

http://localhost:3000

3. The GraphQL API endpoint is available at:

http://localhost:3000/api/graphql

## Usage

### Interactive UI
- Click on concept cards to see examples
- Select sample queries from the dropdown
- Execute queries and see real-time results
- Explore type system, mutations, subscriptions, and more

### GraphQL Playground
You can use any GraphQL client (like Postman or Insomnia) to interact with:

POST http://localhost:3000/api/graphql

## Example Queries

### Basic Query
```graphql
query {
  hero {
    name
    appearsIn
    friends {
      name
    }
  }
}
```

### Query with Variables
```graphql
query HeroByEpisode($episode: Episode!) {
  hero(episode: $episode) {
    name
    height
  }
}
```

### Mutation
```graphql
mutation CreateReview($episode: Episode!, $review: ReviewInput!) {
  createReview(episode: $episode, review: $review) {
    stars
    commentary
  }
}
```

### Using Fragments
```graphql
fragment CharacterInfo on Character {
  name
  appearsIn
}

query {
  hero {
    ...CharacterInfo
  }
}
```

### Using Directives
```graphql
query Hero($withFriends: Boolean!) {
  hero {
    name
    friends @include(if: $withFriends) {
      name
    }
  }
}
```

### Introspection
```graphql
query {
  __schema {
    types {
      name
      kind
    }
  }
}
```

## GraphQL Concepts Covered

1. **Type System** - Objects, Scalars, Enums, Interfaces, Unions
2. **Queries** - Fetching data with fields and arguments
3. **Mutations** - Creating, updating, and deleting data
4. **Subscriptions** - Real-time updates
5. **Fragments** - Reusable field sets
6. **Directives** - @include, @skip for conditional fields
7. **Variables** - Dynamic query parameters
8. **Aliases** - Rename fields in results
9. **Introspection** - Query the schema itself
10. **Validation** - Type checking and error handling

## Project Architecture

- **Next.js App Router** - Modern React framework
- **Apollo Server** - GraphQL server implementation
- **In-memory data store** - Simple data persistence
- **React Components** - Interactive UI components
- **Tailwind CSS** - Styling (via CDN in production)

## Customization

### Adding New Types
Edit `lib/schema.js` to add new GraphQL types:
```javascript
type NewType {
  id: ID!
  field: String
}
```

### Adding Resolvers
Edit `lib/resolvers.js` to add resolver functions:
```javascript
Query: {
  newQuery: (parent, args, context) => {
    return data.find(item => item.id === args.id);
  }
}
```

### Modifying Data
Edit `lib/data.js` to change the sample data.

## Troubleshooting

**Port already in use:**
```bash
PORT=3001 npm run dev
```

**GraphQL errors:**
- Check the schema syntax in `lib/schema.js`
- Verify resolver functions return correct types
- Use the browser console for debugging

## Learn More

- [GraphQL Documentation](https://graphql.org)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [Next.js Documentation](https://nextjs.org/docs)

## License

MIT