import {test , expect} from '@playwright/test';

/*
request is a fixture in playwright that allows you to make HTTP requests.
*/
test('Post API Test', async ({request}) => {

    /*
    Use await whenever the command is returning a promise. 
    This ensures that the code waits for the promise to resolve
     before moving on to the next line. 
     In this case, we are awaiting the response from the POST request 
     to ensure we have the data before trying to log it.
    */

     /*
     Post
     Input - URL, body (data), headers, query params
     Output - status code, status text, headers, body (data)
     */
    const authdata= {
        username: 'admin',
        password: 'password'
    }
    const resp = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'foo',
            body: 'bar',
            userId: 1
        },
        headers:{
            'Content-type': 'application/json; charset=UTF-8'
        }
    });
    
    const respjson = await resp.json();
 
    //Get the resp as JSON
    console.log(await resp.json());

    //Get the resp headers
    console.log(await resp.headers());

    console.log(await resp.headersArray());


    //Get the resp status
    console.log(await resp.status());
    console.log(await resp.statusText());
    expect(await resp.statusText()).toBe('Created');

    /*
    For Post - 201
        For Get - 200
    */
     expect(resp.status()).toBe(201);
     //expect(resp.status()).toBe(201);
     //

    
        expect(respjson.title).toContain('foo');
        expect(respjson.body).toContain('bar');
     expect(respjson).toHaveProperty('userId',1);
     expect(respjson.token).not.toBeNull();
      

})