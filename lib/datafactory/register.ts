import { request, expect } from "@playwright/test";

export async function registerUser(email: string, password: string) {
  const apiURL = "https://api.practicesoftwaretesting.com";
  const createRequestContext = await request.newContext();

  try {
    const response = await createRequestContext.post(
      apiURL + "/users/register",
      {
        data: {
          first_name: "test",
          last_name: "testLastname",
          dob: "1994-12-23",
          phone: "1254578549",
          email: email,
          password: password,
          address: {
            street: "testing street",
            city: "New York",
            state: "New York",
            country: "US",
            postal_code: "55555",
          },
        },
      }
    );

    expect(response.status()).toBe(201);
    return response;
  } finally {
    await createRequestContext.dispose();
  }
}
