const data = require('./countries.json');

exports.handler = async (event) => {
  const method = event.httpMethod;
  const path = event.path;
  const pathParts = path.split('/').filter(Boolean); // e.g. ['users', '2']

  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  try {
    // GET /users
    if (method === 'GET' && pathParts.length === 1 && pathParts[0] === 'users') {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(data.users),
      };
    }

    // GET /users/{id}
    if (method === 'GET' && pathParts.length === 2 && pathParts[0] === 'users') {
      const id = parseInt(pathParts[1]);
      const user = data.users.find((u) => u.id === id);

      if (!user) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({ message: `User with id ${id} not found` }),
        };
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(user),
      };
    }

    // Route not found
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({ message: 'Route not found' }),
    };

  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ message: 'Internal Server Error', error: err.message }),
    };
  }
};