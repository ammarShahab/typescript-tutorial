//! 14. Conditional Type

// In TypeScript, conditional type is used to assign a type of the variable based on the condition.

// ? Syntax (commented due to showing error)
// type a = Type extends anotherType ? TrueType : FalseType;

// Explain the Syntax:
/* 
- Type extends anotherType evaluates first
- is 'Type' is match with anotherType will set the variable "TrueType" nor "FalseType"
- the extends keyword checks that "Type" contains same as "anotherType" i.e Type has all required properties of anotherType, with compatible types.
*/

// Basic example
type Car = {
  name: string;
  model: number;
  year: number;
};

type Name = {
  name: string;
};

type CarName = Car extends Name ? object : never;

const carName: CarName = { name: "Ford" };
// Here Car matches all property of Name type which is {name: string}
console.log("Basic example without using Generics or Constraints: ", carName);

// ? 14.a Generic conditional type

// Example-1:

type IsString<T> = T extends string ? string : any;

let a: IsString<string> = "Hello";
let b: IsString<boolean> = false;
let c: IsString<"arham"> = "Arham";

console.log("Generic Conditional Type: ", a, b, c);

// Example-2:
type IsNumArray<T> = T extends number[] ? number : string;

let num1: IsNumArray<number[]> = 9;
let string_1: IsNumArray<string> = "Generic Condiotional";
// let bool: IsNumArray<boolean[]> = true; //Type 'boolean' is not assignable to type 'string'.

console.log("Generic Conditional type: ", num1, string_1);

// ? 14.b Conditional type with Unions
// Conditional types are particularly useful with the Union types, where they are automatically distributed with all the Union members

// Example_1.a: When used with a union type, it applies to each member of the union

type toArray<T> = T extends any ? T[] : any;

type StringOrNumber = toArray<string | number>;

let arrays_1: StringOrNumber = [5, 9, 8];
let arrays_2: StringOrNumber = ["Rahim", "Karim", "Jashim"];
// let arrays_3: StringOrNumber = [true, false, true]; // Type 'boolean' is not assignable to type 'string | number'.
// let normalData: StringOrNumber = "Rahim"; //Type 'string' is not assignable to type 'StringOrNumber'.

console.log("Condiotional type with Union: ", arrays_1, arrays_2);

// Example_1.b: Use case

type AddPrefix<T> = T extends string ? `Prefix-${T}` : never;

type Color = "Red" | "Green" | 404;

const Prefixed: AddPrefix<Color> = "Prefix-Green";
const Prefixed_2: AddPrefix<Color> = "Prefix-Red";
// const Prefixed_3: AddPrefix<Color> = 404; //Type '404' is not assignable to type '"Prefix-Red" | "Prefix-Green"'.

// Example_1.c: Extracting string (same as Example_1.b but in different angle)

type ExtractString<T> = T extends string ? T : never;

type StringOnly = ExtractString<string | number | "123" | boolean>;

let extractString_1: StringOnly = "Adbab"; //Allowed
// let extractString_2: StringOnly = true; //Type 'number' is not assignable to type 'string'.
// let extractString_3: StringOnly = 123; //Type 'number' is not assignable to type 'string'.
// let extractString_4: StringOnly = {}; //Type '{}' is not assignable to type 'string'.

// ? Alternate way of upper example using Built in conditional types (Using Utility types)
// Extract<T, U> - Extracts types from T that are assignable to U
type ExtractStringFromMultiData = Extract<string | number | boolean, string>;

const OnlyString: ExtractStringFromMultiData = "Naziha";
// const OnlyString_1: ExtractStringFromMultiData = 123;//Type 'number' is not assignable to type 'string'.

// ? Others built in conditional types (Using Utility types)

// Exclude<T, U> - Excludes types from T that are assignable to U
type RemoveStringFromMultiData = Exclude<string | number | boolean, string>;
const NoString: RemoveStringFromMultiData = 123;
const NoString_1: RemoveStringFromMultiData = true;
// const NoString_2: RemoveStringFromMultiData = "Rashid Khan";//Type '"Rashid Khan"' is not assignable to type 'RemoveStringFromMultiData'.

// NonNullable - Remove null and undefined type
type NotNull = NonNullable<string | null | undefined>;
const RemoveNulls: NotNull = "Akhand";
// const RemoveNulls_1: NotNull = undefined;
// const RemoveNulls_2: NotNull = null;

// Parameters - Extract the type of a function parameter
type Params = Parameters<(a: string, b: number) => void>;

type Param1 = Params[0]; // string
type Param2 = Params[1]; // number

// ReturnType - Extract the return type of a function parameter
type Return = ReturnType<() => string>;

// Example_1.d.i
function SayName(params: string): Return {
  return params;
}

console.log("Example of ReturnType: ", SayName("Akib Javed"));
// console.log("Example of ReturnType: ", SayName(9));//Argument of type 'number' is not assignable to parameter of type 'string'.

// Example_1.d.ii

// Define the input shape
type ProfileInput = {
  username: string;
  score: number;
};

// Accepting a single object argument using destructuring. here destructuring is the main logic. Without destructuring it will show error. Using destructuring always send one parameter from the function using ReturnType.
function buildProfile({ username, score }: ProfileInput) {
  return {
    username,
    score,
    tier: score >= 100 ? "pro" : "beginner",
  };
}

// Infer the full Profile type (includes username, score, and tier)
type Profile = ReturnType<typeof buildProfile>;

// Create an input object and pass it directly
const profileInput_1: ProfileInput = {
  username: "Salim Shakur",
  score: 155,
};

const Profile_1: Profile = buildProfile(profileInput_1);

// Or pass an inline object directly:
const Profile_2: Profile = buildProfile({
  username: "Ziaul Hasan",
  score: 85,
});

console.log(Profile_1); // { username: "Salim Shakur", score: 155, tier: "pro" }
console.log(Profile_2); // { username: "Ziaul Hasan", score: 85, tier: "beginner" }

// ? 14.c Conditional type with infer
// Think as infer "pattern matches with captured group". TypeScript tells that if match the types of a certain shape capture the piece of that shape and give it a name. In a One-Sentence Version, infer lets you say to TypeScript: "If this type looks like Array<something>, call that something X so I can use it."

// The Analogy: A Funnel
// Imagine pouring a type through a funnel that has a specific shape:
/* 
Type: string[]
      ↓
Funnel: Array<infer X>   ← "If it's an array, catch whatever is inside"
      ↓
Captured: X = string 
*/

// Example_1:
type ArrayFruits<T> = T extends Array<infer X> ? X : never;

const apple: ArrayFruits<string[]> = "Apple";
const num_1: ArrayFruits<number[]> = 9;
// const num_2: ArrayFruits<number> = 5; //Type '5' is not assignable to type 'never'.

// ? 14.d Constraints conditional type

// Generics are used for reusable type. But if you want to reuse them for specific data type like number, array etc add constraints with genrics type.

// Syntax:
// type Constraint<T extends T1 | T2> = T extends Type1 ? Type1 : Type2;

// Example_1:
type NumberOrString<T extends number | string> = T extends number
  ? number
  : string;

const number: NumberOrString<number> = 5;
const string: NumberOrString<string> = "5";
// const boolean: NumberOrString<boolean> = true; //Type 'boolean' does not satisfy the constraint 'string | number'

console.log("Constraints conditional type: ", number, string);
