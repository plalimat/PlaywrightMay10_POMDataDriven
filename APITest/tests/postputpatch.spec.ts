import { test, expect } from '@playwright/test';

test('Post API Test', async ({ request }) => {

    const postdata = {
        firstname: "John",
        lastname: "Doe",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
            checkin: "2024-01-01",
            checkout: "2024-01-05"
        },
        additionalneeds: "Breakfast"
    };

    const resp = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            data: postdata,
            headers: {
                'Content-type': 'application/json' 
            }
        }
    );

    // Get JSON once
    const respjson = await resp.json();

    const authtoken = respjson.token;
    console.log("Auth Token:", authtoken);

    const bookingID = respjson.bookingid;
    console.log("Booking ID:", bookingID);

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
        checkin: "2024-01-01",
        checkout: "2024-01-05"
    });

    expect(respjson.booking.additionalneeds).toBe('Breakfast');


    const authdata = {
        "username": "admin",
        "password": "password123"
    }
    const authresp = await request.post('https://restful-booker.herokuapp.com/auth', {
        data: authdata,
        headers: {
            'Content-type': 'application/json'
        }
    });

    const authrespjson = await authresp.json();
    console.log("Auth Response JSON:", authrespjson);

    const token = authrespjson.token;
    console.log("Auth Token:", token);

     expect(token).not.toBeNull();

    const updated_authdata = {
        firstname: "John_upd",
        lastname: "Doe_upd",
        totalprice: 1001,
        depositpaid: true,
        bookingdates: {
            checkin: "2024-01-01",
            checkout: "2024-01-05"
        },
        additionalneeds: "Breakfast"
    };

    const updatedresponse = await request.put('https://restful-booker.herokuapp.com/booking/' + bookingID , 
   
    {
           data: updated_authdata,
            headers: {
                'Content-type': 'application/json' ,
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            }

    } )

     const updrespjson = await updatedresponse.json();
     console.log("Updated Response JSON:", updrespjson);

     expect(updrespjson.firstname).toBe('John_upd');
     expect(updrespjson.lastname).toBe('Doe_upd');
     expect(updatedresponse.status()).toBe(200);

     /*
     For patch sample api is given below
     */

        const patch_authdata = {
        firstname: "John_patch",
        lastname: "Doe_patch",
        totalprice: 3000 
    
    };

    const patchresponse = await request.patch('https://restful-booker.herokuapp.com/booking/' + bookingID , 
   
    {
           data: patch_authdata,
            headers: {
                'Content-type': 'application/json' ,
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            }

    } )

     const patchjson = await patchresponse.json();
     console.log("Patch Response JSON:", patchjson);

     expect(patchjson.firstname).toBe('John_patch');
     expect(patchjson.lastname).toBe('Doe_patch');
     expect(patchjson.totalprice).toBe(3000);
     expect(patchresponse.status()).toBe(200);
});