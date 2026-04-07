const axios = require('axios');
axios.post('http://127.0.0.1:4000/users', {
  org_id: 'apple',
  warehouse: 'w004',
  email: 'test@apple.com',
  user_id: 'tester',
  password: 'password123',
  role: 'Admin',
  status: '1'
}).then(r => console.log(r.data)).catch(e => console.error(e.response? e.response.data : e.message));
