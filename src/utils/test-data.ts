export interface TestUser {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  birth_date: string;
  birth_month: string;
  birth_year: string;
  firstname: string;
  lastname: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
}

/**
 * Generates a unique test user per run so parallel tests never collide
 * on Automation Exercise's shared public database.
 */
export function buildUniqueUser(overrides: Partial<TestUser> = {}): TestUser {
  const uniqueId = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  return {
    name: 'Storefront QA',
    email: `sfq_${uniqueId}@example.com`,
    password: 'QaTestPassword123!',
    title: 'Mr',
    birth_date: '15',
    birth_month: '6',
    birth_year: '2000',
    firstname: 'Soham',
    lastname: 'Tester',
    company: 'StorefrontQA',
    address1: '123 Test Street',
    address2: 'Suite 4',
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    zipcode: '400001',
    mobile_number: '9876543210',
    ...overrides,
  };
}
