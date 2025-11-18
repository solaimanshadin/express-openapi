import express from 'express';
import fs from 'fs';
import yml from 'js-yaml';
import swaggerUI from 'swagger-ui-express';

const app = express();


const swaggerDocument = yml.load(fs.readFileSync('./openapi.yml', 'utf8'));

app.use('/docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
})