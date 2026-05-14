import { test, expect } from '@playwright/test';

test('ReqRes Post and Put API Test', async ({ request }) => {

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

    const putResponse = await request.put(
        `https://reqres.in/api/users/${userId}`,
        {
            data: {
                name: "John UpdatedPut",
                job: "Senior QA EngineerPut"
            },
            headers: {
                'x-api-key': API_KEY  
            }
        }
    );

    const putRespJson = await putResponse.json();
    console.log("Put Response:", putRespJson);
    console.log("Put Status:", putResponse.status());

    expect(putResponse.status()).toBe(200);
    expect(putRespJson.name).toBe("John UpdatedPut");
    expect(putRespJson.job).toBe("Senior QA EngineerPut");

});