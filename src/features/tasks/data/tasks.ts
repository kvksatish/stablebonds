import { faker } from '@faker-js/faker'

// Set a fixed seed for consistent data generation
faker.seed(12345)

const bondNames = [
  'US Treasury 10Y', 'US Treasury 2Y', 'US Treasury 5Y', 'US Treasury 30Y',
  'Apple Corp 2030', 'Apple Corp 2028', 'Microsoft Bond 2028', 'Microsoft Bond 2032',
  'JP Morgan Senior Notes', 'Goldman Sachs 2029', 'Amazon Corp 2031',
  'Google Parent 2027', 'Meta Platforms 2030', 'Tesla Inc 2026',
  'NYC Municipal 2029', 'California GO 2031', 'Texas Water Auth 2028',
  'Florida Turnpike 2030', 'Illinois GO 2027', 'NY MTA Revenue 2033',
  'Berkshire Hathaway 2029', 'Johnson & Johnson 2031', 'Pfizer Inc 2028',
  'Walmart Corp 2030', 'Coca-Cola 2027', 'PepsiCo Inc 2029',
  'Procter & Gamble 2031', 'Disney Corp 2028', 'Nike Inc 2030',
  'Visa Inc 2032', 'Mastercard 2029', 'Bank of America 2031',
  'Wells Fargo 2028', 'Citigroup 2030', 'Morgan Stanley 2027',
  'Intel Corp 2029', 'Nvidia Corp 2031', 'AMD Inc 2028',
  'Salesforce 2030', 'Oracle Corp 2027', 'IBM Corp 2029',
  'AT&T Inc 2031', 'Verizon Comm 2028', 'T-Mobile 2030',
  'Chevron Corp 2032', 'ExxonMobil 2029', 'Shell Intl 2031',
  'BP Capital 2028', 'TotalEnergies 2030', 'ConocoPhillips 2027',
]

export const tasks = Array.from({ length: 100 }, (_, i) => {
  const statuses = [
    'todo',
    'in progress',
    'done',
    'canceled',
    'backlog',
  ] as const
  const labels = ['bug', 'feature', 'documentation'] as const
  const priorities = ['low', 'medium', 'high'] as const

  return {
    id: `BOND-${faker.number.int({ min: 1000, max: 9999 })}`,
    title: bondNames[i % bondNames.length],
    status: faker.helpers.arrayElement(statuses),
    label: faker.helpers.arrayElement(labels),
    priority: faker.helpers.arrayElement(priorities),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    assignee: faker.person.fullName(),
    description: faker.lorem.paragraph({ min: 1, max: 3 }),
    dueDate: faker.date.future(),
  }
})
