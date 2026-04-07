const axios = require('axios');
axios.get('http://127.0.0.1:4000/users?org_id=apple').then(r => console.log(JSON.stringify(r.data, null, 2))).catch(e => console.log(e.message));
