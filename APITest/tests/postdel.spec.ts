import { test, expect } from '@playwright/test';

test('Post API Test', async ({ request }) => {

    const postdata = {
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

    const URL = 'https://restful-booker.herokuapp.com/booking';
 

    const resp = await request.post(
        URL,
        {
            data: postdata,
            headers: {
                'Content-type': 'application/json' 
            }
        }
    );

    // Get JSON once
    const respjson = await resp.json();

    
 

    const bookingID = respjson.bookingid;
    console.log("Booking ID:", bookingID);

    console.log("Response JSON:", respjson);

    //Correct status checks
    console.log(await resp.status());
    console.log(await resp.statusText());

    expect(resp.status()).toBe(200);
    expect(await resp.statusText()).toBe('OK');

    const authResp = await request.post(
       'https://restful-booker.herokuapp.com/auth',
        {
            data: {
                username: "admin",
                password: "password123"
            }
        }
    );

    const authJson = await authResp.json();
    const authtoken = authJson.token;

    console.log("Auth Token:", authtoken);

    /* No need of any data as we are going to delete the booking created by us. 
    Just need to pass the booking ID in the URL and auth token in the header */

    const del_request = await request.delete(URL + '/' + bookingID, {
        headers: {
            'Content-type': 'application/json',
            'Cookie': `token=${authtoken}`
        }

        });

        /*
        REmember the response will not be in JSON format as we are deleting the data. It will be in text format. 
        So we need to use text() method instead of json() method to get the response.  
        */
    
   const del_text = await del_request.text();
    console.log("Delete Response text:", del_text);

    console.log("Delete json status is: ",del_request.status());

    console.log("Delete json status text is: ",del_request.statusText());

    expect(del_request.status()).toBe(201);
    
    
    });




    