function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface UserData {
  title: string;
  name: string;
  email: string;
  password: string;
  birth_date: string;
  birth_month: string;
  birth_year: string;
  first_name: string;
  last_name: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
}

export class UserFactory {
  static generate(): UserData {
    const titles = ['Mr', 'Mrs', 'Miss', 'Ms'];
    const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'Alex', 'Sam', 'Jordan', 'Taylor'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const title = randomItem(titles);
    const firstName = randomItem(firstNames);
    const lastName = randomItem(lastNames);
    const fullName = `${title} ${firstName} ${lastName}`;

    const timestamp = Date.now();
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${timestamp}@test.com`;
    const password = `Pass${Math.floor(Math.random() * 1000)}!`;

    const birthYear = Math.floor(Math.random() * (1990 - 1970 + 1)) + 1970;
    const birthMonth = randomItem(months);
    const birthDate = Math.floor(Math.random() * 28) + 1;

    const address1 = `${Math.floor(Math.random() * 999)} Random Street`;
    const address2 = `Apt ${Math.floor(Math.random() * 100)}`;
    const zipcode = Math.floor(90000 + Math.random() * 9999).toString();
    
    const mobile = `555-${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`;

    return {
      title,
      name: fullName,
      email,
      password,
      birth_date: birthDate.toString(),
      birth_month: birthMonth,
      birth_year: birthYear.toString(),
      first_name: firstName,
      last_name: lastName,
      company: `${lastName} Corp`,
      address1,
      address2,
      country: 'United States',
      zipcode,
      state: 'California',
      city: 'Los Angeles',
      mobile_number: mobile
    };
  }
}