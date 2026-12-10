//! 15. Mapped Types
// Mapped is creating a new type by transforming the properties of the existing type

// Basic Example

// Make the type optional
type User = {
  name: string;
  age: number;
  email: string;
};

type UserType = {
  [P in keyof User]?: User[P];
};

const user1: UserType = {
  name: "Adil",
  // age: 55,
  // email: "example@gamil.com",
};

// Make the type readonly

type ReadonlyUser = {
  readonly [P in keyof User]: User[P];
};

const user2: ReadonlyUser = {
  name: "Adnan",
  age: 55,
  email: "example@gamil.com",
};

// user2.name = "Fahim"; //Cannot assign to 'name' because it is a read-only property.

// ? 15.a Built in Mapped Types or Utility types (Builtin Mapped types are called utility types)

interface Person {
  id: number;
  name: string;
  email: string;
  isAdmin: boolean;
}
// i. Pick
type Personnel = Pick<Person, "name" | "email">;

const person2: Personnel = {
  name: "Tanim",
  email: "person2@example.com",
  // isAdmin: 55, //Object literal may only specify known properties, and 'isAdmin' does not exist in type 'Personnel'.
};

// ii. Omit
type OmitPerson = Omit<Person, "email">;

const person4: OmitPerson = {
  id: 56333,
  name: "Amit",
  isAdmin: false,
  // email: "amit@example.com", //Object literal may only specify known properties, and 'email' does not exist in type 'OmitPerson'.
};

// iii. Partial
type PartialPerson = Partial<Person>;

const person3: PartialPerson = { name: "Wahid", email: "person3@gmail.com" };

// iv. Readonly
type ReadonlyPerson = Readonly<Person>;

const person5: ReadonlyPerson = {
  id: 54566,
  name: "Ajit",
  email: "ajit@example.com",
  isAdmin: true,
};

// person5.name = "Josh";//Cannot assign to 'name' because it is a read-only property.

// v. Required
type RequiredPerson = Required<Person>;

const person6: RequiredPerson = {
  id: 545566,
  name: "Hatim",
  email: "hatim@example.com",
  isAdmin: false,
};

// ? 15.b Custom Mapped types
// Change all the type to custom type
interface Product {
  id: number;
  name: string;
  price: number;
}

// convert to custom types (string)
type Stringify<T> = {
  [P in keyof T]: string;
};

const product1: Stringify<Product> = {
  id: "987455",
  name: "Dove",
  price: "555",
};

// Modifying Property Modifiers

// modifying readonly
interface ApiData {
  readonly apiKey: string;
  readonly apiUrl: string;
  timeout?: number;
}

type RemoveReadonly<T> = {
  -readonly [P in keyof T]: T[P];
};

const product2: RemoveReadonly<ApiData> = {
  apiKey: "sk-sadfasf45",
  apiUrl: "chat-url/v1",
  timeout: 9,
};

//as the readonly removed now you can change the the readonly data
product2.apiKey = "sk-sadfasdsadfas87r5845";

// Modifying optional
type RemoveOptional<T> = {
  [P in keyof T]-?: T[P];
};

//commented as the timeout is missing it shows error "Property 'timeout' is missing in type '{ apiKey: string; apiUrl: string; }' but required in type 'RemoveOptional<ApiData>'.app7.ts(116, 3): 'timeout' is declared here."
/* const product3: RemoveOptional<ApiData> = {
  apiKey: "sk-asdf",
  apiUrl: "chat-gpt/v2",
}; */
