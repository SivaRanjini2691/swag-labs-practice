import { expect, test } from "@playwright/test";
import { exec } from "node:child_process";

test.skip("Get - Get All booking information", async ({ request }) => {

const response = await request.get("https://restful-booker.herokuapp.com/booking");

//get the status code
const status = response.status();
//get the status text
const statusText = response.statusText();
//get the response body - (buffered response)
const responseBody = response.body();
//get the respone as json Body
const responseJsonBody = await response.json();

console.log("status ",status);
console.log("statusText ",statusText);
console.log("responseBody ",responseBody);
console.log("response Json Body ",responseJsonBody);
});

test("Get - Get booking information by Ids", async ({ request }) => {

const response = await request.get("https://restful-booker.herokuapp.com/booking/174");

//get the status code
const status = response.status();
//get the status text
const statusText = response.statusText();
//get the response body - (buffered response)
const responseBody = response.body();
//get the respone as json Body
const responseJsonBody = await response.json();

console.log("status ",status);
console.log("statusText ",statusText);
// console.log("responseBody ",responseBody);
console.log("response Json Body ",responseJsonBody);

//Assertion on status
expect(status).toBe(200);
expect(statusText).toBe("OK");
expect(response.ok()).toBeTruthy();

//Assertion on response body
expect(responseJsonBody).toHaveProperty("firstname","Josh");
expect(responseJsonBody).toHaveProperty("lastname","Allen");
expect(responseJsonBody).toHaveProperty("totalprice",111);

});