import { test, expect } from '@playwright/test';

test('ReqRes POST API Test', async ({ request }) => {
    

    /*
    To generate the token
    */
    const API_KEY = 'free_user_3CtHV9dwZHvOndfTjEcuf45rP1v';

    const response = await request.post(
        'https://reqres.in/api/users',
        {
            data: {
                name: "John",
                job: "QA Engineer"
            },
            headers: {
                'x-api-key': API_KEY  
            }
        }
    );

    const respJson = await response.json();

    const userId = respJson.id;
    console.log("Created User ID:", userId);

    console.log("Response:", respJson);
    console.log("Status:", response.status());

    expect(response.status()).toBe(201);
    expect(respJson.name).toBe("John");
});