import { gql } from 'graphql-tag';

export const typeDefs = gql`
  # Enum type for episodes
  enum Episode {
    NEWHOPE
    EMPIRE
    JEDI
  }

  # Interface for characters
  interface Character {
    id: ID!
    name: String!
    friends: [Character]
    appearsIn: [Episode!]!
  }

  # Human type implementing Character
  type Human implements Character {
    id: ID!
    name: String!
    friends: [Character]
    appearsIn: [Episode!]!
    height: Float
    mass: Float
    homePlanet: String
  }

  # Droid type implementing Character
  type Droid implements Character {
    id: ID!
    name: String!
    friends: [Character]
    appearsIn: [Episode!]!
    primaryFunction: String
  }

  # Starship type
  type Starship {
    id: ID!
    name: String!
    length: Float
  }

  # Union type for search results
  union SearchResult = Human | Droid | Starship

  # Review type
  type Review {
    episode: Episode!
    stars: Int!
    commentary: String
  }

  # Input type for creating reviews
  input ReviewInput {
    stars: Int!
    commentary: String
  }

  # Query root type
  type Query {
    hero(episode: Episode): Character
    character(id: ID!): Character
    human(id: ID!): Human
    droid(id: ID!): Droid
    reviews(episode: Episode!): [Review]
    search(text: String!): [SearchResult]
  }

  # Mutation root type
  type Mutation {
    createReview(episode: Episode!, review: ReviewInput!): Review
    updateHuman(id: ID!, name: String!): Human
    deleteReview(episode: Episode!): Boolean
  }

  # Subscription root type
  type Subscription {
    reviewCreated(episode: Episode): Review
  }
`;