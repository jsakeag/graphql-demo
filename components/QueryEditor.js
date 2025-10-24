'use client';

import React, { useState } from 'react';
import { Play, Code } from 'lucide-react';

const sampleQueries = [
  {
    name: 'Basic Query',
    query: `query {
  hero {
    name
    appearsIn
  }
}`
  },
  {
    name: 'Query with Episode',
    query: `query {
  hero(episode: EMPIRE) {
    name
    height
    friends {
      name
    }
  }
}`
  },
  {
    name: 'Get Character by ID',
    query: `query {
  human(id: "1000") {
    name
    height
    mass
    homePlanet
  }
}`
  },
  {
    name: 'Create Review Mutation',
    query: `mutation {
  createReview(
    episode: NEWHOPE
    review: { stars: 5, commentary: "Amazing movie!" }
  ) {
    episode
    stars
    commentary
  }
}`
  },
  {
    name: 'Update Human Mutation',
    query: `mutation {
  updateHuman(id: "1000", name: "Luke Skywalker Jedi") {
    id
    name
  }
}`
  },
  {
    name: 'Search Query (Union)',
    query: `query {
  search(text: "Skywalker") {
    ... on Human {
      name
      height
    }
    ... on Droid {
      name
      primaryFunction
    }
  }
}`
  },
  {
    name: 'Fragment Example',
    query: `fragment CharacterInfo on Character {
  name
  appearsIn
}

query {
  hero {
    ...CharacterInfo
  }
}`
  },
  {
    name: 'Directive Example',
    query: `query HeroWithFriends($withFriends: Boolean! = false) {
  hero {
    name
    friends @include(if: $withFriends) {
      name
    }
  }
}`
  },
  {
    name: 'Schema Introspection',
    query: `query {
  __schema {
    types {
      name
      kind
    }
  }
}`
  },
  {
    name: 'Type Introspection',
    query: `query {
  __type(name: "Character") {
    name
    kind
    fields {
      name
      type {
        name
        kind
      }
    }
  }
}`
  }
];

export default function QueryEditor({ onExecute, loading }) {
  const [query, setQuery] = useState('');
  const [variables, setVariables] = useState('{}');

  const handleExecute = () => {
    try {
      const parsedVars = JSON.parse(variables);
      onExecute(query, parsedVars);
    } catch (e) {
      onExecute(query, {});
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Code className="w-5 h-5" />
        Query Editor
      </h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2 text-gray-300">
          Sample Queries
        </label>
        <select
          onChange={(e) => setQuery(sampleQueries[e.target.value]?.query || '')}
          className="w-full bg-slate-700 rounded px-3 py-2 text-white border border-slate-600"
        >
          <option value="">Select a sample query...</option>
          {sampleQueries.map((q, idx) => (
            <option key={idx} value={idx}>{q.name}</option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2 text-gray-300">
          Query
        </label>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your GraphQL query here..."
          className="w-full bg-slate-900 rounded p-4 text-green-400 font-mono text-sm h-64 border border-slate-700"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2 text-gray-300">
          Variables (JSON)
        </label>
        <textarea
          value={variables}
          onChange={(e) => setVariables(e.target.value)}
          placeholder='{"episode": "EMPIRE"}'
          className="w-full bg-slate-900 rounded p-4 text-blue-400 font-mono text-sm h-20 border border-slate-700"
        />
      </div>
      
      <button
        onClick={handleExecute}
        disabled={loading || !query}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed rounded px-4 py-3 font-semibold flex items-center justify-center gap-2 transition-colors"
      >
        <Play className="w-5 h-5" />
        {loading ? 'Executing...' : 'Execute Query'}
      </button>
    </div>
  );
}