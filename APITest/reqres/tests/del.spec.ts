import { test, expect } from '@playwright/test';

test('ReqRes DELETE API Test', async ({ request }) => {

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

    const deleteResponse = await request.delete(
        `https://reqres.in/api/users/${userId}`,
        {
        
            headers: {
                'x-api-key': API_KEY  
            }
        }
    );

    console.log("Delete Response:", deleteResponse);
    /* no need to conver to json as delete response is empty */
    console.log("Deleted Status:", deleteResponse.status());

    expect(deleteResponse.status()).toBe(204);

});