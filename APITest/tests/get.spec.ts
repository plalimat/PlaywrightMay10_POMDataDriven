import {test , expect} from '@playwright/test';

test('Get API Test', async ({request}) => {

    /*
    Use await whenever the command is returning a promise. 
    This ensures that the code waits for the promise to resolve
     before moving on to the next line. 
     In this case, we are awaiting the response from the GET request 
     to ensure we have the data before trying to log it.
    */

    const resp = await request.get('https://jsonplaceholder.typicode.com/posts/1');


    const respjson = await resp.json();
    //Get the resp as JSON
    console.log(await resp.json());

    //Get the resp headers
    console.log(await resp.headers());

    console.log(await resp.headersArray());


    //Get the resp status
    console.log(await resp.status());
    console.log(await resp.statusText());
    expect(await resp.statusText()).toBe('OK');

     expect(resp.status()).toBe(200);
     //expect(resp.status()).toBe(201);
     //

     expect(respjson).toHaveProperty('id',1);
     expect(respjson.title).toContain('sunt aut');
     expect(respjson.body).toContain('quia et suscipit');
     expect(respjson).toHaveProperty('userId',1);

})