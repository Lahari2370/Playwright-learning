# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PomLoginpage.spec.js >> Pom Loginpage
- Location: tests\PomLoginpage.spec.js:5:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - text:             
  - navigation [ref=f3e2]:
    - generic [ref=f3e3]:
      - link "PRODUCT STORE" [ref=f3e4] [cursor=pointer]:
        - /url: index.html
      - list [ref=f3e7]:
        - listitem [ref=f3e8]:
          - link "Home (current)" [ref=f3e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=f3e10]: (current)
        - listitem [ref=f3e11]:
          - link "Contact" [ref=f3e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e13]:
          - link "About us" [ref=f3e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e15]:
          - link "Cart" [ref=f3e16] [cursor=pointer]:
            - /url: "#"
        - listitem
        - listitem [ref=f3e17]:
          - link "Log out" [ref=f3e18] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e19]:
          - link "Welcome pavanol" [ref=f3e20] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=f3e22]:
    - generic [ref=f3e23]:
      - heading "Products" [level=2] [ref=f3e24]
      - table [ref=f3e26]:
        - rowgroup [ref=f3e27]:
          - row [ref=f3e28]:
            - columnheader "Pic" [ref=f3e29]
            - columnheader "Title" [ref=f3e30]
            - columnheader "Price" [ref=f3e31]
            - columnheader "x" [ref=f3e32]
        - rowgroup [ref=f3e33]:
          - row [ref=f3e34]:
            - cell [ref=f3e35]
            - cell "Sony vaio i5" [ref=f3e37]
            - cell "790" [ref=f3e38]
            - cell [ref=f3e39]:
              - link "Delete" [ref=f3e40] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e41]:
            - cell [ref=f3e42]
            - cell "Samsung galaxy s6" [ref=f3e44]
            - cell "360" [ref=f3e45]
            - cell [ref=f3e46]:
              - link "Delete" [ref=f3e47] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e48]:
            - cell [ref=f3e49]
            - cell "Sony vaio i5" [ref=f3e51]
            - cell "790" [ref=f3e52]
            - cell [ref=f3e53]:
              - link "Delete" [ref=f3e54] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e55]:
            - cell [ref=f3e56]
            - cell "Sony vaio i5" [ref=f3e58]
            - cell "790" [ref=f3e59]
            - cell [ref=f3e60]:
              - link "Delete" [ref=f3e61] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e62]:
            - cell [ref=f3e63]
            - cell "Samsung galaxy s6" [ref=f3e65]
            - cell "360" [ref=f3e66]
            - cell [ref=f3e67]:
              - link "Delete" [ref=f3e68] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e69]:
            - cell [ref=f3e70]
            - cell "Sony vaio i5" [ref=f3e72]
            - cell "790" [ref=f3e73]
            - cell [ref=f3e74]:
              - link "Delete" [ref=f3e75] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e76]:
            - cell [ref=f3e77]
            - cell "Samsung galaxy s6" [ref=f3e79]
            - cell "360" [ref=f3e80]
            - cell [ref=f3e81]:
              - link "Delete" [ref=f3e82] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e83]:
            - cell [ref=f3e84]
            - cell "Sony vaio i5" [ref=f3e86]
            - cell "790" [ref=f3e87]
            - cell [ref=f3e88]:
              - link "Delete" [ref=f3e89] [cursor=pointer]:
                - /url: "#"
          - row [ref=f3e90]:
            - cell [ref=f3e91]
            - cell "Sony vaio i5" [ref=f3e93]
            - cell "790" [ref=f3e94]
            - cell [ref=f3e95]:
              - link "Delete" [ref=f3e96] [cursor=pointer]:
                - /url: "#"
    - generic [ref=f3e97]:
      - heading "Total" [level=2] [ref=f3e98]
      - heading "5820" [level=3] [ref=f3e101]
      - button "Place Order" [ref=f3e102]
  - generic [ref=f3e104]:
    - generic [ref=f3e107]:
      - heading "About Us" [level=4] [ref=f3e108]
      - paragraph [ref=f3e109]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f3e112]:
      - heading "Get in Touch" [level=4] [ref=f3e113]
      - paragraph [ref=f3e114]: "Address: 2390 El Camino Real"
      - paragraph [ref=f3e115]: "Phone: +440 123456"
      - paragraph [ref=f3e116]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f3e120]
  - contentinfo [ref=f3e122]:
    - paragraph [ref=f3e123]: Copyright © Product Store
```

# Test source

```ts
  1  | const {test,expect}=require("@playwright/test");
  2  | const { Loginpage } = require('../pages/Loginpage');
  3  | const { Homepage } = require('../pages/Homepage');
  4  | const { Cartpage } = require('../pages/Cartpage');
  5  | test("Pom Loginpage",async ({page})=> {
  6  | 
  7  |     //Loginpage
  8  |     const Login = new Loginpage(page);
  9  |     await Login.gotoLoginpage();
  10 |     await Login.login("pavanol", "test@123")
  11 |     await page.waitForTimeout(5000);
  12 | 
  13 | 
  14 | //Homepage
  15 | 
  16 |     const home = new Homepage(page);
  17 |     await home.AddProductToCart("Sony vaio i5");
  18 |     await page.waitForTimeout(5000);
  19 |     await home.GoToCart();
  20 | 
  21 | //Cartpage
  22 |     const Cart = new Cartpage(page);
  23 |     await page.waitForTimeout(5000);
  24 |     const status = await Cart.CheckProduct("Sony vaio i5");
> 25 |    expect(status).toBe(false);
     |                   ^ Error: expect(received).toBe(expected) // Object.is equality
  26 | })
  27 | 
```