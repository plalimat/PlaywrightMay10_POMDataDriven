import { test, expect } from '@playwright/test';

test('ReqRes GET API Test', async ({ request }) => {

    const API_KEY = 'free_user_3CtHV9dwZHvOndfTjEcuf45rP1v';

    const URL = 'https://reqres.in/api/users?page=2';

    const getresp = await request.get(
        URL  ,
        {
            
            headers: {
                'x-api-key': API_KEY  
            }
        }
    );

    const respJson = await getresp.json();

    console.log("Response:", respJson);
    console.log("Status:", getresp.status());

    expect(respJson).toHaveProperty('page');
    expect(respJson).toHaveProperty('data');
    expect(Array.isArray(respJson.data)).toBeTruthy();

    expect(respJson.page).toBe(2);
    expect(respJson.per_page).toBeGreaterThan(0);
    expect(respJson.total_pages).toBeGreaterThan(0);

    expect(getresp.status()).toBe(200);

    respJson.data.forEach((user: any) => {
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('first_name');
    expect(user).toHaveProperty('last_name');
    expect(user.email).toContain('@');
});
  
    
});