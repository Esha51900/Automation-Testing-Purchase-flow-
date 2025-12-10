import{test,expect} from '@playwright/test';

test('purchase flow', async ({page})=>{

    // navigate to the page
    await page.goto(' https://www.saucedemo.com/')
    // check correct page is loaded
    await expect(page).toHaveURL('https://www.saucedemo.com/')

    // locate the username field
    const userName = page.getByPlaceholder('Username');
    // fill the username field
    await userName.fill('standard_user');

    // locate the email field
    const email = page.getByPlaceholder('Password');
    //fill the email field
    await email.fill('secret_sauce');

    // locate the login button
    const loginBtn = page.getByRole('button',{name:'Login'});
    // click the login button
    await loginBtn.click();

    // check the inventory page URL is loaded
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    // locate the add to cart button of "sauce labs backpack"
    const addToCartBtn1 = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    // click add to cart button
    await addToCartBtn1.click();

    // select option from dropdown
    await page.selectOption('[data-test="product-sort-container"]', 'za');

    // click on product name test all the things
    await page.getByText('Test.allTheThings()').click();

    // locate the add to cart button of first item
    const addToCartBtn2 = page.locator('[data-test="add-to-cart"]').first();
    // click add to cart button
    await addToCartBtn2.click();

    // locate the cart icon
    const cart = page.locator('[data-test="shopping-cart-link"]');
    // click on cart icon
    await cart.click();

    // check the cart page URl is loaded
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')

    // locate the checkout btn
    const checkoutBtn = page.getByRole('button',{name:'Checkout'});
    // click on check out button
    await checkoutBtn.click();

    // locate the first name field
    const firstName = page.getByPlaceholder('First Name');
    // fill the first name field
    await firstName.fill('first');

    // locate the last name field
    const lastName = page.getByPlaceholder('Last Name');
    // fill the last name field
    await lastName.fill('Last');

    // locate the zipcode field
    const zipcode = page.getByPlaceholder('Zip/Postal Code');
    // fill the zipcode field
    await zipcode.fill('123');

    // locate the continue button
    const continueBtn = page.getByRole('button',{name:'Continue'});
    // click on continue button
    await continueBtn.click();

    // locate the finish button
     const finishBtn = page.getByRole('button',{name:'Finish'});
     // click on finish button
    await finishBtn.click();

    // locate the bake home button
    const homeBtn = page.getByRole('button',{name:'Back Home'});
    // click the button to go back to home
    await homeBtn.click();


})