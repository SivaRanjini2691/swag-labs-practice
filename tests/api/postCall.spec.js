import { expect, test } from "@playwright/test";

test.skip("Post - Auth token generation", async ({ request }) => {
  const authPayload = {
    username: "admin",
    password: "password123",
  };

  const response = await request.post(
    "https://restful-booker.herokuapp.com/auth",
    {
      headers: {
        "Content-Type": "application/json",
      },
      data: authPayload,
    },
  );

  //get the status code
  const status = response.status();
  //get the status text
  const statusText = response.statusText();
  //get the response body - (buffered response)
  // const responseBody = response.body();
  //get the respone as json Body
  const responseJsonBody = await response.json();

  console.log("status ", status);
  console.log("statusText ", statusText);
  // console.log("responseBody ",responseBody);
  console.log("response Json Body ", responseJsonBody);

  expect(responseJsonBody.token).not.toBeNull();
});

test("Post - Create booking", async ({ request }) => {
  const createBookingPayload = {
    firstname: "Playwright",
    lastname: "Automation",
    totalprice: 123,
    depositpaid: false,
    bookingdates: {
      checkin: "2018-01-01",
      checkout: "2019-01-01",
    },
    additionalneeds: "Breakfast",
  };

  const response = await request.post(
    "https://restful-booker.herokuapp.com/booking",
    {
      headers: {
        "Content-Type": "application/json",
      },
      data: createBookingPayload,
    },
  );

  //get the status code
  const status = response.status();
  //get the status text
  const statusText = response.statusText();
  //get the response body - (buffered response)
  // const responseBody = response.body();
  //get the respone as json Body
  const responseJsonBody = await response.json();

  console.log("status ", status);
  console.log("statusText ", statusText);
  // console.log("responseBody ",responseBody);
  console.log("response Json Body ", responseJsonBody);

  expect(responseJsonBody.bookingid).not.toBeNull();
  expect(responseJsonBody.booking.firstname).toBe(createBookingPayload.firstname);
});
