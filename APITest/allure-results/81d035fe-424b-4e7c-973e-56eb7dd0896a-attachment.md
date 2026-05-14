# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: postput.spec.ts >> Post API Test
- Location: tests\postput.spec.ts:3:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'firstname')
```

# Test source

```ts
  3   | test('Post API Test', async ({ request }) => {
  4   | 
  5   |     const postdata = {
  6   |         firstname: "John",
  7   |         lastname: "Doe",
  8   |         totalprice: 1000,
  9   |         depositpaid: true,
  10  |         bookingdates: {
  11  |             checkin: "2024-01-01",
  12  |             checkout: "2024-01-05"
  13  |         },
  14  |         additionalneeds: "Breakfast"
  15  |     };
  16  | 
  17  |     const resp = await request.post(
  18  |         'https://restful-booker.herokuapp.com/booking',
  19  |         {
  20  |             data: postdata,
  21  |             headers: {
  22  |                 'Content-type': 'application/json' 
  23  |             }
  24  |         }
  25  |     );
  26  | 
  27  |     // Get JSON once
  28  |     const respjson = await resp.json();
  29  | 
  30  |     const authtoken = respjson.token;
  31  |     console.log("Auth Token:", authtoken);
  32  | 
  33  |     const bookingID = respjson.bookingid;
  34  |     console.log("Booking ID:", bookingID);
  35  | 
  36  |     console.log("Response JSON:", respjson);
  37  | 
  38  |     //Correct status checks
  39  |     console.log(await resp.status());
  40  |     console.log(await resp.statusText());
  41  | 
  42  |     expect(resp.status()).toBe(200);
  43  |     expect(await resp.statusText()).toBe('OK');
  44  | 
  45  |     // Correct validations
  46  |     expect(respjson.bookingid).not.toBeNull();
  47  | 
  48  |     expect(respjson.booking.firstname).toBe('John');
  49  |     expect(respjson.booking.lastname).toBe('Doe');
  50  | 
  51  |     expect(respjson.booking.bookingdates).toEqual({
  52  |         checkin: "2024-01-01",
  53  |         checkout: "2024-01-05"
  54  |     });
  55  | 
  56  |     expect(respjson.booking.additionalneeds).toBe('Breakfast');
  57  | 
  58  | 
  59  |     const authdata = {
  60  |         "username": "admin",
  61  |         "password": "password123"
  62  |     }
  63  |     const authresp = await request.post('https://restful-booker.herokuapp.com/auth', {
  64  |         data: authdata,
  65  |         headers: {
  66  |             'Content-type': 'application/json'
  67  |         }
  68  |     });
  69  | 
  70  |     const authrespjson = await authresp.json();
  71  |     console.log("Auth Response JSON:", authrespjson);
  72  | 
  73  |     const token = authrespjson.token;
  74  |     console.log("Auth Token:", token);
  75  | 
  76  |     const updated_authdata = {
  77  |         firstname: "John_upd",
  78  |         lastname: "Doe_upd",
  79  |         totalprice: 1001,
  80  |         depositpaid: true,
  81  |         bookingdates: {
  82  |             checkin: "2024-01-01",
  83  |             checkout: "2024-01-05"
  84  |         },
  85  |         additionalneeds: "Breakfast"
  86  |     };
  87  | 
  88  |     const updatedresponse = await request.put('https://restful-booker.herokuapp.com/booking/' + bookingID , 
  89  |    
  90  |     {
  91  |            data: updated_authdata,
  92  |             headers: {
  93  |                 'Content-type': 'application/json' ,
  94  |                 'Accept': 'application/json',
  95  |                 'Cookie': `token=${token}`
  96  |             }
  97  | 
  98  |     } )
  99  | 
  100 |      const updrespjson = await updatedresponse.json();
  101 |      console.log("Updated Response JSON:", updrespjson);
  102 | 
> 103 |      expect(updrespjson.booking.firstname).toBe('John_upd');
      |                                 ^ TypeError: Cannot read properties of undefined (reading 'firstname')
  104 |      expect(updrespjson.booking.lastname).toBe('Doe_upd');
  105 |      expect(updatedresponse.status()).toBe(200);
  106 | 
  107 | 
  108 | });
```