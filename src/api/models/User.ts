/**
 * TypeScript interface that mirrors the API's User resource.
 * When the API contract changes, update here first — TypeScript
 * will flag every broken usage across the entire framework.
 */
export interface Address {
  street:  string;
  suite:   string;
  city:    string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

export interface Company {
  name:        string;
  catchPhrase: string;
  bs:          string;
}

export interface User {
  id:       number;
  name:     string;
  username: string;
  email:    string;
  address:  Address;
  phone:    string;
  website:  string;
  company:  Company;
}

// Used when creating — id is assigned by the server
export type CreateUserPayload = Omit<User, 'id'>;
export type UpdateUserPayload = Partial<CreateUserPayload>;
