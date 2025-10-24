import { data, reviews } from './data';

export const resolvers = {
  Query: {
    hero: (parent, args) => {
      if (args.episode === 'EMPIRE') {
        return data.humans.find(h => h.id === '1000');
      }
      return data.droids.find(d => d.id === '2001');
    },
    
    character: (parent, args) => {
      const human = data.humans.find(h => h.id === args.id);
      if (human) return human;
      return data.droids.find(d => d.id === args.id);
    },
    
    human: (parent, args) => {
      return data.humans.find(h => h.id === args.id);
    },
    
    droid: (parent, args) => {
      return data.droids.find(d => d.id === args.id);
    },
    
    reviews: (parent, args) => {
      return reviews.filter(r => r.episode === args.episode);
    },
    
    search: (parent, args) => {
      const text = args.text.toLowerCase();
      const results = [];
      
      data.humans.forEach(h => {
        if (h.name.toLowerCase().includes(text)) results.push(h);
      });
      data.droids.forEach(d => {
        if (d.name.toLowerCase().includes(text)) results.push(d);
      });
      data.starships.forEach(s => {
        if (s.name.toLowerCase().includes(text)) results.push(s);
      });
      
      return results;
    }
  },
  
  Mutation: {
    createReview: (parent, args) => {
      const newReview = {
        episode: args.episode,
        stars: args.review.stars,
        commentary: args.review.commentary
      };
      reviews.push(newReview);
      return newReview;
    },
    
    updateHuman: (parent, args) => {
      const human = data.humans.find(h => h.id === args.id);
      if (human) {
        human.name = args.name;
        return human;
      }
      return null;
    },
    
    deleteReview: (parent, args) => {
      const index = reviews.findIndex(r => r.episode === args.episode);
      if (index > -1) {
        reviews.splice(index, 1);
        return true;
      }
      return false;
    }
  },
  
  Character: {
    __resolveType(obj) {
      if (obj.homePlanet) {
        return 'Human';
      }
      if (obj.primaryFunction) {
        return 'Droid';
      }
      return null;
    },
    
    friends: (parent) => {
      if (!parent.friendIds) return [];
      return parent.friendIds.map(id => {
        const human = data.humans.find(h => h.id === id);
        if (human) return human;
        return data.droids.find(d => d.id === id);
      });
    }
  },
  
  SearchResult: {
    __resolveType(obj) {
      if (obj.homePlanet) return 'Human';
      if (obj.primaryFunction) return 'Droid';
      if (obj.length) return 'Starship';
      return null;
    }
  },
  
  Human: {
    friends: (parent) => {
      if (!parent.friendIds) return [];
      return parent.friendIds.map(id => {
        const human = data.humans.find(h => h.id === id);
        if (human) return human;
        return data.droids.find(d => d.id === id);
      });
    }
  },
  
  Droid: {
    friends: (parent) => {
      if (!parent.friendIds) return [];
      return parent.friendIds.map(id => {
        const human = data.humans.find(h => h.id === id);
        if (human) return human;
        return data.droids.find(d => d.id === id);
      });
    }
  }
};