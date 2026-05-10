import { test, expect } from '@playwright/test';

test('Post and Delete Booking', async ({ request ,page }) => {
    const postdata = {
        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }

    const resp = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: postdata,
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const respjson = await resp.json();
    console.log("Response JSON:", respjson);

    expect(resp.status()).toBe(200);
    expect(resp.statusText()).toBe('OK');

    const bookingID = respjson.bookingid;
    console.log("Booking ID:", bookingID);
    
    /*
    Template Literal (String Interpolation)
    */
    await page.goto(`https://restful-booker.herokuapp.com/booking/${bookingID}`);

    console.log("Booking details page loaded for booking ID:", bookingID);
    
    //await  page.pause();

    const getResp = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingID}`);

    const getRespJson = await getResp.json();
    console.log("GET Response JSON:", getRespJson);

    // const getresp_bookingid = getRespJson.bookingid;
    // console.log("GET Response Booking ID:", getresp_bookingid);

    // expect(getresp_bookingid).toBe(bookingID);

    expect(getResp.status()).toBe(200);
    console.log("GET request for booking details returned status 200");


});