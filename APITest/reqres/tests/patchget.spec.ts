import { test, expect } from '@playwright/test';

test('ReqRes PATCH API Test', async ({ request }) => {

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

    const patchResponse = await request.patch(
        `https://reqres.in/api/users/${userId}`,
        {
            data: {
                name: "John Updated",
                job: "Senior QA Engineer"
            },
            headers: {
                'x-api-key': API_KEY  
            }
        }
    );

    const patchRespJson = await patchResponse.json();
    console.log("Patched Response:", patchRespJson);
    console.log("Patched Status:", patchResponse.status());

    expect(patchResponse.status()).toBe(200);
    expect(patchRespJson.name).toBe("John Updated");
    expect(patchRespJson.job).toBe("Senior QA Engineer");

    const getResp= await request.get(`https://reqres.in/api/users/${userId}`,
        {
           
            headers: {
                'x-api-key': API_KEY  
            }
        }
    );

    const getRespJson = getResp.json()
    expect(getResp.status()).toBe(200);
    expect(patchRespJson.name).toBe("John Updated");
    expect(patchRespJson.job).toBe("Senior QA Engineer");

});