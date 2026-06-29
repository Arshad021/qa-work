// Test data for SauceDemo. These are PUBLIC demo credentials published by the
// site itself, so they are safe to commit. In real client projects, never commit
// credentials — read them from environment variables / a secrets manager instead.
const PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';

const users = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  invalid: { username: 'no_such_user', password: 'wrong_password' },
};

module.exports = { users };
