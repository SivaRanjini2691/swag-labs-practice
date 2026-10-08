import { expect, test } from "@playwright/test";

test("Put - update the booking information", async ({ request }) => {
  const authPayload = {
    username: "admin",
    password: "password123",
  };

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

  const updateBookingPayload = {
    firstname: "API",
    lastname: "Testing",
    totalprice: 100,
    depositpaid: true,
    bookingdates: {
      checkin: "2018-01-01",
      checkout: "2019-01-01",
    },
    additionalneeds: "lunch",
  };

  //POST - create token 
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

  /*
  console.log("status ", status);
  console.log("statusText ", statusText);
  // console.log("responseBody ",responseBody);
  console.log("response Json Body ", responseJsonBody);
  */

  expect(responseJsonBody.token).not.toBeNull();
  const token = responseJsonBody.token;
  console.log("token" ,token)

  //POST - Create booking
  const responseBooking = await request.post(
    "https://restful-booker.herokuapp.com/booking",
    {
      headers: {
        "Content-Type": "application/json",
      },
      data: createBookingPayload,
    },
  );

  //get the status code
  const createstatus = responseBooking.status();
  //get the status text
  const createstatusText = responseBooking.statusText();
  //get the response body - (buffered response)
  // const responseBody = response.body();
  //get the respone as json Body
  const responseBookingJsonBody = await responseBooking.json();

  console.log("status ", status);
  console.log("statusText ", statusText);
  // console.log("responseBody ",responseBody);
  console.log("response Json Body ", responseBookingJsonBody);

  //Assertion on status
  expect(createstatus).toBe(200);
  expect(createstatusText).toBe("OK");
  expect(responseBooking.ok()).toBeTruthy();

  expect(responseBookingJsonBody.bookingid).not.toBeNull();
  expect(responseBookingJsonBody.booking.firstname).toBe(
    createBookingPayload.firstname,
  );

  const bookingID = responseBookingJsonBody.bookingid;
  console.log("booking id ",bookingID);


  //PUT - updating the current booking
  const responseUpdateBooking = await request.put(
    "https://restful-booker.herokuapp.com/booking/" + bookingID,
    {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Cookie": "token="+token
      },
      data: updateBookingPayload,
    },
  );

  //get the status code
  const createPUTstatus = responseUpdateBooking.status();
  //get the status text
  const createPUTstatusText = responseUpdateBooking.statusText();
  //get the response body - (buffered response)
  // const responseBody = response.body();
  //get the respone as json Body
  const responseUpdateBookingJsonBody = await responseUpdateBooking.json();

  console.log("createPUTstatus ", createPUTstatus);
  console.log("createPUTstatusText ", createPUTstatusText);
  // console.log("responseBody ",responseBody);
  console.log("response Json Body ", responseUpdateBookingJsonBody);

  //Assertion on status
  expect(createPUTstatus).toBe(200);
  expect(responseUpdateBookingJsonBody.firstname).toBe(
    updateBookingPayload.firstname,
  );


});
