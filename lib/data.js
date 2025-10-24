export const data = {
    humans: [
      {
        id: '1000',
        name: 'Luke Skywalker',
        friendIds: ['1002', '1003', '2000', '2001'],
        appearsIn: ['NEWHOPE', 'EMPIRE', 'JEDI'],
        height: 1.72,
        mass: 77,
        homePlanet: 'Tatooine'
      },
      {
        id: '1001',
        name: 'Darth Vader',
        friendIds: ['1004'],
        appearsIn: ['NEWHOPE', 'EMPIRE', 'JEDI'],
        height: 2.02,
        mass: 136,
        homePlanet: 'Tatooine'
      },
      {
        id: '1002',
        name: 'Han Solo',
        friendIds: ['1000', '1003', '2001'],
        appearsIn: ['NEWHOPE', 'EMPIRE', 'JEDI'],
        height: 1.8,
        mass: 80,
        homePlanet: null
      },
      {
        id: '1003',
        name: 'Leia Organa',
        friendIds: ['1000', '1002', '2000', '2001'],
        appearsIn: ['NEWHOPE', 'EMPIRE', 'JEDI'],
        height: 1.5,
        mass: 49,
        homePlanet: 'Alderaan'
      },
      {
        id: '1004',
        name: 'Wilhuff Tarkin',
        friendIds: ['1001'],
        appearsIn: ['NEWHOPE'],
        height: 1.8,
        mass: null,
        homePlanet: null
      }
    ],
    
    droids: [
      {
        id: '2000',
        name: 'C-3PO',
        friendIds: ['1000', '1002', '1003', '2001'],
        appearsIn: ['NEWHOPE', 'EMPIRE', 'JEDI'],
        primaryFunction: 'Protocol'
      },
      {
        id: '2001',
        name: 'R2-D2',
        friendIds: ['1000', '1002', '1003'],
        appearsIn: ['NEWHOPE', 'EMPIRE', 'JEDI'],
        primaryFunction: 'Astromech'
      }
    ],
    
    starships: [
      {
        id: '3000',
        name: 'Millennium Falcon',
        length: 34.37
      },
      {
        id: '3001',
        name: 'X-Wing',
        length: 12.5
      },
      {
        id: '3002',
        name: 'TIE Fighter',
        length: 6.4
      },
      {
        id: '3003',
        name: 'Imperial Shuttle',
        length: 20
      }
    ]
  };
  
  export const reviews = [
    {
      episode: 'NEWHOPE',
      stars: 5,
      commentary: 'This is a great movie!'
    },
    {
      episode: 'EMPIRE',
      stars: 5,
      commentary: 'The best one in the trilogy!'
    },
    {
      episode: 'JEDI',
      stars: 4,
      commentary: 'A fitting end to the trilogy.'
    }
  ];