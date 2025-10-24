'use client';

import React, { useState } from 'react';
import QueryEditor from '../components/QueryEditor';
import ConceptCard from '../components/ConceptCard';
import ResponseViewer from '../components/ResponseViewer';
import { Book, Code, Zap } from 'lucide-react';

const concepts = [
  {
    id: 'schema',
    title: 'Type System & Schema',
    icon: 'Book',
    description: 'Define your API with types and fields',
    example: `type Character {
  id: ID!
  name: String!
  appearsIn: [Episode!]!
  friends: [Character]
}

type Query {
  hero(episode: Episode): Character
  character(id: ID!): Character
}

enum Episode {
  NEWHOPE
  EMPIRE
  JEDI
}`
  },
  {
    id: 'queries',
    title: 'Queries',
    icon: 'Code',
    description: 'Ask for exactly what you need',
    example: `query HeroQuery {
  hero {
    name
    appearsIn
    friends {
      name
    }
  }
}`
  },
  {
    id: 'mutations',
    title: 'Mutations',
    icon: 'Zap',
    description: 'Modify data on the server',
    example: `mutation CreateReview($episode: Episode!, $review: ReviewInput!) {
  createReview(episode: $episode, review: $review) {
    stars
    commentary
  }
}`
  },
  {
    id: 'fragments',
    title: 'Fragments',
    icon: 'Code',
    description: 'Reusable units of fields',
    example: `fragment CharacterFields on Character {
  name
  appearsIn
}

query {
  hero {
    ...CharacterFields
  }
}`
  },
  {
    id: 'directives',
    title: 'Directives',
    icon: 'Zap',
    description: 'Conditionally include fields',
    example: `query Hero($withFriends: Boolean!) {
  hero {
    name
    friends @include(if: $withFriends) {
      name
    }
  }
}`
  },
  {
    id: 'subscriptions',
    title: 'Subscriptions',
    icon: 'Zap',
    description: 'Real-time updates',
    example: `subscription OnReviewCreated {
  reviewCreated {
    stars
    commentary
  }
}`
  },
  {
    id: 'interfaces',
    title: 'Interfaces & Unions',
    icon: 'Code',
    description: 'Abstract types',
    example: `interface Character {
  id: ID!
  name: String!
}

union SearchResult = Human | Droid`
  },
  {
    id: 'introspection',
    title: 'Introspection',
    icon: 'Book',
    description: 'Query the schema itself',
    example: `query {
  __schema {
    types {
      name
    }
  }
}`
  }
];

export default function Home() {
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [queryResult, setQueryResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const executeQuery = async (query, variables = {}) => {
    setLoading(true);
    try {
      const response = await fetch('/api/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, variables }),
      });
      
      const result = await response.json();
      setQueryResult(result);
    } catch (error) {
      setQueryResult({
        errors: [{ message: error.message }]
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            GraphQL Concepts Interactive Demo
          </h1>
          <p className="text-xl text-gray-300">
            Explore all GraphQL features with a live server
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {concepts.map((concept) => (
            <ConceptCard
              key={concept.id}
              concept={concept}
              isSelected={selectedConcept?.id === concept.id}
              onClick={() => setSelectedConcept(concept)}
            />
          ))}
        </div>

        {selectedConcept && (
          <div className="bg-slate-800 rounded-lg p-6 mb-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">{selectedConcept.title}</h2>
            <p className="text-gray-300 mb-4">{selectedConcept.description}</p>
            <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-green-400">
                <code>{selectedConcept.example}</code>
              </pre>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <QueryEditor onExecute={executeQuery} loading={loading} />
          <ResponseViewer result={queryResult} loading={loading} />
        </div>

        <div className="mt-8 bg-slate-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">API Endpoint</h3>
          <div className="bg-slate-900 rounded p-4">
            <code className="text-green-400">POST http://localhost:3000/api/graphql</code>
          </div>
          <p className="text-gray-400 text-sm mt-2">
            Use this endpoint with any GraphQL client like Postman or Insomnia
          </p>
        </div>
      </div>
    </div>
  );
}