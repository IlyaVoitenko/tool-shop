import { randomUUID } from "node:crypto";

export type RegisterUser = {
  firstName: string;
  lastName: string;
  birthDate: string;
  country: string;
  postalCode: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
  phone: string;
  email: string;
  password: string;
};

export function buildUser(overrides: Partial<RegisterUser> = {}): RegisterUser {
  return {
    firstName: "Test",
    lastName: "User",
    birthDate: "1995-05-20",
    country: "Germany",
    postalCode: "10115",
    houseNumber: "1",
    street: "Teststrasse",
    city: "Berlin",
    state: "Berlin",
    phone: "491511234567",
    email: `user-${randomUUID()}@example.com`,
    password: "Ab1@xyzq",
    ...overrides,
  };
}
export const userLoginData = {
  email: process.env.USER_EMAIL!,
  password: process.env.USER_PASSWORD!,
};
