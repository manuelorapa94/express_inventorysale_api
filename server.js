const app = require('./src/app');


app.listen(process.env.PORT || 3001, () => {
  console.log(`Server is running on port ${process.env.PORT || 3001}`);
  console.log(`API documentation available at http://localhost:${process.env.PORT || 3001}/api-docs`);
});