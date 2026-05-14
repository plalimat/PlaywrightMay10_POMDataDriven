import { test, expect } from '@playwright/test';

test('Post API Test', async ({ request }) => {

    const authdata = {
        firstname: "John",
        lastname: "Doe",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
            checkin: "2026-04-27",
            checkout: "2026-04-27"
        },
        additionalneeds: "Breakfast"
    };

    const resp = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            data: authdata,
            headers: {
                'Content-type': 'application/json'
            }
        }
    );

    // Get JSON once
    const respjson = await resp.json();

    const authtoken = respjson.token;
    console.log("Auth Token:", authtoken);

    console.log("Response JSON:", respjson);

    //Correct status checks
    console.log(await resp.status());
    console.log(await resp.statusText());

    expect(resp.status()).toBe(200);
    expect(await resp.statusText()).toBe('OK');

    // Correct validations
    expect(respjson.bookingid).not.toBeNull();

    expect(respjson.booking.firstname).toBe('John');
    expect(respjson.booking.lastname).toBe('Doe');

    expect(respjson.booking.bookingdates).toEqual({
        checkin: "2026-04-27",
        checkout: "2026-04-27"
    });

    expect(respjson.booking.additionalneeds).toBe('Breakfast');

});