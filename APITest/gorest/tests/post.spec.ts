import {test , expect} from '@playwright/test';

test('GOREST APICASE STUDY', async({request}) => {
  
  const url = 'https://gorest.co.in/public/v2/users';

  const headers = {

    "Accept": "application/json",
    "Content-Type": "application/json",
    "Authorization": "Bearer e3f4c90617a62aeac7cb9624a3473dd324b6932cb4494be5175ee72b580a8baf"
} 

const payload = {

    "name": "John  MichaelX6",
     email: `john${Math.floor(Math.random() * 10000)}@gmail.com`, // template literals
    "gender": "male",
    "status": "active"

}

const response = await request.post(url, {
    headers: headers,
    data: payload
  });

  console.log(await response.json());

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  const userId = responseBody.id;

  expect(responseBody.name).toBe(payload.name);

  /*
  PATCH
  */

  /*
  Patch payload here
  */
 const patch_payload = {

    "name": "John  MichaelX6 updated" 
 }
 const patch_url = `${url}/${userId}`

const patch_response = await request.patch(patch_url, {
    headers: headers,
    data: patch_payload
  });



const patch_Respjson = await patch_response.json();
console.log("Patch response is : ", patch_Respjson);

const patch_userId = patch_Respjson.id;

expect(patch_response.status()).toBe(200);
expect(patch_Respjson.name).toBe(patch_payload.name);
/*

delete api
*/

//const delete_url = `${url}/${userId}`


const delete_response = await request.delete(patch_url, {
    headers: headers
    
  });



//const delete_Respjson = await delete_response.json();
console.log("Delete response is : ", delete_response);

expect(delete_response.status()).toBe(204);
 
});