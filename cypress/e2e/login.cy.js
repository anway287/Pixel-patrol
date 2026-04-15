import LoginPage from '../pages/LoginPage';

describe('Login Page', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('valid user logs in and lands on Products page', () => {
    LoginPage
      .enterUsername(Cypress.env('validUser'))
      .enterPassword(Cypress.env('validPass'))
      .submit()
      .assertOnInventoryPage();
  });

  it('locked-out user sees error message', () => {
    LoginPage
      .enterUsername(Cypress.env('lockedUser'))
      .enterPassword(Cypress.env('validPass'))
      .submit()
      .assertErrorContains('locked out');
  });

  it('wrong password shows credential mismatch error', () => {
    LoginPage
      .enterUsername(Cypress.env('validUser'))
      .enterPassword('wrongpassword')
      .submit()
      .assertErrorContains('Username and password do not match');
  });

  it('empty username shows validation error', () => {
    LoginPage
      .submit()
      .assertErrorContains('Username is required');
  });

  it('empty password (after username) shows validation error', () => {
    LoginPage
      .enterUsername(Cypress.env('validUser'))
      .submit()
      .assertErrorContains('Password is required');
  });
});
