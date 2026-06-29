/**
 * Authentication Service Layer
 */
const db = require('../config/database');
const { comparePassword } = require('../utils/hash');
const { signToken } = require('../utils/jwt');

async function login(username, password) {
  const query = `SELECT u.user_id, u.username, u.password_hash, u.status, r.role_id, r.role_name
                 FROM Users u
                 LEFT JOIN Roles r ON u.role_id = r.role_id
                 WHERE u.username = :username`;
  
  const result = await db.execute(query, { username });
  const user = result.rows[0];

  if (!user) {
    throw new Error('Invalid username or password.');
  }

  if (user.STATUS !== 'ACTIVE') {
    throw new Error('Your user account has been suspended or deactivated.');
  }

  const isMatched = await comparePassword(password, user.PASSWORD_HASH);
  if (!isMatched) {
    throw new Error('Invalid username or password.');
  }

  // Fetch role permissions
  const permQuery = `SELECT p.permission_name 
                     FROM Role_Permissions rp
                     JOIN Permissions p ON rp.permission_id = p.permission_id
                     WHERE rp.role_id = :roleId`;
  
  const permsResult = await db.execute(permQuery, { roleId: user.ROLE_ID });
  const permissions = permsResult.rows.map(row => row.PERMISSION_NAME);

  // Sign JWT
  const token = signToken({
    userId: user.USER_ID,
    username: user.USERNAME,
    roleId: user.ROLE_ID,
    roleName: user.ROLE_NAME,
    permissions
  });

  return {
    token,
    user: {
      userId: user.USER_ID,
      username: user.USERNAME,
      roleName: user.ROLE_NAME,
      permissions
    }
  };
}

module.exports = {
  login
};
