function decodeCredentials(authHeader) {
  const encodedCredentials = authHeader.split(' ')[1] || '';
  const decodedCredentials = Buffer.from(encodedCredentials, 'base64').toString('utf-8');
  return decodedCredentials.split(':');
}

export function authMiddleware (req, res, next,admin) {
  const [username, password] = decodeCredentials(
    req.headers.authorization || ''
  );

  if (username === 'admin' && password === 'admin123') {
    return next();
  }

  res.set('WWW-Authenticate', 'Basic realm="user_pages"');
  res.status(401).send('Authentication required.');
};